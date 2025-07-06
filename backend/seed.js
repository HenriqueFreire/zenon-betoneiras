// backend/seed.js

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando o processo de seeding...');

  // Limpar dados existentes
  await prisma.rental.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.concreteMixer.deleteMany({});
  console.log('Dados antigos removidos.');

  // Criar usuários
  const passwordHash = await bcrypt.hash('123456', 10);
  const user1 = await prisma.user.create({
    data: {
      name: 'Alice Admin',
      email: 'admin@example.com',
      passwordHash,
      role: 'admin',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Bob Cliente',
      email: 'cliente@example.com',
      passwordHash,
      role: 'client',
    },
  });
  console.log(`Criados 2 usuários: ${user1.name} e ${user2.name}`);

  // Criar betoneiras
  await prisma.concreteMixer.createMany({
    data: [
      {
        model: 'CSM 400L',
        capacityLiters: 400,
        dailyRateBrl: 150.0,
        status: 'available',
        imageUrl: 'https://www.csm.ind.br/wp-content/uploads/2021/07/betoneira-400l-1-1.png',
        description: 'Betoneira profissional de 400 litros, ideal para grandes obras.',
        power: 2.0,
        voltage: '220V',
      },
      {
        model: 'Menegotti 150L',
        capacityLiters: 150,
        dailyRateBrl: 80.0,
        status: 'available',
        imageUrl: 'https://www.menegotti.ind.br/wp-content/uploads/2022/03/Betoneira-150L-Rental.png',
        description: 'Betoneira compacta e eficiente para pequenas e médias reformas.',
        power: 0.5,
        voltage: '110V',
      },
      {
        model: 'Fischer MOB-400',
        capacityLiters: 400,
        dailyRateBrl: 160.0,
        status: 'maintenance',
        imageUrl: 'https://www.fischer.com.br/wp-content/uploads/2020/09/betoneira-mob-400-1.png',
        description: 'Betoneira robusta com rodas para fácil mobilidade.',
        power: 2.0,
        voltage: '220V',
      },
      {
        model: 'CSM 120L',
        capacityLiters: 120,
        dailyRateBrl: 65.0,
        status: 'rented',
        imageUrl: 'https://www.csm.ind.br/wp-content/uploads/2021/07/betoneira-120l-1.png',
        description: 'Betoneira hobby, perfeita para pequenos reparos e uso doméstico.',
        power: 0.3,
        voltage: '110V',
      },
    ],
  });
  console.log('Criadas 4 betoneiras.');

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
