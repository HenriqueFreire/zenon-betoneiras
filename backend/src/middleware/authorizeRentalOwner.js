
import { rentalService } from '../services/rentalService.js';

/**
 * Middleware para garantir que o usuário logado é o proprietário do aluguel ou um administrador.
 * Ele também carrega o aluguel e o anexa ao objeto da requisição para uso posterior.
 */
export const authorizeRentalOwner = async (req, res, next) => {
  try {
    const rentalId = req.params.id;
    const user = req.user;

    const rental = await rentalService.getRentalById(rentalId);

    if (!rental) {
      return res.status(404).json({ error: 'Aluguel não encontrado.' });
    }

    // Anexa o aluguel à requisição para que a rota não precise buscá-lo novamente
    req.rental = rental;

    // Permite o acesso se o usuário for o dono do aluguel ou um admin
    if (user.userId === rental.userId || user.role === 'ADMIN') {
      return next(); // Usuário autorizado, continua para a rota
    }

    // Se não for nenhuma das condições acima, o acesso é negado
    return res.status(403).json({ error: 'Acesso negado.' });

  } catch (error) {
    // Passa qualquer outro erro para o handler centralizado
    next(error);
  }
};
