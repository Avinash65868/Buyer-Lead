
import Papa from 'papaparse';
import { buyerCreateSchema, BuyerCreate } from '../lib/validators';

export type RowError = { row: number; errors: string[] };

export function parseBuyersCsv(csvText: string): { valid: BuyerCreate[]; errors: RowError[] } {
  const parsed = Papa.parse<Record<string,string>>(csvText, { header: true, skipEmptyLines: true });
  const valid: BuyerCreate[] = [];
  const errors: RowError[] = [];

  parsed.data.forEach((row, i) => {
    // normalize empty strings to undefined for optional numeric fields
    const input: any = {
      fullName: row.fullName ?? '',
      email: row.email ?? '',
      phone: row.phone ?? '',
      city: row.city ?? '',
      propertyType: row.propertyType ?? '',
      bhk: row.bhk ?? undefined,
      purpose: row.purpose ?? '',
      budgetMin: row.budgetMin ?? '',
      budgetMax: row.budgetMax ?? '',
      timeline: row.timeline ?? '',
      source: row.source ?? '',
      notes: row.notes ?? '',
    };
    const result = buyerCreateSchema.safeParse(input);
    if (!result.success) {
      errors.push({
        row: i+2,
        errors: result.error.errors.map(e => e.message),
      });
    } else {
      valid.push(result.data);
    }
  });

  return { valid, errors };
}
