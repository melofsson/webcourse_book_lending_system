const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Rensa befintlig data
  await prisma.loan.deleteMany();
  await prisma.book.deleteMany();

  // Skapa böcker
  const books = await Promise.all([
    prisma.book.create({
      data: {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        isbn: '978-0061120084',
        description: 'En klassisk roman om rättvisa och rasism i det amerikanska södern under 1930-talet.',
        coverImage: 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg',
        available: true,
      },
    }),
    prisma.book.create({
      data: {
        title: '1984',
        author: 'George Orwell',
        isbn: '978-0451524935',
        description: 'En dystopisk roman om ett totalitärt samhälle där Big Brother övervakar allt.',
        coverImage: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg',
        available: true,
      },
    }),
    prisma.book.create({
      data: {
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        isbn: '978-0141439518',
        description: 'En romantisk roman om Elizabeth Bennet och Mr. Darcy i 1800-talets England.',
        coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg',
        available: false,
      },
    }),
  ]);

  console.log(`✅ Skapade ${books.length} böcker`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });