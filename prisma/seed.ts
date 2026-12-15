import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { menus } from '../src/menus/menus.data.js';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
const { hostname, port, username, password, pathname } = new URL(url);

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb({
    host: hostname,
    port: Number(port),
    user: decodeURIComponent(username),
    password: decodeURIComponent(password),
    database: pathname.slice(1),
    connectionLimit: 5,
    connectTimeout: 5000,
    allowPublicKeyRetrieval: true,
  }),
});

try {
  for (const menu of menus) {
    await prisma.menu.upsert({
      where: { id: menu.id },
      create: menu,
      update: {},
    });
  }
  console.log('ข้อมูลตั้งต้นพร้อมแล้ว', menus.length, 'รายการ');
} finally {
  await prisma.$disconnect();
}