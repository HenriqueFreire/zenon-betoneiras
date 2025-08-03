// backend/src/services/rentalService.js

import { PrismaClient } from '@prisma/client';
import { eventManager } from '../lib/observer/EventManager.js'; // Importa o EventManager

const prisma = new PrismaClient();

/**
 * O RentalService gerencia a lógica de negócios para os aluguéis.
 * Ele publica eventos para o EventManager sobre mudanças nos aluguéis.
 */
class RentalService {
  /**
   * Cria um novo aluguel dentro de uma transação para garantir atomicidade.
   * @param {object} data - Os dados do aluguel.
   * @returns {Promise<object>} O aluguel criado.
   * @throws {Error} Se a betoneira não estiver disponível.
   */
  async createRental(data) {
    const { userId, concreteMixerSerialCode, deliveryAddress: addressObject, startDate, endDate, totalPriceBrl, status } = data;

    // Envolve toda a lógica em uma transação para garantir a atomicidade.
    return prisma.$transaction(async (tx) => {
      // Etapa 1: Validação de Disponibilidade Detalhada (usando o cliente transacional 'tx')
      const availability = await this.getMixerAvailabilityDetails(concreteMixerSerialCode, tx);

      // Rejeita se a betoneira estiver em manutenção
      if (availability.effectiveStatus === 'em manutenção') {
        throw new Error('A betoneira selecionada está em manutenção e não pode ser alugada.');
      }

      // Verifica se as datas solicitadas estão disponíveis
      const requestedStartDate = new Date(startDate);
      const requestedEndDate = new Date(endDate);
      let loopDate = new Date(requestedStartDate);

      while (loopDate <= requestedEndDate) {
        const formattedDate = loopDate.toISOString().split('T')[0];
        if (availability.excludedDates.includes(formattedDate)) {
          throw new Error(`A betoneira não está disponível para a data ${formattedDate}. Por favor, selecione outro período.`);
        }
        loopDate.setDate(loopDate.getDate() + 1);
      }

      // Etapa 2: Criação do Aluguel (usando o cliente transacional 'tx')
      const rental = await tx.rental.create({
        data: {
          userId,
          concreteMixerId: concreteMixerSerialCode,
          deliveryAddress: JSON.stringify(addressObject),
          startDate: requestedStartDate,
          endDate: requestedEndDate,
          totalPriceBrl,
          status: status || 'pendente',
        },
      });

      // Notifica os observadores sobre o novo aluguel
      eventManager.notify('RENTAL_CREATED', rental);
      return rental;
    });
  }

  /**
   * Atualiza um aluguel existente.
   * @param {string} id - O ID do aluguel a ser atualizado.
   * @param {object} data - Os dados do aluguel para atualização.
   * @returns {Promise<object>} O aluguel atualizado.
   */
  async updateRental(id, data) {
    const existingRental = await prisma.rental.findUnique({ where: { id } });
    if (!existingRental) {
      throw new Error('Aluguel não encontrado.');
    }

    const updatedRental = await prisma.rental.update({
      where: { id },
      data: {
        ...data,
        ...(data.deliveryAddress && typeof data.deliveryAddress === 'object' ? { deliveryAddress: JSON.stringify(data.deliveryAddress) } : {}),
        ...(data.startDate && typeof data.startDate === 'string' ? { startDate: new Date(data.startDate) } : {}),
        ...(data.endDate && typeof data.endDate === 'string' ? { endDate: new Date(data.endDate) } : {}),
      },
    });

    eventManager.notify('RENTAL_UPDATED', updatedRental);
    return updatedRental;
  }

  /**
   * Retorna todos os aluguéis.
   * @returns {Promise<Array<object>>} Uma lista de todos os aluguéis.
   */
  async getAllRentals() {
    const rentals = await prisma.rental.findMany({ include: { user: true, concreteMixer: true } });
    return rentals.map(rental => {
      let parsedAddress;
      try {
        parsedAddress = JSON.parse(rental.deliveryAddress);
      } catch (e) {
        parsedAddress = { raw: rental.deliveryAddress };
      }
      return { ...rental, deliveryAddress: parsedAddress };
    });
  }

