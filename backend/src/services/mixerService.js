// backend/src/services/mixerService.js

import { PrismaClient } from '@prisma/client';
import { Subject } from '../lib/observer/observer.js';

const prisma = new PrismaClient();

/**
 * O MixerService gerencia a lógica de negócios para as betoneiras.
 * Ele atua como um Subject no padrão Observer, notificando os observadores sobre mudanças.
 */
class MixerService extends Subject {
  constructor() {
    super();
  }

  /**
   * Cria uma nova betoneira.
   * @param {object} data - Os dados da betoneira (model, capacityLiters, dailyRateBrl, status, imageUrl, description, power, voltage).
   * @returns {Promise<object>} A betoneira criada.
   */
  async createMixer(data) {
    const { serialCode, model, capacityLiters, dailyRateBrl, status, imageUrl, description, power, voltage } = data;
    const concreteMixer = await prisma.concreteMixer.create({
      data: {
        serialCode,
        capacityLiters,
        dailyRateBrl,
        status: status || 'available', // Default status
        imageUrl,
        description,
        power,
        voltage,
      },
    });
    // Notifica os observadores sobre a criação de uma nova betoneira
    this.notify({ event: 'MIXER_CREATED', data: concreteMixer });
    return concreteMixer;
  }

  /**
   * Retorna todas as betoneiras.
   * @returns {Promise<Array<object>>} Uma lista de todas as betoneiras.
   */
  async getAllMixers() {
    return prisma.concreteMixer.findMany();
  }

  /**
   * Busca uma betoneira pelo ID.
   * @param {string} id - O ID da betoneira.
   * @returns {Promise<object|null>} A betoneira encontrada ou null.
   */
  async getMixerById(serialCode) {
    return prisma.concreteMixer.findUnique({ where: { serialCode } });
  }

  /**
   * Atualiza os dados de uma betoneira.
   * @param {string} serialCode - O código de série da betoneira.
   * @param {object} data - Os dados a serem atualizados (pode incluir model, capacityLiters, dailyRateBrl, status, imageUrl, description, power, voltage).
   * @returns {Promise<object>} A betoneira atualizada.
   */
  async updateMixer(serialCode, data) {
    const updatedMixer = await prisma.concreteMixer.update({
      where: { serialCode },
      data,
    });
    // Notifica os observadores sobre a atualização (ex: disponibilidade)
    this.notify({ event: 'MIXER_UPDATED', data: updatedMixer });
    return updatedMixer;
  }

  /**
   * Deleta uma betoneira.
   * @param {string} serialCode - O código de série da betoneira.
   * @returns {Promise<void>}
   */
  async deleteMixer(serialCode) {
    await prisma.concreteMixer.delete({ where: { serialCode } });
    // Notifica os observadores sobre a deleção
    this.notify({ event: 'MIXER_DELETED', data: { serialCode } });
  }
}

// Exporta uma instância única do serviço (Singleton)
export const mixerService = new MixerService();
