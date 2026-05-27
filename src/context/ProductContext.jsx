import { createContext, useContext, useState, useEffect,useMemo } from 'react'
import { getProductsRequest,
         createProductRequest,
         deleteProductRequest,
         getProductRequest,
         updateProductRequestNoUpdateImage,
         updateProductRequest,
         getAllProductsRequest
    } from '../api/products';

//import { set } from 'react-hook-form';

const ProductContext = createContext();

export const useProducts = () => {
    const context = useContext(ProductContext);

    if (!context)
        throw new Error("UseProducts debe estar en un contexto");
    return context;

};//Fin de useProducts


export function ProductProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [errors, setErrors] = useState([]);
    const [cart, setCart] = useState([]);
    const [address, setAddress] = useState({});
    const [payment, setPayment] = useState({});
    const [stepOrder, setStepOrder] = useState(1);

    //Funcion para obtener todos los productos de la base de datos
    const getProducts = async () => {
        try {
           const res = await getProductsRequest();
           //console.log(res);
           setProducts(res.data);
        } catch (error) {
           setErrors(error.response.data.message);
        }
    };//Fin de getProducts


    //Funcion para crear u producto
    const createProduct = async (product) => {
        //console.log(product);
        try {
            await createProductRequest(product);
            await getProducts();
            return true;

    } catch (error) {
           setErrors(error.response.data.message);
           return false;
    }

    };//Fin de createProduct


    //Funcion para eliminar un producto
    const deleteProduct = async (id) => {
        try{
        await deleteProductRequest(id);
        //console.log(res);
        getProducts();
       }catch(error){
           setErrors(error.response.data.message);
       }
    };//Fin de deleteProduct

    //funcion para obtener un producto por id
    const getProductById = async (id) => {
        try{
            const res = await getProductRequest(id);
            return res.data;
        }catch(error){
           setErrors(error.response.data.message);
        }
    };//Fin de getProductById


    //Funcion para actualizar un producto SIN CAMBIAR LA IMAGEN
    const updateProductNoUpdateImage = async (id, product) => {
        try{
            const res = await updateProductRequestNoUpdateImage(id, product);
            console.log(res);
        }catch(error){
            setErrors(error.response.data.message);

        }
    };//Fin de updateProductNoUpdateImage

    //Funcion para actualizar un producto CON CAMBIAR LA IMAGEN
    const updateProduct = async (id, product) => {
        try{
            const res = await updateProductRequest(id, product);
            console.log(res);
            return true;
        }catch(error){
            setErrors(error.response.data.message);
            return false;

        }
    };//Fin de updateProduct

    //Use effect que vacía el arreglo de errores pasado 5 segundos
    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        } // Fin de if
    }, [errors]); // Fin de useEffect

    //Funcion para obtener todos los productos de la base de datos
    //para las compras
    const getAllProducts = async () => {
        try {
           const res = await getAllProductsRequest();
           setProducts(res.data);
        } catch (error) {
           setErrors(error.response.data.message);
           console.log(error);
        }
    };//Fin de getAllProducts

    //Funcion para obtener el costo total del Carrito
    const getTotalCost = () => {
        const total = cart.reduce(
            (total, cartItem) => total + cartItem.price * cartItem.toSell, 0
        );
        return total.toFixed(2);
    }//Fin de getTotalCost

    //Funcion para vaciar el Carrito
    const clearCart = () => {
        setCart([]);
    }//Fin de clearCart

    //Funcion para incrementar la cantidad de productos del Carrito
    const incProduct = (idItem) => {
        setCart((prevCart) =>
            prevCart.map((cartItem) =>
                cartItem._id === idItem
                ? { ...cartItem, toSell: cartItem.toSell + 1 }
                : cartItem
            )
        );
    }//Fin de incProduct

    //Funcio para decrementar la cantidad de productos del Carrito
    const decProduct = (idItem) => {
        setCart((prevCart) =>
            prevCart.map((cartItem) =>
                cartItem._id === idItem && cartItem.toSell > 1
                ? { ...cartItem, toSell: cartItem.toSell - 1 }
                : cartItem
            )
        );
    }//Fin de decProduct

    //Funcion para remover un item del Carrito
    const removeProduct = (idItem) => {
        setCart((prevCart) =>
            prevCart.filter((product) => product._id !== idItem));
    };//Fin de removeProduct

    //Funcion para agregar  un producto al Carrito
    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingProduct = prevCart.find((item) => item._id === product._id);
            if (existingProduct) {
                //SI el producto ya está en el carrito, incrementa su cantidad
                return prevCart.map((item) =>
                    item._id === product._id
                    ? { ...item, toSell: item.toSell + 1 }
                    : item
                );
            } else {
            //Si el producto no esta en el carrito, agregalo como un nuevo item
                return [...prevCart, { ...product, toSell: 1 }];
            }
        });
    };//Fin de addToCart

    //Funcion para calcular el total de productos del Carrito
    const getTotalProducts = useMemo(() => {
        return cart.reduce((total, product) => total + product.toSell, 0);
    }, [cart]
    );//Fin de getTotalProducts

    //Funcion para actualizar el estado de la direccion
    const updateAddress = (values) => {
        setAddress(values);
    };//Fin de updateAddress

    //Funcion para actualizar el estado de los datos de pago
    const updatePayment = (values) => {
        setPayment(values);
    };//Fin de updatePayment

    //Función para inicializar un pedido
    const initOrder = () => {
        setAddress({});
        setPayment({});
        setStepOrder(1);
    };//Fin de initOrder

    //Funcion para actualizar el peso del estado de un pedido
    const updateStepOrder = (value) => {
        setStepOrder(value);
    }//Fin de updateStepOrder

    //Función para calcular el total de impuestos 16%
    const calculateIva = (subtotal) =>{
    return subtotal * 0.16;
    }; //Fin de calculateIva

    //Función para calcular el total (sin iva - impuestos)
    const calculateSubtotal = useMemo( ()=>{
    return cart.reduce(
        (total, cartItem) => total + cartItem.price * cartItem.toSell, 0
    );
    }, [cart] ); //Fin de calculateSubtotal

    //Función para calcular el total como la suma del subtotal + iva
    const calculateTotal = useMemo( ()=>{
    const subtotal = calculateSubtotal;
    const iva = calculateIva(subtotal);
    return subtotal + iva;
    }, [calculateSubtotal]);


    return (
        <ProductContext.Provider value={{
            products,
            getProducts,
            createProduct,
            deleteProduct,
            getProductById,
            updateProductNoUpdateImage,
            updateProduct,
            errors,
            getAllProducts,
            cart,
            getTotalCost,
            clearCart,
            incProduct,
            decProduct,
            removeProduct,
            addToCart,
            getTotalProducts,
            address,
            updateAddress,
            payment,
            updatePayment,
            initOrder,
            stepOrder,
            updateStepOrder,
            calculateIva,
            calculateSubtotal,
            calculateTotal
        }}>
            {children}
        </ProductContext.Provider>
    )
};//Fin de ProductsProvider