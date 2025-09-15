
import { buyerCreateSchema } from '../src/lib/validators';

test('budgetMax must be >= budgetMin', () => {
  const ok = buyerCreateSchema.safeParse({
    fullName: 'A B',
    phone: '9876543210',
    city: 'Chandigarh',
    propertyType: 'Plot',
    purpose: 'Buy',
    timeline: '0-3m',
    source: 'Website',
    budgetMin: 100,
    budgetMax: 200
  });
  expect(ok.success).toBe(true);

  const bad = buyerCreateSchema.safeParse({
    fullName: 'A B',
    phone: '9876543210',
    city: 'Chandigarh',
    propertyType: 'Plot',
    purpose: 'Buy',
    timeline: '0-3m',
    source: 'Website',
    budgetMin: 300,
    budgetMax: 200
  });
  expect(bad.success).toBe(false);
});
