import express from 'express';
import cors from 'cors';
import http from 'http'; // Importar módulo http
import { Server } from 'socket.io'; // Importar Server do socket.io

import { router as userRoutes } from './routes/userRoutes.js';
import { router as mixerRoutes } from './routes/mixerRoutes.js';
import { router as rentalRoutes } from './routes/rentalRoutes.js';

const app = express();
const server = http.createServer(app); // Criar servidor HTTP
const io = new Server(server, {
  cors: {
    origin: "*", // Permitir todas as origens para desenvolvimento
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use('/mixers', mixerRoutes);
app.use('/rentals', rentalRoutes);

// Exportar o servidor e o io para que possam ser usados em index.js
export { app, server, io };