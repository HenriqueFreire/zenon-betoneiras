import { mixerService } from '../../services/mixerService.js';

export class InventoryObserver {
  async update(eventType, rental) {
    console.log(`[InventoryObserver] Evento recebido: ${eventType} para aluguel ${rental.id}`);

    // Garante que o rental tenha o concreteMixerId
    if (!rental || !rental.concreteMixerId) {
      console.warn(`[InventoryObserver] Dados de aluguel inválidos ou sem concreteMixerId:`, rental);
      return;
    }

    let newMixerStatus;
    switch (rental.status) {
      case 'pendente':
      case 'confirmado':
      case 'em andamento':
        newMixerStatus = 'alugada';
        break;
      case 'concluído':
      case 'cancelado':
        newMixerStatus = 'disponível';
        break;
      default:
        console.log(`[InventoryObserver] Status de aluguel desconhecido: ${rental.status}. Nenhuma ação no status da betoneira.`);
        return;
    }

    try {
      await mixerService.updateMixer(rental.concreteMixerId, { status: newMixerStatus });
      console.log(`[InventoryObserver] Betoneira ${rental.concreteMixerId} atualizada para status: ${newMixerStatus} devido ao aluguel ${rental.id}.`);
    } catch (error) {
      console.error(`[InventoryObserver] Erro ao atualizar status da betoneira ${rental.concreteMixerId}:`, error);
    }
  }
}

export const inventoryObserver = new InventoryObserver();
