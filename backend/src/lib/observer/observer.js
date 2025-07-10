// backend/src/lib/observer/observer.js

/**
 * A classe Subject gerencia uma lista de observadores e os notifica sobre mudanças de estado.
 */
export class Subject {
  constructor() {
    this.observers = [];
  }

  /**
   * Adiciona um observador à lista.
   * @param {Observer} observer - A instância do observador a ser adicionada.
   */
  addObserver(observer) {
    this.observers.push(observer);
  }

  /**
   * Remove um observador da lista.
   * @param {Observer} observer - A instância do observador a ser removida.
   */
  removeObserver(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  /**
   * Notifica todos os observadores sobre uma mudança.
   * @param {*} data - Os dados a serem enviados para os observadores.
   */
  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

/**
 * A classe Observer define a interface para objetos que devem ser notificados sobre mudanças em um Subject.
 * Classes concretas de observadores devem herdar desta e implementar o método `update`.
 */
export class Observer {
  /**
   * Recebe atualizações de um Subject.
   * Este método deve ser sobrescrito por classes concretas de observadores.
   * @param {*} data - Os dados recebidos do Subject.
   */
  update(_data) {
    throw new Error("O método 'update' do Observer deve ser implementado pela subclasse.");
  }
}