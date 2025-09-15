
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

//Get call to fetch detail Buyer detail
export async function GET(req: Request) {
  const url = new URL(req.url);
  const search = url.searchParams.get('search') || undefined;
  const where: any = {};
  if (search) where.OR = [
    { fullName: { contains: search, mode: 'insensitive' } },
    { email: { contains: search, mode: 'insensitive' } },
    { phone: { contains: search } },
  ];
  const buyers = await prisma.buyer.findMany({ where, orderBy: { updatedAt: 'desc' } });
  const header = 'fullName,email,phone,city,propertyType,bhk,purpose,budgetMin,budgetMax,timeline,source,notes,status\n';
  const rows = buyers.map(b => [
    b.fullName,
    b.email ?? '',
    b.phone,
    b.city,
    b.propertyType,
    b.bhk ?? '',
    b.purpose,
    b.budgetMin ?? '',
    b.budgetMax ?? '',
    b.timeline,
    b.source,
    (b.notes ?? '').replace(/\n/g,' '),
    b.status
  ].map(v => String(v).replace(/,/g,'')).join(',')).join('\n');
  const csv = header + rows;
  return new Response(csv, { headers: { 'Content-Type': 'text/csv', 'Content-Disposition': 'attachment; filename=buyers.csv' }});
}
