
import { z } from 'zod';

export const cityEnum = ['Chandigarh','Mohali','Zirakpur','Panchkula','Other'] as const;
export const propertyTypeEnum = ['Apartment','Villa','Plot','Office','Retail'] as const;
export const bhkEnum = ['ONE','TWO','THREE','FOUR','STUDIO'] as const;
export const purposeEnum = ['Buy','Rent'] as const;
export const timelineEnum = ['ZERO_0_3M','THREE_3_6M','GREATER_6M','Exploring'] as const;
export const sourceEnum = ['Website','Referral','WalkIn','Call','Other'] as const;
export const statusEnum = ['New','Qualified','Contacted','Visited','Negotiation','Converted','Dropped'] as const;

export const buyerCreateSchema = z.object({
  fullName: z.string().min(2).max(80),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().regex(/^\d{10,15}$/, 'phone must be 10-15 digits'),
  city: z.enum(cityEnum),
  propertyType: z.enum(propertyTypeEnum),
  bhk: z.enum(['ONE','TWO','THREE','FOUR','STUDIO']).optional(),
  purpose: z.enum(purposeEnum),
  budgetMin: z.preprocess(v => v === '' ? undefined : Number(v), z.number().int().nonnegative().optional()),
  budgetMax: z.preprocess(v => v === '' ? undefined : Number(v), z.number().int().nonnegative().optional()),
  timeline: z.enum(timelineEnum),
  source: z.enum(sourceEnum),
  notes: z.string().max(1000).optional(),
}).refine(data => {
  if ((data.propertyType === 'Apartment' || data.propertyType === 'Villa') && !data.bhk) return false;
  return true;
}, { message: 'BHK required for Apartment/Villa', path: ['bhk'] })
.refine(d => {
  if (d.budgetMin !== undefined && d.budgetMax !== undefined) return d.budgetMax >= d.budgetMin;
  return true;
}, { message: 'budgetMax must be >= budgetMin', path: ['budgetMax'] });

export type BuyerCreate = z.infer<typeof buyerCreateSchema>;
