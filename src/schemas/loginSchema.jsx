import { z } from 'zod';

export const loginSchema = z.object({
     email: z.email({
        error: (email) => email.input ===  undefined ? 'El email es requerido' : 'Formato de email invalido  '
    }) ,

    password: z
        .string('Contraseña requerida')
        .min(6, 'La contraseña debe tener al menos 6 caracteres')
        .max(20, 'Password demasiado largo'),


});