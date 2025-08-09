// backend/seed.js

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando o processo de seeding...');

  // Limpar dados existentes na ordem correta para evitar erros de chave estrangeira
  await prisma.rental.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.concreteMixer.deleteMany({});
  await prisma.address.deleteMany({}); // Limpa a nova tabela de endereços
  console.log('Dados antigos removidos.');

  // Criar usuários
  const passwordHash = await bcrypt.hash('123456', 10);
  const adminUser = await prisma.user.create({
    data: {
      name: 'Alice Admin',
      email: 'admin@example.com',
      passwordHash,
      role: 'ADMIN',
    },
  });

  const clientUser1 = await prisma.user.create({
    data: {
      name: 'Bob Cliente',
      email: 'cliente1@example.com',
      passwordHash,
      role: 'CLIENT',
    },
  });

  const clientUser2 = await prisma.user.create({
    data: {
      name: 'Charlie Cliente',
      email: 'cliente2@example.com',
      passwordHash,
      role: 'CLIENT',
    },
  });
  console.log('Usuários criados.');

  // Criar betoneiras
  await prisma.concreteMixer.createMany({
    data: [
      { serialCode: 'MOTOMIL-K57BBPP-001', model: 'MOTOMIL-K57BBPP', capacityLiters: 400, dailyRateBrl: 120, status: 'disponível', imageUrl: 'https://img.lojadomecanico.com.br/256/31/284/554523/1681992436299.JPG' },
      { serialCode: 'MOTOMIL-K8923-001', model: 'MOTOMIL-K8923', capacityLiters: 150, dailyRateBrl: 36.0, status: 'disponível', imageUrl: 'https://img.lojadomecanico.com.br/256/46/448/618421/1744653399602.JPG' },
      { serialCode: 'MENEGOTTI-4002108-001', model: 'MENEGOTTI-4002108', capacityLiters: 250, dailyRateBrl: 90, status: 'em_manutenção', imageUrl: 'https://img.lojadomecanico.com.br/256/31/284/98281/1743614106288.JPG' },
    ],
  });
  console.log('Betoneiras criadas.');

  // Criar Endereços
  const address1 = await prisma.address.create({
    data: {
      street: 'Rua das Flores', number: '123', neighborhood: 'Centro', city: 'São Paulo', state: 'SP', zipCode: '01001-000',
    },
  });

  const address2 = await prisma.address.create({
    data: {
      street: 'Avenida Paulista', number: '1578', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP', zipCode: '01310-200',
    },
  });
  console.log('Endereços criados.');

  // Criar aluguéis
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);

  await prisma.rental.create({
    data: {
      userId: clientUser1.id,
      concreteMixerId: 'MOTOMIL-K57BBPP-001',
      addressId: address1.id, // Associa ao endereço criado
      startDate: today,
      endDate: nextWeek,
      totalPriceBrl: 120 * 7,
      status: 'pendente',
    },
  });

  await prisma.rental.create({
    data: {
      userId: clientUser2.id,
      concreteMixerId: 'MOTOMIL-K8923-001',
      addressId: address2.id, // Associa ao endereço criado
      startDate: today,
      endDate: nextWeek,
      totalPriceBrl: 36 * 7,
      status: 'confirmado',
    },
  });
  console.log('Aluguéis criados.');

  console.log('Seeding finalizado com sucesso!');
}

main()
  .catch((e) => {
    console.error('Ocorreu um erro durante o seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });