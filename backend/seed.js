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
  const _adminUser = await prisma.user.create({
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
        serialCode: 'MOTOMIL-K57BBPP-001',
        model: 'MOTOMIL-K57BBPP',
        capacityLiters: 400,
        dailyRateBrl: 120,
        status: 'disponível',
        imageUrl: 'https://img.lojadomecanico.com.br/256/31/284/554523/1681992436299.JPG',
        description: 'Betoneira profissional de 400 litros, ideal para grandes obras.',
        power: 2.0,
        voltage: '220V',
      },
      {
        serialCode: 'MOTOMIL-K8923-001',
        model: 'MOTOMIL-K8923',
        capacityLiters: 150,
        dailyRateBrl: 36.0,
        status: 'disponível',
        imageUrl: 'https://img.lojadomecanico.com.br/256/46/448/618421/1744653399602.JPG',
        description: 'Betoneira compacta e eficiente para pequenas e médias reformas.',
        power: 0.5,
        voltage: '220V',
      },
      {
        serialCode: 'MENEGOTTI-4002108-001',
        model: 'MENEGOTTI-4002108',
        capacityLiters: 250,
        dailyRateBrl: 90,
        status: 'em manutenção',
        imageUrl: 'https://img.lojadomecanico.com.br/256/31/284/98281/1743614106288.JPG',
        description: 'Betoneira robusta com rodas para fácil mobilidade.',
        power: 1.0,
        voltage: '220V',
      },
      {
        serialCode: 'MAQTRON-M-120-001',
        model: 'MAQTRON-M-120',
        capacityLiters: 120,
        dailyRateBrl: 36,
        status: 'alugada',
        imageUrl: 'https://img.lojadomecanico.com.br/256/31/284/91907/1651833428968.JPG',
        description: 'Betoneira hobby, perfeita para pequenos reparos e uso doméstico.',
        power: 0.5,
        voltage: '220V',
      },
      {
        serialCode: 'METALPAMA-30207-001',
        model: 'METALPAMA-30207',
        capacityLiters: 200,
        dailyRateBrl: 60,
        status: 'disponível',
        imageUrl: 'https://img.lojadomecanico.com.br/256/31/284/181014/1621428492749.JPG',
        description: 'Betoneira de médio porte, ideal para construções residenciais.',
        power: 1.0,
        voltage: '110/220V',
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
  const _rental1 = await prisma.rental.create({
    data: {
      userId: clientUser1.id,
      concreteMixerId: 'MOTOMIL-K57BBPP-001',
      deliveryAddress: JSON.stringify({
        street: 'Rua A',
        number: '123',
        complement: '',
        neighborhood: 'Centro',
        city: 'Cidade X',
        state: 'XX',
        zipCode: '00000-000',
      }),
      startDate: today,
      endDate: nextWeek,
      totalPriceBrl: 150.0 * 7,
      status: 'pendente',
    },
  });
  // Atualizar status da betoneira para alugada
  await prisma.concreteMixer.update({
    where: { serialCode: 'MOTOMIL-K57BBPP-001' },
    data: { status: 'alugada' },
  });

  // Aluguel concluído
  const _rental2 = await prisma.rental.create({
    data: {
      userId: clientUser2.id,
      concreteMixerId: 'MOTOMIL-K8923-001',
      deliveryAddress: JSON.stringify({
        street: 'Avenida B',
        number: '456',
        complement: '',
        neighborhood: 'Bairro Y',
        city: 'Cidade Y',
        state: 'YY',
        zipCode: '11111-111',
      }),
      startDate: twoWeeksAgo,
      endDate: lastWeek,
      totalPriceBrl: 80.0 * 7,
      status: 'concluído',
    },
  });
  // Betoneira volta a ficar disponível após aluguel concluído
  await prisma.concreteMixer.update({
    where: { serialCode: 'MOTOMIL-K8923-001' },
    data: { status: 'disponível' },
  });

  // Aluguel futuro
  const _rental3 = await prisma.rental.create({
    data: {
      userId: clientUser3.id,
      concreteMixerId: 'MAQTRON-M-120-001',
      deliveryAddress: JSON.stringify({
        street: 'Praça C',
        number: '789',
        complement: '',
        neighborhood: 'Vila Z',
        city: 'Cidade Z',
        state: 'ZZ',
        zipCode: '22222-222',
      }),
      startDate: lastWeek,
      endDate: nextWeek,
      totalPriceBrl: 65.0 * 14,
      status: 'pendente',
    },
  });
  // Atualizar status da betoneira para alugada
  await prisma.concreteMixer.update({
    where: { serialCode: 'MAQTRON-M-120-001' },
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