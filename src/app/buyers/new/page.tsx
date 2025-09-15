
'use client';
import React from 'react';
import BuyerForm from '../../../components/BuyerForm';
import { useRouter } from 'next/navigation';

export default function NewBuyerPage() {
  const router = useRouter();
  async function handleSubmit(values: any) {
    const payload = { ...values};
    await fetch('/api/buyers', { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } });
    router.push('/buyers');
  }

  return (
    <div>
      <h2>New Buyer</h2>
      <BuyerForm onSubmit={handleSubmit} />
    </div>
  );
}
