import { z } from 'zod';

export const productSchema = z.object({
    name : z.string('Nombre del producto requerido')
    .min(3, {error: 'El nombre del producto debe tener al menos 3 caracteres'}),
    price: z.string()
    .transform( (val)=> parseFloat(val))
    .pipe(
    z.number('Precio del producto requerido')
            .positive('El numero debe ser mayor a 0')
            .refine((val)=>!isNaN(val),{error: 'El precio debe ser un numero valido'})
    ),
    quantity: z.string()
    .transform((val)=> parseInt(val))
    .pipe(z.number('Cantidad del producto requerido')
            .int({error: 'Cantidad de productos requerido'})
            .min(0, {error: 'La cantidad debe ser mayor a 0'})
            .refine((val)=>!isNaN(val),{error: 'El precio debe ser un numero valido'})
    ),
});//fin de productSchema
