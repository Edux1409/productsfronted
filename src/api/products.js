import axios from './axiosInstance';

//Llamada a la api para listar los productos
export const getProductsRequest = () => axios.get('/products');

//Llamada a la api para crear un producto
export const createProductRequest = (product) => axios.post('/products', product, {
    headers: {
        'Content-Type': 'multipart/form-data'
    }
});

//Llamada a la api para obtener un producto por su id
export const getProductRequest = (id) => axios.get(`/products/` + id);

//Llamada a la api para eliminar un producto por su id
export const deleteProductRequest = (id) => axios.delete(`/products/` + id);

//Llamada a la api para editar un producto
export const updateProductRequest = (id, product) =>
    axios.put(`/products/updatewithimage/` + id, product,{
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }
    );

//Llamada a la api para editar un producto sin cambiar la Imagen
export const updateProductRequestNoUpdateImage = (id, product) => axios.put(`/products/` + id, product);

//Llamada a la api para obtener todos los productos sin importar el usuario
export const getAllProductsRequest = () => axios.get('/products/getallproducts');
