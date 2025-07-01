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
   * @param {object} data - Os dados da betoneira (name, capacity).
   * @returns {Promise<object>} A betoneira criada.
   */
  async createMixer(data) {
    const mixer = await prisma.mixer.create({
      data,
    });
    // Notifica os observadores sobre a criação de uma nova betoneira
    this.notify({ event: 'MIXER_CREATED', data: mixer });
    return mixer;
  }

  /**
   * Retorna todas as betoneiras.
   * @returns {Promise<Array<object>>} Uma lista de todas as betoneiras.
   */
  async getAllMixers() {
    return prisma.mixer.findMany();
  }

  /**
   * Busca uma betoneira pelo ID.
   * @param {string} id - O ID da betoneira.
   * @returns {Promise<object|null>} A betoneira encontrada ou null.
   */
  async getMixerById(id) {
    return prisma.mixer.findUnique({ where: { id } });
  }

  /**
   * Atualiza os dados de uma betoneira.
   * @param {string} id - O ID da betoneira.
   * @param {object} data - Os dados a serem atualizados.
   * @returns {Promise<object>} A betoneira atualizada.
   */
  async updateMixer(id, data) {
    const updatedMixer = await prisma.mixer.update({
      where: { id },
      data,
    });
    // Notifica os observadores sobre a atualização (ex: disponibilidade)
    this.notify({ event: 'MIXER_UPDATED', data: updatedMixer });
    return updatedMixer;
  }

  /**
   * Deleta uma betoneira.
   * @param {string} id - O ID da betoneira.
   * @returns {Promise<void>}
   */
  async deleteMixer(id) {
    await prisma.mixer.delete({ where: { id } });
    // Notifica os observadores sobre a deleção
    this.notify({ event: 'MIXER_DELETED', data: { id } });
  }
}

// Exporta uma instância única do serviço (Singleton)
export const mixerService = new MixerService();