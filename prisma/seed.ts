
import { PrismaClient} from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.buyer.create({
    data: {
      fullName: 'Demo Buyer',
      email: 'demo@buyer.com',
      phone: '9876543210',
      city: 'Chandigarh',
      propertyType: 'Apartment',
      bhk: 'TWO' ,
      purpose: 'Buy',
      budgetMin: 5000000,
      budgetMax: 8000000,
      timeline: 'ZERO_0_3M',
      source: 'Website',
      notes: 'Seeded buyer',
      ownerId: 'demo-user'
    }
  });
  console.log('Seeded');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(()=>prisma.$disconnect());
