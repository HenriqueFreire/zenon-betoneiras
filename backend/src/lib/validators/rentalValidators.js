
import { z } from 'zod';

// Esquema para o endereço de entrega
const addressSchema = z.object({
  street: z.string({ required_error: 'A rua é obrigatória.' }),
  number: z.string({ required_error: 'O número é obrigatório.' }),
  complement: z.string().optional(),
  neighborhood: z.string({ required_error: 'O bairro é obrigatório.' }),
  city: z.string({ required_error: 'A cidade é obrigatória.' }),
  state: z.string({ required_error: 'O estado é obrigatório.' }).length(2, { message: 'O estado deve ter 2 caracteres.' }),
  zipCode: z.string({ required_error: 'O CEP é obrigatório.' }),
});

// Esquema para a criação de um novo aluguel
export const createRentalSchema = z.object({
  body: z.object({
    concreteMixerSerialCode: z.string({ required_error: 'O código serial da betoneira é obrigatório.' }),
    startDate: z.string({ required_error: 'A data de início é obrigatória.' }).datetime({ message: 'Data de início inválida.' }),
    endDate: z.string({ required_error: 'A data de término é obrigatória.' }).datetime({ message: 'Data de término inválida.' }),
    totalPriceBrl: z.number({ required_error: 'O preço total é obrigatório.' }).positive({ message: 'O preço total deve ser um número positivo.' }),
    deliveryAddress: addressSchema, // Usando o esquema de endereço aninhado
  }),
});
