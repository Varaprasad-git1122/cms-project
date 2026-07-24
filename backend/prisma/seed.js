const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Admin@12345', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      passwordHash,
      name: 'Site Admin',
      role: 'ADMIN',
    },
  });
  console.log('Seeded admin:', admin.email);

  const home = await prisma.page.upsert({
    where: { slug: 'home' },
    update: {},
    create: {
      slug: 'home',
      title: 'Home',
      navLabel: 'Home',
      navOrder: 0,
      isPublished: true,
      description: 'Welcome page',
    },
  });

  await prisma.section.create({
    data: {
      pageId: home.id,
      title: 'Hero',
      order: 0,
      blocks: [
        { id: 'b1', type: 'heading', data: { level: 1, text: 'Welcome to Our Site' } },
        { id: 'b2', type: 'paragraph', data: { html: '<p>This content comes from the database.</p>' } },
      ],
    },
  });

  console.log('Seeded home page');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });