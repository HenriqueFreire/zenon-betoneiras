import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import { router as userRoutes } from './routes/userRoutes.js';
import { router as mixerRoutes } from './routes/mixerRoutes.js';
import { router as rentalRoutes } from './routes/rentalRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

export const app = express();
export const server = http.createServer(app);
export const io = new Server(server, {
  cors: {
    origin: '*', // Em produção, restrinja para o seu domínio do frontend
    methods: ['GET', 'POST'],
  },
});

// Middlewares de segurança e parsing
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rotas da API
app.use('/api/users', userRoutes);
app.use('/api/mixers', mixerRoutes);
app.use('/api/rentals', rentalRoutes);

// Rota de health check
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Middleware de tratamento de erros (deve ser o último)
app.use(errorHandler);