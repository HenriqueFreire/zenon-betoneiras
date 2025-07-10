import { app, server, io } from './server.js';
import { eventManager } from './lib/observer/EventManager.js';
import { inventoryObserver } from './lib/observer/InventoryObserver.js';


const PORT = process.env.PORT || 3001;

// Registrar observadores
eventManager.subscribe('RENTAL_CREATED', inventoryObserver);
eventManager.subscribe('RENTAL_UPDATED', inventoryObserver);



// Adicionar um listener para conexão de Socket.IO
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Iniciar o servidor HTTP (agora com Socket.IO anexado)
server.listen(PORT, () => {
  // console.log('Observadores registrados no EventManager.'); // Removido anteriormente
  // console.log(`Servidor rodando na porta ${PORT}`); // Removido anteriormente
});