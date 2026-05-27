import { useForm } from "react-hook-form";
import {  useAuth } from "../context/AuthContext";
import { useEffect,useState } from "react";
import { Link, useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../schemas/registerSchema";
import { IoPersonAdd,IoLogIn,IoEyeSharp,IoEyeOffSharp} from "react-icons/io5";
import Tooltip from "@mui/material/Tooltip";
import ReCaptcha from "react-google-recaptcha";

function RegisterPage() {
    const { register, handleSubmit, formState: {errors}
} = useForm({
        resolver: zodResolver(registerSchema)
    });//
    const { signup,isAuthenticated, errors:registerErrors } = useAuth();
    const navigate = useNavigate();
    const [ passwordShown, setPasswordShown] = useState(false);
    const [passwordConfirmShown, setPasswordConfirmShown] = useState(false);
    const [captchaValue, setCaptchaValue] = useState(null);


const togglePasswordVisibility = ()=>{
    setPasswordShown(passwordShown ? false : true)
}

const togglePasswordConfirmVisibility = ()=>{
    setPasswordConfirmShown(passwordConfirmShown ? false : true)
}

useEffect(() => {
    if(isAuthenticated)
        navigate("/getallproducts");

}, [isAuthenticated]); //Fin de useEffect

useEffect(() => {
    const timer = setTimeout(() => {
        setPasswordShown(false);
        setPasswordConfirmShown(false);
    }, 3000);
    return () => clearTimeout(timer);
    }, [passwordConfirmShown, passwordShown]);


const onSubmit = handleSubmit( async (values) => {
    //console.log(values);
    signup(values);
})//fin de onsubmit

  return (
  <div className="flex items-center justify-center h-screen" aria-hidden="false">
    <div className="bg-zinc-800 max-w-md p-10 rounded-md">
        <h1 className="text-3xl font-bold mb-5 flex items-center">Registro de usuarios<IoPersonAdd size={30} className="mx-1"/> </h1>
        {
            registerErrors.map( (error, i)=>(
                <div className='bg-red-500 p-2 my-2 text-white'
                key={i}>
                    {error}
                </div>
            ))
        }
        <form onSubmit={onSubmit}>
             <div className="mb-2">
                <label>Username</label>
            {/*<div className="bg-zinc-800 max-w-md p-10 rounded-md">*/}

            <input type="text"
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2"  style={{border: errors.username ? '2px solid red' : ''}} placeholder="Nombre de usuario"
            {
                ...register("username")
            } />
            {
                errors.username && (
                    <span className="text-red-500">{errors.username.message}</span>
                )
            }
            </div>

            <div className="mb-2">
                <label>Email</label>
            <input type="email"
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2" style={{border: errors.email ? '2px solid red' : ''}}  placeholder="Email"
            {
               ...register("email")
            }/>
            {
                errors.email && (
                    <span className="text-red-500">{errors.email.message}</span>
                )
            }
            </div>

            <div className="mb-2 relative">
                <label>Password</label>
                <div className="relative">
                    <input
                        type={passwordShown ? "text" : "password"}
                        className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2 pr-10"
                        style={{border: errors.password ? '2px solid red' : ''}}
                        placeholder="Password"
                        {...register("password")}
                    />

                    <button
                        type="button"
                        className="absolute right-2 top-2 text-white h-10 flex items-center"
                        onClick={togglePasswordVisibility}
                    >
                        {passwordShown ? <IoEyeSharp size={25} /> : <IoEyeOffSharp size={25} />}
                    </button>
                </div>
                {errors.password && (
                    <span className="text-red-500">
                        {errors.password.message}
                    </span>
                )}
            </div>

            <div className="mb-2 relative">
                <label>Confirmar password</label>
                <div className="relative">
                    <input
                        type={passwordConfirmShown ? "text" : "password"}
                        className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2 pr-10"
                        style={{border: errors.confirm ? '2px solid red' : ''}}
                        placeholder="Confirmar password"
                        {...register("confirm")}
                    />
                    <button
                        type="button"
                        className="absolute right-2 top-2 text-white h-10 flex items-center"
                        onClick={togglePasswordConfirmVisibility}
                    >
                        {passwordConfirmShown ? <IoEyeSharp size={25} /> : <IoEyeOffSharp size={25} />}
                    </button>
                </div>
                {errors.confirm && (
                    <span className="text-red-500">
                        {errors.confirm.message}
                    </span>
                )}
            </div>
            <Tooltip title="Registarse" >
                <span>
            <button type="submit"
                 disabled={!captchaValue}
                 className='bg-transparent hover:bg-zinc-500 text-zinc-500 hover:text-white font-semibold py-2 px-4 border-zinc-100 border hover:border-transparent rounded mb-2'
                 >
                <IoPersonAdd size={30} />
            </button>
            </span>
            </Tooltip>
            <ReCaptcha
                sitekey="6LddZf4sAAAAAKgEiPJt6sC6EtiEFIP1pPOMU4jZ"
                onChange={(value) => setCaptchaValue(value)}
                aria-hidden="false"
            />
        </form>

        <div className="flex gap-x-2 justify-between pt-5 mt-5">
            !Ya tienes una cuenta¡
            <Link to="/login" className="text-sky-500">
              <div className="flex mx-2 px-2 items-center">
                ¡ Inicia sesion !
                <IoLogIn size={30} className="mx-1"/>
              </div>
            </Link>
        </div>
    </div>
</div>
  )
}

export default RegisterPage