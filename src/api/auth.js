import axios from './axiosInstance';

//request  para registrar in usuario nen el backend
export const registerRequest = user => axios.post('/register', user);
//el primer user los datos dek formulario
// post es el metodo a ejecutar
//   / register <- ruta que se suma a http://localhost:4000/api/register
// el segundo user es el que se envia al backend y se convierte en req.body

//export const loginRequest = user => axios.post('/login', user);

//request para iniciar sesion
export const loginRequest = user => axios.post('/login', user);

//Request para validar el token de inicio de sesion
export const verifyTokenRequest = () => axios.get('/verify');

//Request para crear la sesion del usuario
export const logoutRequest = () => axios.post('/logout');