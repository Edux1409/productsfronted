import { Link, useNavigate } from "react-router"
import { useAuth } from "../context/AuthContext";
import { IoPerson, IoLogOut,
   IoChevronDownSharp, IoBagSharp, IoBagAdd,
  IoReceiptOutline } from 'react-icons/io5';
import { Menu, MenuButton, MenuItem, MenuItems} from '@headlessui/react';



function NavbarAdmin() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <nav className="bg-zinc-700 my-3 flex justify-between
                     py-5 px-10 rounded-lg">
        <Link to='/products'>
        <h1 className="text-2xl font-bold">Productos</h1>
        </Link>
        <ul className="flex gap-x-2">
            <li>
                <Menu>
        <MenuButton className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-700 data-open:bg-gray-700">
          Productos
          <IoChevronDownSharp size={30} className="size-4 fill-white/60" />
        </MenuButton>

        <MenuItems
          transition
          anchor="bottom end"
          className="w-52 origin-top-right rounded-xl border border-white/5 bg-zinc-700 p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0">
          <MenuItem>
            <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
            onClick={ ()=> {navigate('/products')}}>
              <IoBagSharp size={30} className="size-4 fill-white/30" />
              Listar
            </button>
          </MenuItem>
          <MenuItem>
            <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                  onClick={ ()=> {navigate('/add-product')}}
                  >
              <IoBagAdd size={30} className="size-4 fill-white/30" />
              Agregar
          </button>
          </MenuItem>
          <div className="my-1 h-px bg-white/5" />
          <MenuItem>
  <button
    className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
    onClick={() => {
      logout();      // 1. Limpiamos el estado global
      navigate('/'); // 2. Redirigimos
    }}
  >
    <IoLogOut size={30} className="size-4 fill-white/30" />
    <span className="bg-zinc-500 px-4 py-1 rounded-sm text-white">Salir</span>
  </button>
</MenuItem>

        </MenuItems>
      </Menu>
            </li>
            <li>
              <div className="ml-2">
                <Link className="flex items-center" to = '/orders'>
                Órdenes <IoReceiptOutline size={30} className="mt-2" />
                </Link>
              </div>
            </li>
            <li className='ml-2 flex items-center'>
  <Link
    to='/profile'
    className="flex items-center gap-1 hover:bg-zinc-600 px-3 py-1 rounded-md transition-colors"
  >
    <IoPerson size={26} />
    <span className="font-medium">{user?.username}</span>
  </Link>
</li>
        </ul>
    </nav>


  )
}

export default NavbarAdmin