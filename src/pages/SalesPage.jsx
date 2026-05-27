import CartResume from '../components/CartResume';
import AddAddress from '../components/AddAddress';
import AddPayment from '../components/AddPayment';
import { useProducts } from '../context/ProductContext';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useEffect, useRef } from 'react';
import { useOrders } from '../context/OrderContext';

import ConfirmModal from '../components/ConfirmModal';

function SalesPage() {
    const {
        address, payment,cart,updateStepOrder,
        initOrder, stepOrder, clearCart,
        getTotalProducts, calculateSubtotal, calculateIva, calculateTotal,
        getProducts
    } = useProducts();

    const { createOrder } = useOrders();
    const navigate = useNavigate();
    const isProcessing = useRef(false);

    const steps = [
        "Confirmar Pedido",
        "Agregar dirección",
        "Información de pago",
        "Finalizar"
    ];

    //Use effect que se ejecuta una sola vez
    //al inicializar el componente
    useEffect(() => {
        if(stepOrder === 0)
            navigate("/getallproducts");
    initOrder();
    }, []); //Fin de useEffect

   const finalizingSale = () => {
        if (isProcessing.current) {
            return;
        }
        isProcessing.current = true;

        // 1. Calcular de forma limpia el conteo de artículos
        const totalItemsCount = cart.reduce((sum, item) => sum + parseInt(item.toSell, 10), 0);

        // 2. Estructurar paymentData exactamente como las capturas del docente
        let paymentData = {};
        if (payment.paymentMethod === "card") {
            paymentData = {
                method: "card",
                cardDetails: payment.cardDetails,
                shippingAddress: address // <-- Adentro de paymentMethod, como pide Zod e image_052526.png
            };
        } else {
            paymentData = {
                method: "pickup",
                userName: payment.userName // <-- Adentro de paymentMethod, como pide image_052544.png
            };
        }

        // 3. Objeto final que se envía al Servidor
        const orderData = {
            items: cart.map(item => ({
                productId: item._id,
                quantity: item.toSell.toString(),
                price: item.price.toString()
            })),
            paymentMethod: paymentData, // Enviamos la estructura completa estructurada en el paso 2
            totalProducts: totalItemsCount.toString(),
            subTotal: calculateSubtotal.toString(),
            total: calculateTotal.toString(),
            iva: calculateIva(calculateSubtotal).toString(),
            status: 'received',
        };

        // Creamos la orden mandando los datos al api
        createOrder(orderData);

        if (typeof getProducts === 'function') {
        getProducts();
    }

        // Reiniciamos el proceso del pedido al paso 0
        updateStepOrder(0);

        // Vaciamos el carrito
        clearCart();



        // Reset después de un segundo
        setTimeout(() => {
            isProcessing.current = false;
        }, 1000);

        // Navegamos hacia el listado de productos
        navigate("/getallproducts");
    }; // Fin de finalizingSale


    return (
        <div className='w-full max-w-4xl mx-auto p-6'>

            {/* Stepper */}
        <div className='flex items-center justify-between mb-8'>
            {
                steps.map( (step, index) => (
                    <div key = { index } className='flex-1'>
                      <div className='relative flex items-center justify-center'>
                        <div
                                className={`w-10 h-10 flex items-center justify-center rounded-full text-white
                                    ${
                                        stepOrder >= index + 1
                                            ? "bg-blue-500"
                                            : "bg-gray-300"
                                    }
                                `}
                            >
                                { index + 1 }
                            </div>
                            {
                            index < steps.length -1 && (
                                <div
                                className={`absolute w-full h-1
                                    ${
                                    stepOrder > index + 1
                                        ? "bg-blue-500"
                                        : "bg-gray-300"
                                    }
                                `}
                                style={{ left: "10%", transform: "translateX(50%)" }}
                                ></div>
                            )
                            }
                        </div>
                    </div>
                ))
            }
        </div>
         {/* Step Content */}
            <div className='mb-4'>
                {stepOrder === 1 && <CartResume />}
                {stepOrder === 2 && <AddPayment />}
                {stepOrder === 3 && <AddAddress />}

                {/* LÓGICA CORREGIDA SIGUIENDO LA PÁGINA 64 DEL DOCENTE */}
                {stepOrder === 4 && (
                    <ConfirmModal
                        isOpen={true}
                        onClose={() => updateStepOrder(3)}
                        onConfirm={() => finalizingSale()}
                        title={'Confirmar el Pedido'}
                        text={'¿Deseas procesar tu pedido? Una vez procesado no se podrán realizar cambios.'}
                        btnCancel={'Cancelar'}
                        btnAccept={'Confirmar'}
                    />
                )}
            </div>

        </div>
    )
}

export default SalesPage;