const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function testConnection() {
  try {
    console.log('Testing database connection...');

    // Test basic connection
    const userCount = await prisma.user.count();
    console.log(`✅ Database connected! Found ${userCount} users`);

    // List all users
    const users = await prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        role: true
      }
    });

    console.log('\nExisting users:');
    users.forEach(user => {
      console.log(`  - ${user.username} (${user.role}) - ${user.email}`);
    });

    // Test password verification for dad
    const dad = await prisma.user.findUnique({
      where: { username: 'dad' }
    });

    if (dad) {
      const isValid = await bcrypt.compare('password123', dad.passwordHash);
      console.log(`\n✅ Password verification for 'dad': ${isValid ? 'SUCCESS' : 'FAILED'}`);
    } else {
      console.log('\n❌ User "dad" not found - need to run seed');
    }

  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();