import { prisma } from '@/lib/db'
import Link from 'next/link';
import BuyerForm from '../../../../components/BuyerForm';

export default async function BuyerView({ params }: { params: { id: string } }) {
  const id = params.id;
  const buyer = await prisma.buyer.findUnique({ where: { id } });
  if (!buyer) return <div>Not found</div>;

  const history = await prisma.buyerHistory.findMany({
    where: { buyerId: id },
    orderBy: { changedAt: 'desc' },
    take: 5,
  });
   // Recent History Detail
  return (
    <div>
      <h2>{buyer.fullName}</h2>
      <div>
        <strong>Phone:</strong> {buyer.phone}
      </div>

      <div style={{ marginTop: 12 }}>
        <h3>Edit</h3>
        <Link href={`/buyers/${id}/edit`}>Edit (not implemented)</Link>
      </div>
      <div style={{ marginTop: 12 }}>
        <h3>Recent history</h3>
        {history.length === 0 ? (
          <p>No history found.</p>
        ) : (
          <table className="border border-gray-500 border-collapse w-full text-sm" border="1px" height ="200px" width="567px" cellspacing="2px" cellpadding="20px">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-500 px-2 py-1">Changed At</th>
                <th className="border border-gray-500 px-2 py-1">Changed By</th>
                <th className="border border-gray-500 px-2 py-1">Diff</th>
              </tr>
            </thead>
            <tbody>
              {history.map(h => (
                <tr key={h.id} className="hover:bg-gray-50">
                  <td className="border border-gray-500 px-2 py-1">
                    {new Date(h.changedAt).toLocaleString()}
                  </td>
                  <td className="border border-gray-500 px-2 py-1">{h.changedBy}</td>
                  <td className="border border-gray-500 px-2 py-1">
                    <pre className="whitespace-pre-wrap text-xs">
                      {JSON.stringify(h.diff, null, 2)}
                    </pre>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
