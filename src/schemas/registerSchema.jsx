import { z } from 'zod';

export const registerSchema = z.object({
    username: z
        .string({ required_error: 'Nombre de usuario requerido' })
        .min(5, 'El nombre de usuario debe tener al menos 5 caracteres')
        .max(20, 'El nombre de usuario no puede tener mas de 20 caracteres') // Se cierra aquí
        .regex(/^[a-zA-Z0-9_]+$/, 'El nombre de usuario solo puede contener letras, números y guion bajo'), // Nuevo método independiente

    email: z.email({
        error: (email) => email.input ===  undefined ? 'El email es requerido' : 'Formato de email invalido  '
    }) ,// Simplificado para que funcione mejor

    password: z
        .string('Contraseña requerida')
        .min(6, 'La contraseña debe tener al menos 6 caracteres')
        .max(20, 'Password demasiado largo'),

    confirm: z
        .string('Contraseña requerida')
        .min(6, 'La confirmación del password debe tener al menos 6 caracteres')
        .max(20, 'Confirmación demasiada larga'),
})
.refine((data) => data.password === data.confirm, {
    message: 'Las contraseñas no coinciden',
    path: ['confirm']
});