import { Navigate,Outlet } from "react-router"
import { useAuth } from "./context/AuthContext";

function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();
    console.log("isLoading:",isLoading);
    console.log("isAuthenticated:",isAuthenticated);
    //Si se estan cargando los datos de la app se retorna el texto loading en un h1
    if(isLoading)
      return <h1>Cargando...</h1>


    if (!isAuthenticated && !isLoading)
        return <Navigate to="/login" replace />;

  return (
    <Outlet />
  )
}

export default ProtectedRoute