
import { prisma } from '../../lib/db';
import Link from 'next/link';

export default async function BuyersPage({ searchParams }: { searchParams: any }) {
  const page = Number(searchParams.page || 1);
  const take = 15;
  const skip = (page - 1) * take;

  const where: any = {};
  if (searchParams.city) where.city = searchParams.city;
  if (searchParams.propertyType) where.propertyType = searchParams.propertyType;
  if (searchParams.status) where.status = searchParams.status;
  if (searchParams.search) {
    where.OR = [
      { fullName: { contains: searchParams.search, mode: 'insensitive' } },
      { email: { contains: searchParams.search, mode: 'insensitive' } },
      { phone: { contains: searchParams.search } },
    ];
  }
 
  const [buyers, total] = await Promise.all([
    prisma.buyer.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      skip,
      take,
    }),
    prisma.buyer.count({ where }),
  ]);

  // All Transaction List
  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>Buyers</h2>
        <Link href="/buyers/new">New Lead</Link>
      </div>
      <table border ="1px" height ="200px" width="567px" cellspacing="2px" cellpadding="20px" style={{width:'100%', borderCollapse:'collapse'}}>
        <thead>
          <tr>
            <th>Name</th><th>Phone</th><th>City</th><th>Property</th><th>Budget</th><th>Timeline</th><th>Status</th><th>Updated</th>
          </tr>
        </thead>
        <tbody>
          {buyers.map(b => (
            <tr key={b.id}>
              <td><Link href={`/buyers/${b.id}`}>{b.fullName}</Link></td>
              <td>{b.phone}</td>
              <td>{b.city}</td>
              <td>{b.propertyType}</td>
              <td>{b.budgetMin ?? ''} - {b.budgetMax ?? ''}</td>
              <td>{b.timeline}</td>
              <td>{b.status}</td>
              <td>{new Date(b.updatedAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:12}}>
        Page {page} of {Math.ceil(total / take)}
      </div>
    </div>
  );
}
