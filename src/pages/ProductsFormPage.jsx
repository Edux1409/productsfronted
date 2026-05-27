import { useForm, Controller } from "react-hook-form";
import uploadIcon from '../assets/addphoto.svg';
import { useState, useRef, useEffect } from "react";
import { useProducts } from "../context/ProductContext";
import { useNavigate, useParams } from "react-router";
import { IoBagAdd, IoCloseSharp,IoBagCheck } from "react-icons/io5";
import { productSchema } from "../schemas/createProductSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Tooltip from "@mui/material/Tooltip";
import { toast } from "react-toastify";
import { is } from "zod/v4/locales";


function ProductsFormPage() {
  const { register, handleSubmit, control, setValue,getValues,
        formState: { errors } } = useForm({
        resolver: zodResolver(productSchema),
  });
  const [selectedImage, setSelectedImage] = useState(uploadIcon);
  const inputImage = useRef(null);
  const { createProduct,
          getProducts,
          getProductById,
          updateProductNoUpdateImage,
          updateProduct,
          errors: productErrors,

        } = useProducts();

  const navigate = useNavigate();
  const params = useParams();
  const [updateImage, setUpdateImage] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

useEffect(() => {
   async function loadProduct() {
    if (params.id) {
      const product = await getProductById(params.id);

      setValue("name", product.name);
      // Convertimos a String para que Zod no se queje
      setValue("price", String(product.price));
      setValue("quantity", String(product.quantity));

      setValue("image", product.image);
      setSelectedImage(product.image);
      setIsUpdating(true);
    }
   };

   loadProduct();
}, []);; //Fin de useEffect

const onSubmit = handleSubmit(async (data) => { // Agregamos async

    const formData = new FormData();

    //Agregamos los datos al formData
    formData.append("name", data.name);//Nombre del producto
    formData.append("price", data.price);//Precio del producto
    formData.append("quantity", data.quantity);//Cantidad del producto
    formData.append("image", data.image);//Imagen del producto
    const imageValue = getValues('image');

  if(!imageValue || imageValue === undefined || imageValue.length === 0){
    if(isUpdating) {
        toast.error("No se ha seleccionado una imagen para actualizar el producto");
    } else {
        toast.error("No se ha seleccionado una imagen para el nuevo producto");
    }
    return;//Fin de data.image
  }
  let isSuccess = false;

  formData.append('image', imageValue);//Imagen del producto


    if(params.id){ //Si hay un parametro id en la url Actualiza el producto
      if(!updateImage){ //Si hay un parametro id en la url Actualiza producto
        //Actualiza el producto sin cambiar la imagen
        const updateData = {
          name: data.name,
          price: String(data.price),
          quantity: String(data.quantity),
          image: imageValue
        }
        await updateProductNoUpdateImage(params.id, updateData); // Agregamos await
        isSuccess = true;
      }else{ //Se cambian datos del producto y se cambia la imagen tambien
        //En este caso se actualiza el producto
        //y SE ACTUALIZA LA IMAGEN DEL BACKEND eliminado la anterior
       isSuccess = await updateProduct(params.id, formData); // Agregamos await
      }//Fin de else updateProducWithImage
   }else{ //Se va a crear un nuevo producto
    //ejecutamos la llamada al api para crear productos
    isSuccess = await createProduct(formData); // Agregamos await
   }//Fin de else(crear producto)

  if(!isSuccess){
    return;
  }

    await getProducts(); // Agregamos await para refrescar antes de irte
    navigate("/products");

  });//Fin de onSubmit

const handleImageClick =( () => {
  inputImage.current.click();
});//Fin de handleImageClick

const handleImageChange = (e, field) => {
  const file = e.target.files[0];
  if (file) {
      setSelectedImage(URL.createObjectURL(file));
      field.onChange(file);
      setUpdateImage(true);
  }
};//Fin de handleImageChange

  return (
    <div className="flex items-center justify-center h-screen">
    <div className = 'bg-zinc-800 max-w-md w-full p-10 rounded-md'>
        <h1 className = 'text-3xl font-bold mb-5'>
          {
            isUpdating ? "Actualizar Producto" : "Agregar Producto"
          }
        </h1>
        {
          productErrors.map ( (error, i) => (
            <div className="bg-red-500 p-2 my-2 text-white" key={i}>
              {error}
            </div>
          ))
        }
          <form onSubmit={onSubmit}>
            <div className = 'mb-2'>
             <label>Nombre del producto</label>
             <input
             type="text"
             className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
             placeholder="Nombre del producto"
             style = {{ border: errors.name ? "2px solid red" : "" }}
             {
              ...register("name")
            }
            autoFocus
             />
             {
               errors.name && (
                 <p className = 'text-red-500 text-xs'>{errors.name.message}</p>
               )
             }
           </div>

            <div className = 'mb-2'>
              <label>Precio</label>
              <input type="number" step="0.10" min = "0"
              className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md"
              placeholder="Precio del producto"
              style = {{ border: errors.price ? "2px solid red" : "" }}
              {
                ...register("price")
              }
              />
              {
               errors.price && (
                 <p className = 'text-red-500 text-xs'>{errors.price.message}</p>
               )
             }
            </div>
            <div className = 'mb-2'>
              <label>Cantidad</label>
              <input type="number" step="1" min = "0"
              className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2"
              placeholder="Cantidad de productos"
              style = {{ border: errors.quantity ? "2px solid red" : "" }}
              {
                ...register("quantity")
              }
              />
              {
               errors.quantity && (
                 <p className = 'text-red-500 text-xs'>{errors.quantity.message}</p>
               )
             }
            </div>
            <div className = 'py-2 my-2'>
              {
                selectedImage && (
                  <img src={selectedImage}
                  alt = 'Imagen seleccionada'
                  width={200}
                  height={200}
                  className = 'max-h-[200px] object-contain cursor-pointer'
                  onClick={handleImageClick}
                  />
                )
              }
              <Controller
                name="image"
                control={control}
                render={({ field }) => (
                    <input
                    type="file"
                    ref={(e) => {
                        field.ref(e);
                        inputImage.current = e;
                    }}
                    onChange={(e) => handleImageChange(e, field)}
                    className="hidden"
                    accept="image/*"
                    />
                )}
              />
            </div>
            <Tooltip title={isUpdating ? "Actualizar" : "Agregar"}>
              {
              isUpdating ?
            <button className = "bg-yellow-300 hover:bg-yellow-500 text-white font-semibold hover:text-zinc-800 py-2 px-4 border border-zinc-500 hover:border-transparent rounded" >
              <IoBagCheck size={30} />
            </button>
            :
            <button type="submit" className = 'bg-green-300 hover:bg-green-500 text-white font-semibold hover:text-zinc-800 py-2 px-4 border border-zinc-500 hover:border-transparent rounded' >
            <IoBagAdd size={30} />
            </button>


}
            </Tooltip>

            <Tooltip title="Cancelar">
            <button

            className = "bg-red-300 hover:bg-red-700 ml-2 text-white font-semibold hover:text-zinc-800 py-2 px-4 border border-zinc-500 hover:border-transparent rounded"
            type="button"
            onClick={ ()=> navigate("/products")}
            >
            <IoCloseSharp size={30} />
            </button>

            </Tooltip>

         </form>
    </div>

    </div>
  )
}

export default ProductsFormPage;