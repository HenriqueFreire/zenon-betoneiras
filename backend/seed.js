// backend/seed.js

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  

  // Limpar dados existentes
  await prisma.rental.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.concreteMixer.deleteMany({});
  console.log('Dados antigos removidos.');

  // Criar usuários
  const passwordHash = await bcrypt.hash('123456', 10);
  const adminUser = await prisma.user.create({
    data: {
      name: 'Alice Admin',
      email: 'admin@example.com',
      passwordHash,
      role: 'admin',
    },
  });

  const clientUser1 = await prisma.user.create({
    data: {
      name: 'Bob Cliente',
      email: 'cliente1@example.com',
      passwordHash,
      role: 'client',
    },
  });

  const clientUser2 = await prisma.user.create({
    data: {
      name: 'Charlie Cliente',
      email: 'cliente2@example.com',
      passwordHash,
      role: 'client',
    },
  });

  const clientUser3 = await prisma.user.create({
    data: {
      name: 'Diana Cliente',
      email: 'cliente3@example.com',
      passwordHash,
      role: 'client',
    },
  });
  console.log('Criados 4 usuários (1 admin, 3 clientes).');
  

  // Criar betoneiras
  await prisma.concreteMixer.createMany({
    data: [
      {
        serialCode: 'MIX001',
        model: 'CSM 400L',
        capacityLiters: 400,
        dailyRateBrl: 150.0,
        status: 'dísponível',
        imageUrl: 'https://www.csm.ind.br/wp-content/uploads/2021/07/betoneira-400l-1-1.png',
        description: 'Betoneira profissional de 400 litros, ideal para grandes obras.',
        power: 2.0,
        voltage: '220V',
      },
      {
        serialCode: 'MIX002',
        model: 'Menegotti 150L',
        capacityLiters: 150,
        dailyRateBrl: 80.0,
        status: 'dísponível',
        imageUrl: 'https://www.menegotti.ind.br/wp-content/uploads/2022/03/Betoneira-150L-Rental.png',
        description: 'Betoneira compacta e eficiente para pequenas e médias reformas.',
        power: 0.5,
        voltage: '110V',
      },
      {
        serialCode: 'MIX003',
        model: 'Fischer MOB-400',
        capacityLiters: 400,
        dailyRateBrl: 160.0,
        status: 'em manutenção',
        imageUrl: 'https://www.fischer.com.br/wp-content/uploads/2020/09/betoneira-mob-400-1.png',
        description: 'Betoneira robusta com rodas para fácil mobilidade.',
        power: 2.0,
        voltage: '220V',
      },
      {
        serialCode: 'MIX004',
        model: 'CSM 120L',
        capacityLiters: 120,
        dailyRateBrl: 65.0,
        status: 'alugada',
        imageUrl: 'https://www.csm.ind.br/wp-content/uploads/2021/07/betoneira-120l-1.png',
        description: 'Betoneira hobby, perfeita para pequenos reparos e uso doméstico.',
        power: 0.3,
        voltage: '110V',
      },
      {
        serialCode: 'MIX005',
        model: 'Vibromak 250L',
        capacityLiters: 250,
        dailyRateBrl: 110.0,
        status: 'disponível',
        imageUrl: 'https://example.com/vibromak250.png',
        description: 'Betoneira de médio porte, ideal para construções residenciais.',
        power: 1.5,
        voltage: '220V',
      },
    ],
  });
  console.log('Criadas 5 betoneiras.');

  // Criar aluguéis
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  const twoWeeksAgo = new Date(today);
  twoWeeksAgo.setDate(today.getDate() - 14);
  const lastWeek = new Date(today);
  lastWeek.setDate(today.getDate() - 7);

  // Aluguel pendente
  const rental1 = await prisma.rental.create({
    data: {
      userId: clientUser1.id,
      concreteMixerId: 'MIX001',
      deliveryAddress: 'Rua A, 123 - Cidade X',
      startDate: today,
      endDate: nextWeek,
      totalPriceBrl: 150.0 * 7,
      status: 'pendente',
    },
  });
  // Atualizar status da betoneira para alugada
  await prisma.concreteMixer.update({
    where: { serialCode: 'MIX001' },
    data: { status: 'alugada' },
  });

  // Aluguel concluído
  const rental2 = await prisma.rental.create({
    data: {
      userId: clientUser2.id,
      concreteMixerId: 'MIX002',
      deliveryAddress: 'Avenida B, 456 - Cidade Y',
      startDate: twoWeeksAgo,
      endDate: lastWeek,
      totalPriceBrl: 80.0 * 7,
      status: 'concluído',
    },
  });
  // Betoneira volta a ficar disponível após aluguel concluído
  await prisma.concreteMixer.update({
    where: { serialCode: 'MIX002' },
    data: { status: 'disponível' },
  });

  // Aluguel futuro
  const rental3 = await prisma.rental.create({
    data: {
      userId: clientUser3.id,
      concreteMixerId: 'MIX004',
      deliveryAddress: 'Praça C, 789 - Cidade Z',
      startDate: nextWeek,
      endDate: new Date(nextWeek.getDate() + 7),
      totalPriceBrl: 65.0 * 7,
      status: 'pendente',
    },
  });
  // Atualizar status da betoneira para alugada
  await prisma.concreteMixer.update({
    where: { serialCode: 'MIX004' },
    data: { status: 'alugada' },
  });

  console.log('Criados 3 aluguéis de exemplo.');

  console.log('Seeding finalizado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });