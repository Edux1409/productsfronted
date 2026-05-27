import { useAuth } from "../context/AuthContext";
import { IoPersonCircleOutline } from "react-icons/io5";

function ProfilePage() {
  const { user } = useAuth(); // Obtenemos la info del usuario logueado

  return (
    <div className="flex justify-center items-center h-[calc(100vh-100px)]">
      <div className="bg-zinc-700 p-10 rounded-lg shadow-lg w-full max-w-md text-white flex flex-col items-center">

        <IoPersonCircleOutline size={100} className="text-zinc-400 mb-4" />

        <h2 className="text-3xl font-bold mb-6">Mi Perfil</h2>

        <div className="bg-zinc-800 w-full p-6 rounded-md flex flex-col gap-4">
          <div className="flex justify-between border-b border-zinc-600 pb-2">
            <span className="text-zinc-400 font-semibold">Usuario:</span>
            <span className="font-bold">{user?.username || "No disponible"}</span>
          </div>

          <div className="flex justify-between border-b border-zinc-600 pb-2">
            <span className="text-zinc-400 font-semibold">Email:</span>
            <span className="font-bold">{user?.email || "No disponible"}</span>
          </div>

          {/* Puedes agregar más campos aquí si tu backend los devuelve (ej. teléfono, dirección, etc.) */}
        </div>

      </div>
    </div>
  );
}

export default ProfilePage;