//validar los usuarios que iniciaron sesion

import { createContext, useState, useContext,useEffect } from "react";
import { registerRequest,
         loginRequest ,
         verifyTokenRequest,
         logoutRequest
} from "../api/auth";
import Cookies from "js-cookie";


export const AuthContext = createContext();

//UseAuth es el nombre global para poder usat este contexto de autorizacion
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context)
        throw new Error("useAuth debe estar definida en un contexto");

    return context
};//Fin de useAuth

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [ isAuthenticated, setIsAuthenticated] = useState(false);
    const [ errors, setErrors ] = useState([]);
    const [ isLoading, setIsLoading ] = useState(true);
    const [ isAdmin,setIsAdmin] = useState(false);

    const ROLE_ADMIN = import.meta.env.VITE_ROLE_ADMIN;//Variable de entorno para el rol admin

    //funcion de registro de usuarios
    const signup = async (user) => {
        try {
            const res = await registerRequest(user);
            //console.log(res.data);
            setUser(res.data);
            setIsAuthenticated(true);
            setIsLoading(false);
            setIsAdmin(false);
       } catch (error) {
    console.log(error);
    // Suponiendo que tu backend devuelve el error en error.response.data
    // Si es un array de errores, pásalo directo, si no, envuélvelo en uno.
    setErrors(error.response.data.message);

}
    };//Fin de signup


    //Funcion de inicio sw sesion
    const signin = async (user) => {
        try {
            const res = await loginRequest(user);
            //validar si el usuario es administrador
            if(res.data.role == ROLE_ADMIN)
                setIsAdmin(true);

            setUser(res.data);
            setIsAuthenticated(true);
            setIsLoading(false);
            //setErrors([]); // Limpiar errores al iniciar sesión con éxito
       } catch (error) {
    // Si hay error, el loading debe terminar para mostrar el formulario/error
    //setIsLoading(false);
    setErrors(error.response.data.message);

}
    };//Fin de signin

    //use effect que vacia el arreglo de errores pasados 5 segundos
    useEffect(() => {
        if(errors.length > 0){
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [errors]);//Fin de useEffect para vaciar el arreglo de errores

    //USeEffect para verificar la sesion del usuario
    useEffect ( ()=>{
        async function checkLogin() {
            const cookies = Cookies.get();

            if(!cookies.token){
                //Si no hay una cookie llamda token
                setIsAuthenticated(false);
                setIsLoading(false);
                //Establecemos el usuario como null
                setUser(null);
                setIsAdmin(false);
                return;
            }//Fin de if(!cookies.token)


            try {//En caso de que exista un token, lo verificamos
                const res =  await verifyTokenRequest(cookies.token);
                if(!res.data){//Si el servidor no responde con un token valido
                    setIsAuthenticated(false);
                    setIsLoading(false);
                    setUser(null);
                    setIsAdmin(false);
                    return;
                }//Fin de if(!res.data)

                // 1. Primero definimos de forma segura los roles y datos del usuario
                if (res.data.role === ROLE_ADMIN) {
                    setIsAdmin(true);
                } else {
                    setIsAdmin(false); // Seguridad: Si no es admin, aseguramos que sea false
                }

                setUser(res.data);
                setIsAuthenticated(true);

                // 2. HASTA EL FINAL apagamos el cargador, cuando todos los estados ya cambiaron
                setIsLoading(false);

            } catch (error) {
                console.log(error);
                setIsAuthenticated(false);
                setUser(null);
                setIsLoading(false);
            }
        };//Fin de checkLogin
        checkLogin();
    },[]);// Fin de useEffect verificar sesion

    const logout = async () => {
        logoutRequest();
        Cookies.remove('token');
        setIsAuthenticated(false);
        setUser(null);
        setIsLoading(false); // Cambiado a false para evitar que la app se quede "cargando" al salir
        setIsAdmin(false);
    };//Fin de logout
    return (
        <AuthContext.Provider value={ {
            logout,
            signup,
            signin,
            user,
            isAuthenticated,
            errors,
            isLoading,
            isAdmin
            } } >
            {children}
        </AuthContext.Provider>
    )
}; //Fin de AuthProvider