import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  // Estado para rastrear atualizações e forçar a atualização de componentes
  const [lastUpdate, setLastUpdate] = useState(0);

  useEffect(() => {
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    // Função genérica para lidar com eventos que exigem atualização de dados
    const handleDataUpdate = (eventData) => {
      console.log('Evento de atualização recebido, acionando atualização da UI:', eventData);
      setLastUpdate(prev => prev + 1); // Incrementa para acionar re-renderização
    };

    // Lista de eventos que devem acionar uma atualização no catálogo
    const eventsToListen = ['MIXER_UPDATED', 'RENTAL_CREATED', 'RENTAL_UPDATED', 'MIXER_DELETED'];
    eventsToListen.forEach(event => newSocket.on(event, handleDataUpdate));

    return () => {
      // Limpa os listeners ao desmontar
      eventsToListen.forEach(event => newSocket.off(event, handleDataUpdate));
      newSocket.disconnect();
    };
  }, []);

  // O valor do contexto agora inclui o socket e o gatilho de atualização
  const contextValue = { socket, lastUpdate };

  return (
    <SocketContext.Provider value={contextValue}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  return useContext(SocketContext);
};