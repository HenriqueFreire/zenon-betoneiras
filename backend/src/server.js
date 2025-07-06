// backend/src/server.js

import express from 'express';
import cors from 'cors';
import { router as mixerRoutes } from './routes/mixerRoutes.js';
import { router as userRoutes } from './routes/userRoutes.js';
import { router as rentalRoutes } from './routes/rentalRoutes.js';

// Cria a instância da aplicação Express
const app = express();

// Middleware para habilitar CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware para fazer o parse de requisições com corpo em JSON
app.use(express.json());

app.use('/mixers', mixerRoutes);

// Define a rota base para as operações com usuários
app.use('/users', userRoutes);

// Define a rota base para as operações com aluguéis
app.use('/rentals', rentalRoutes);

// Define a porta do servidor, com um fallback para a porta 3001
const PORT = process.env.PORT || 3001;

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});


