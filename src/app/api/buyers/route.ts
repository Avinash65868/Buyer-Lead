
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { buyerCreateSchema } from '@/lib/validators';
import { requireUser } from '@/lib/auth';

//POST request to add Buyer detail
export async function POST(req: Request) {
  const user = requireUser();
  const body = await req.json();
  const parse = buyerCreateSchema.safeParse(body);
  if (!parse.success) return NextResponse.json({ error: parse.error.errors }, { status: 400 });
  const data = parse.data;
  const created = await prisma.buyer.create({
    data: {
      ...data,
      ownerId: user.id,
    }
  });
  await prisma.buyerHistory.create({
    data: {
      buyerId: created.id,
      changedBy: user.id,
      diff: { created: true, data }
    }
  });
  return NextResponse.json(created);
}

//GET call  to fetch on the basis of page
export async function GET(req: Request) {
  const url = new URL(req.url);
  const page = Number(url.searchParams.get('page') || '1');
  const take = 10;
  const skip = (page - 1) * take;
  const where: any = {};
  const search = url.searchParams.get('search');
  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { phone: { contains: search } },
    ];
  }
  const buyers = await prisma.buyer.findMany({ where, skip, take, orderBy: { updatedAt: 'desc' } });
  return NextResponse.json(buyers);
}
