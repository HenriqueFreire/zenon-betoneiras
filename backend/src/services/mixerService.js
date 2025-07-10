import { PrismaClient } from '@prisma/client';
import { rentalService } from './rentalService.js'; // Importa o rentalService
import { eventManager } from '../lib/observer/EventManager.js'; // Importar eventManager

const prisma = new PrismaClient();

/**
 * O MixerService gerencia a lógica de negócios para as betoneiras.
 */
class MixerService {
  /**
   * Cria uma nova betoneira.
   * @param {object} data - Os dados da betoneira (model, capacityLiters, dailyRateBrl, status, imageUrl, description, power, voltage).
   * @returns {Promise<object>} A betoneira criada.
   */
  async createMixer(data) {
    const { serialCode, _model, capacityLiters, dailyRateBrl, status, imageUrl, description, power, voltage } = data;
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
    eventManager.notify('MIXER_CREATED', concreteMixer); // Notificar EventManager
    return concreteMixer;
  }

  /**
   * Retorna todas as betoneiras com seu status efetivo.
   * @returns {Promise<Array<object>>} Uma lista de todas as betoneiras com effectiveStatus.
   */
  async getAllMixers() {
    try { // Adicionado try-catch para depuração
      const mixers = await prisma.concreteMixer.findMany();
      
      const mixersWithAvailability = await Promise.all(mixers.map(async (mixer) => {
        const { effectiveStatus } = await rentalService.getMixerAvailabilityDetails(mixer.serialCode);
        return { ...mixer, status: effectiveStatus }; // Sobrescreve o status com o effectiveStatus
      }));

      return mixersWithAvailability;
    } catch (error) {
      console.error('Error in getAllMixers:', error.message, error.stack); // Log detalhado
      throw error; // Re-lança o erro para ser capturado pela rota
    }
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
    eventManager.notify('MIXER_UPDATED', updatedMixer); // Notificar EventManager
    return updatedMixer;
  }

  /**
   * Deleta uma betoneira.
   * @param {string} serialCode - O código de série da betoneira.
   * @returns {Promise<void>}
   */
  async deleteMixer(serialCode) {
    const deletedMixer = await prisma.concreteMixer.delete({ where: { serialCode } });
    eventManager.notify('MIXER_DELETED', deletedMixer); // Notificar EventManager
  }
}

// Exporta uma instância única do serviço (Singleton)
export const mixerService = new MixerService();