  /**
   * Busca um aluguel pelo ID.
   * @param {string} id - O ID do aluguel.
   * @returns {Promise<object|null>} O aluguel encontrado ou null.
   */
  async getRentalById(id) {
    const rental = await prisma.rental.findUnique({ 
      where: { id },
      include: { user: true, concreteMixer: true } 
    });
    if (rental) {
      try {
        rental.deliveryAddress = JSON.parse(rental.deliveryAddress);
      } catch (e) {
        rental.deliveryAddress = { raw: rental.deliveryAddress };
      }
    }
    return rental;
  }

  /**
   * Busca aluguéis por ID de usuário.
   * @param {string} userId - O ID do usuário.
   * @returns {Promise<Array<object>>} Uma lista de aluguéis do usuário.
   */
  async getRentalsByUserId(userId) {
    const rentals = await prisma.rental.findMany({
      where: { userId },
      include: { user: true, concreteMixer: true },
    });
    return rentals.map(rental => {
      try {
        rental.deliveryAddress = JSON.parse(rental.deliveryAddress);
      } catch (e) {
        rental.deliveryAddress = { raw: rental.deliveryAddress };
      }
      return rental;
    });
  }

  /**
   * Busca aluguéis por código de série da betoneira.
   * @param {string} concreteMixerSerialCode - O código de série da betoneira.
   * @param {object} [prismaClient=prisma] - O cliente Prisma a ser usado (para transações).
   * @returns {Promise<Array<object>>} Uma lista de aluguéis da betoneira.
   */
  async getRentalsByMixerSerialCode(concreteMixerSerialCode, prismaClient = prisma) {
    return prismaClient.rental.findMany({
      where: { concreteMixerId: concreteMixerSerialCode },
      select: { startDate: true, endDate: true },
    });
  }

  /**
   * Retorna detalhes de disponibilidade de uma betoneira, incluindo datas excluídas e status efetivo.
   * @param {string} mixerSerialCode - O código de série da betoneira.
   * @param {object} [prismaClient=prisma] - O cliente Prisma a ser usado (para transações).
   * @returns {Promise<object>} Objeto com excludedDates e effectiveStatus.
   */
  async getMixerAvailabilityDetails(mixerSerialCode, prismaClient = prisma) {
    const concreteMixer = await prismaClient.concreteMixer.findUnique({ where: { serialCode: mixerSerialCode } });

    if (!concreteMixer) {
      throw new Error('Betoneira não encontrada.');
    }

    const rentedPeriods = await this.getRentalsByMixerSerialCode(mixerSerialCode, prismaClient);

    const datesToExclude = [];
    rentedPeriods.forEach(rental => {
      let rentalStartDate = new Date(rental.startDate);
      let rentalEndDate = new Date(rental.endDate);

      let extendedEndDate = new Date(rentalEndDate);
      extendedEndDate.setDate(rentalEndDate.getDate() + 2);

      let extendedStartDate = new Date(rentalStartDate);
      extendedStartDate.setDate(rentalStartDate.getDate() - 2);

      let currentDate = extendedStartDate;
      while (currentDate <= extendedEndDate) {
        datesToExclude.push(currentDate.toISOString().split('T')[0]);
        currentDate.setDate(currentDate.getDate() + 1);
      }
    });

    let effectiveStatus = concreteMixer.status;

    if (concreteMixer.status !== 'em manutenção') {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);

      const isTodayExcluded = datesToExclude.includes(today.toISOString().split('T')[0]);
      const isTomorrowExcluded = datesToExclude.includes(tomorrow.toISOString().split('T')[0]);

      if (isTodayExcluded || isTomorrowExcluded) {
        effectiveStatus = 'alugada';
      } else {
        effectiveStatus = 'disponível';
      }
    }

    return {
      excludedDates: datesToExclude,
      effectiveStatus: effectiveStatus,
    };
  }
}

export const rentalService = new RentalService();