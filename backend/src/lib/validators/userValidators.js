
import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'O nome é obrigatório.',
      invalid_type_error: 'O nome deve ser um texto.',
    }).min(3, { message: 'O nome deve ter no mínimo 3 caracteres.' }),

    email: z.string({
      required_error: 'O e-mail é obrigatório.',
    }).email({ message: 'Formato de e-mail inválido.' }),

    password: z.string({
      required_error: 'A senha é obrigatória.',
    }).min(8, { message: 'A senha deve ter no mínimo 8 caracteres.' }),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string({
      required_error: 'O e-mail é obrigatório.',
    }).email({ message: 'Formato de e-mail inválido.' }),

    password: z.string({
      required_error: 'A senha é obrigatória.',
    }),
  }),
});
