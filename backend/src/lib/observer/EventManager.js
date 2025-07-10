import { io } from '../../server.js'; // Importar a instância io

class EventManager {
  constructor() {
    this.observers = {};
  }

  subscribe(eventType, observer) {
    if (!this.observers[eventType]) {
      this.observers[eventType] = [];
    }
    this.observers[eventType].push(observer);
  }

  unsubscribe(eventType, observer) {
    if (this.observers[eventType]) {
      this.observers[eventType] = this.observers[eventType].filter(obs => obs !== observer);
    }
  }

  notify(eventType, data) {
    if (this.observers[eventType]) {
      this.observers[eventType].forEach(observer => observer.update(eventType, data));
    }
    // Emitir evento via Socket.IO para o frontend
    io.emit(eventType, data); // Emitir o evento para todos os clientes conectados
    console.log(`[EventManager] Evento ${eventType} emitido via Socket.IO com dados:`, data);
  }
}

export const eventManager = new EventManager();