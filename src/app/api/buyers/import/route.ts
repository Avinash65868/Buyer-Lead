
import { NextResponse } from 'next/server';
import { parseBuyersCsv } from '@/utils/csv';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/auth';


export async function POST(req: Request) {
  const user = requireUser();
  const text = await req.text();
  const { valid, errors } = parseBuyersCsv(text);
  if (errors.length) return NextResponse.json({ errors }, { status: 400 });
  // insert in transaction
  await prisma.$transaction(valid.map(v => prisma.buyer.create({
    data: { ...v, tags: v.tags || [], ownerId: user.id }
  })));
  return NextResponse.json({ inserted: valid.length });
}
