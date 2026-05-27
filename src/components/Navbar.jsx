import NavbarAdmin from "./NavbarAdmin";
import NavbarUser from "./NavbarUser";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router";
import { IoPersonAdd, IoLogIn } from "react-icons/io5";
import Tooltip from '@mui/material/Tooltip'

function Navbar() {
    const { isAuthenticated, isAdmin } = useAuth();

    if (isAuthenticated && isAdmin)
        return <NavbarAdmin />;
    else if (isAuthenticated)
        return <NavbarUser />;

    // Barra de navegación pública sin iniciar sesión
    return (
        <nav className="bg-zinc-700 my-3 flex justify-between items-center py-5 px-10 rounded-lg">
            <Link to='/'>
                <h1 className="text-2xl font-bold text-white">Productos</h1>
            </Link>
            <ul className="flex gap-x-4">
                 <li>
                    <Tooltip title="Iniciar sesión">
                    <Link to='/login' className="bg-zinc-500 hover:bg-zinc-600 text-white p-2 rounded-md flex items-center justify-center">
                        <IoLogIn size={25} />
                    </Link>
                    </Tooltip>
                </li>
                <li>
                    <Tooltip title="Registrarse">
                    <Link to='/register' className="bg-zinc-500 hover:bg-zinc-600 text-white p-2 rounded-md flex items-center justify-center">
                        <IoPersonAdd size={25} />
                    </Link>
                    </Tooltip>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;