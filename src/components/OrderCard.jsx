import {
    IoReceiptOutline, IoCartOutline,
    IoRocketOutline, IoStorefrontOutline,
    IoPencilOutline, IoTrashBinOutline
} from "react-icons/io5";
import CartInfo from './CartInfo';
import OrderInfo from './OrderInfo';
import ShippingInfo from './ShippingInfo';
import PaymentInfo from './PaymentInfo';
import { useState } from 'react';
import { useOrders } from "../context/OrderContext";
import { Tooltip } from "@mui/material";
import { MdOutlineCancel } from "react-icons/md";
import ConfirmModal from "./ConfirmModal";
import { useAuth } from "../context/AuthContext";

function OrderCard({order}) {
  const [activeTab, setActiveTab] = useState('info');
  const { updateStatusOrder, deleteOrder } = useOrders();
  const { isAdmin } = useAuth();

  // Estados de los modales de confirmación
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  if (!order){
    return <div>No hay datos de la orden</div>
  }

  console.log(order);
  const tabs = [
    {
      label: 'Información del pedido',
      value: 'info',
      icon: <IoReceiptOutline size={20} className='mr-2' />,
      content: <OrderInfo
        id={order._id}
        quantity={order.totalProducts}
        subtotal = {order.subTotal}
        iva={order.iva}
        total={order.total}
        status={order.status}
        orderDate={order.createdAt}
      />
    },
    {
      label: 'Productos del pedido',
      value: 'items',
      icon: <IoCartOutline size={20} className='mr-2' />,
      content: <CartInfo cart={order.items} />
    },
    {
      label: 'Detalle de pago',
      value: 'payment',
      icon: <IoStorefrontOutline size={20} className='mr-2' />,
      content: <PaymentInfo
        method={order.paymentMethod.method}
        cardDetails={order.paymentMethod.cardDetails}
        userName={order.paymentMethod.userName}
      />
    }
  ];

if (order.paymentMethod?.method === 'card') {
    const orderDetails = {
        label: 'Datos de envío',
        value: 'shipping',
        icon: <IoRocketOutline size={20} className='mr-2' />,
        content: <ShippingInfo
            name={order.paymentMethod?.shippingAddress?.name}
            address={order.paymentMethod?.shippingAddress?.address}
            phone={order.paymentMethod?.shippingAddress?.phone}
        />
    };
    tabs.push(orderDetails);
  }

  // Lógica para el botón Cancelar (Rojo)
  const cancellOrder = (orderId) =>{
    setIsModalOpen(false);
    updateStatusOrder(orderId, 'cancelled');
  };

  // Lógica para el botón Eliminar (Amarillo)
  const handleDeleteOrder = (orderId)=>{
    setIsDeleteModalOpen(false);
    deleteOrder(orderId);
  };

  return (
    <div className='w-full min-w-0 grow bg-white shadow-md rounded-lg overflow-hidden'>
      <div className='border-b border-gray-200'>
        <div className="flex justify-between items-center m-3 px-2">
         <div>
            <h2 className="text-xl font-semibold text-blue-700">Información del Pedido</h2>
         </div>

         {/* Grupo de botones de acción superior derecho */}
         <div className="flex items-center gap-x-1">

            {/* 1. BOTÓN CANCELAR ORDEN (Rojo) - Visible para Todos */}
            <Tooltip title="Cancelar Orden">
              <button
                className='bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg text-sm transition-colors'
                onClick={() => setIsModalOpen(true)}
              >
                <MdOutlineCancel size={20} />
              </button>
            </Tooltip>

            {/* 2. BOTÓN EDITAR STATUS (Verde) - Solo visible para Administradores */}
            {isAdmin && (
              <Tooltip title="Cambiar Estado">
                <button
                  className='bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg text-sm transition-colors'
                  onClick={() => {
                    // Flujo dinámico del status para pruebas: received -> confirmed -> delivered
                    const nextStatus = order.status === 'received' ? 'confirmed' : 'delivered';
                    updateStatusOrder(order._id, nextStatus);
                  }}
                >
                  <IoPencilOutline size={20} />
                </button>
              </Tooltip>
            )}

            {/* 3. BOTÓN ELIMINAR ORDEN (Amarillo) - Solo visible para Administradores */}
            {isAdmin && (
              <Tooltip title="Eliminar orden">
                <button
                  className='bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-lg text-sm transition-colors'
                  onClick={() => setIsDeleteModalOpen(true)}
                >
                  <IoTrashBinOutline size={20} />
                </button>
              </Tooltip>
            )}

         </div>
        </div>

        {/* MODAL PARA CANCELAR PEDIDO */}
        <ConfirmModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onConfirm={() => cancellOrder(order._id)}
            title={"Cancelar Pedido"}
            text={"¿Estás seguro que deseas cancelar este pedido? Esta acción cambiará el estado a cancelado."}
            btnAccept={"Confirmar"}
            btnCancel={"Cancelar"}
        />

        {/* MODAL PARA ELIMINAR PEDIDO */}
        <ConfirmModal
            isOpen={isDeleteModalOpen}
            onClose={() => setIsDeleteModalOpen(false)}
            onConfirm={() => handleDeleteOrder(order._id)}
            title={"Eliminar Orden"}
            text={"¿Estás seguro que deseas eliminar esta orden? Esta acción no se puede deshacer de la base de datos."}
            btnAccept={"Eliminar"}
            btnCancel={"Cancelar"}
        />

        {/* Pestañas de Navegación de la tarjeta */}
        <div className='flex border-b'>
          {
            tabs.map (( { label, value, icon} ) => (
              <button
                key={value}
                onClick={()=>setActiveTab(value)}
                className={`px-4 py-2 text-sm font-medium flex items-center ${
                  activeTab === value
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {icon}{label}
              </button>
            ))}
        </div>
      </div>
      <div className='p-0'>
          {tabs.find((tab)=> tab.value === activeTab)?.content}
      </div>
    </div>
  )
}

export default OrderCard;