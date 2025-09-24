// backend/src/services/rentalService.js

import { PrismaClient } from '@prisma/client';
import { eventManager } from '../lib/observer/EventManager.js';

const prisma = new PrismaClient();

class RentalService {
  async createRental(data) {
    const { userId, concreteMixerSerialCode, deliveryAddress, startDate, endDate, totalPriceBrl, status } = data;

    return prisma.$transaction(async (tx) => {
      const availability = await this.getMixerAvailabilityDetails(concreteMixerSerialCode, tx);

      if (availability.effectiveStatus === 'em manutenção') {
        throw new Error('A betoneira selecionada está em manutenção e não pode ser alugada.');
      }

      const requestedStartDate = new Date(startDate);
      const requestedEndDate = new Date(endDate);
      let loopDate = new Date(requestedStartDate);

      while (loopDate <= requestedEndDate) {
        const formattedDate = loopDate.toISOString().split('T')[0];
        if (availability.excludedDates.includes(formattedDate)) {
          throw new Error(`A betoneira não está disponível para a data ${formattedDate}.`);
        }
        loopDate.setDate(loopDate.getDate() + 1);
      }

      // Cria o endereço primeiro
      const newAddress = await tx.address.create({
        data: deliveryAddress,
      });

      // Cria o aluguel, associando ao endereço criado
      const rental = await tx.rental.create({
        data: {
          userId,
          concreteMixerId: concreteMixerSerialCode,
          addressId: newAddress.id,
          startDate: requestedStartDate,
          endDate: requestedEndDate,
          totalPriceBrl,
          status: status || 'pendente',
        },
        include: { address: true }, // Inclui o endereço no retorno
      });

      eventManager.notify('RENTAL_CREATED', rental);
      return rental;
    });
  }

  async updateRental(id, data) {
    const { deliveryAddress, ...rentalData } = data;

    return prisma.$transaction(async (tx) => {
      let addressId;

      // Se um novo endereço for fornecido, atualiza o endereço existente
      if (deliveryAddress) {
        const existingRental = await tx.rental.findUnique({ where: { id } });
        if (!existingRental) throw new Error('Aluguel não encontrado.');
        
        const updatedAddress = await tx.address.update({
          where: { id: existingRental.addressId },
          data: deliveryAddress,
        });
        addressId = updatedAddress.id;
      }

      const updatedRental = await tx.rental.update({
        where: { id },
        data: {
          ...rentalData,
          ...(addressId && { addressId }),
        },
        include: { address: true },
      });

      eventManager.notify('RENTAL_UPDATED', updatedRental);
      return updatedRental;
    });
  }

  async getAllRentals() {
    return prisma.rental.findMany({ include: { user: true, concreteMixer: true, address: true } });
  }

  async getRentalById(id) {
    return prisma.rental.findUnique({ 
      where: { id },
      include: { user: true, concreteMixer: true, address: true } 
    });
  }

  async getRentalsByUserId(userId) {
    return prisma.rental.findMany({
      where: { userId },
      include: { user: true, concreteMixer: true, address: true },
    });
  }

  async getRentalsByMixerSerialCode(concreteMixerSerialCode, prismaClient = prisma) {
    return prismaClient.rental.findMany({
      where: { concreteMixerId: concreteMixerSerialCode },
      select: { startDate: true, endDate: true },
    });
  }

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

      const isTodayExcluded = datesToExclude.includes(today.toISOString().split('T')[0]);

      if (isTodayExcluded) {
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