'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { buyerCreateSchema, BuyerCreate, cityEnum, propertyTypeEnum, bhkEnum, purposeEnum, timelineEnum, sourceEnum } from '../lib/validators';
import { useRouter } from 'next/navigation';

type Props = {
  defaultValues?: Partial<BuyerCreate>;
  onSubmit: (v: BuyerCreate) => Promise<void>;
};

export default function BuyerForm({ defaultValues, onSubmit }: Props) {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<BuyerCreate>({
    resolver: zodResolver(buyerCreateSchema),
    defaultValues: defaultValues as any,
  });

  const propertyType = watch('propertyType');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <table>
        <tbody>
          <tr>
            <td><label>Full name</label></td>
            <td>
              <input {...register('fullName')} />
              {errors.fullName && <div>{errors.fullName.message}</div>}
            </td>
          </tr>

          <tr>
            <td><label>Email</label></td>
            <td>
              <input {...register('email')} />
              {errors.email && <div>{errors.email.message}</div>}
            </td>
          </tr>

          <tr>
            <td><label>Phone</label></td>
            <td>
              <input type="tel" {...register('phone')} />
              {errors.phone && <div>{errors.phone.message}</div>}
            </td>
          </tr>

          <tr>
            <td><label>City</label></td>
            <td>
              <select {...register('city')}>
                {cityEnum.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </td>
          </tr>

          <tr>
            <td><label>Property Type</label></td>
            <td>
              <select {...register('propertyType')}>
                {propertyTypeEnum.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </td>
          </tr>

          {propertyType === 'Apartment' || propertyType === 'Villa' ? (
            <tr>
              <td><label>BHK</label></td>
              <td>
                <select {...register('bhk')}>
                  <option value="">Select</option>
                  {bhkEnum.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
                {errors.bhk && <div>{errors.bhk.message}</div>}
              </td>
            </tr>
          ) : null}

          <tr>
            <td><label>Purpose</label></td>
            <td>
              <select {...register('purpose')}>
                {purposeEnum.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </td>
          </tr>

          <tr>
            <td><label>Budget Min</label></td>
            <td>
              <input type="number" {...register('budgetMin', { valueAsNumber: true })} />
            </td>
          </tr>

          <tr>
            <td><label>Budget Max</label></td>
            <td>
              <input type="number" {...register('budgetMax', { valueAsNumber: true })} />
              {errors.budgetMax && <div>{errors.budgetMax.message}</div>}
            </td>
          </tr>

          <tr>
            <td><label>Timeline</label></td>
            <td>
              <select {...register('timeline')}>
                {timelineEnum.map(t =>
                  <option key={t} value={t}>
                    {t.replace('ZERO_0_3M','0-3m')
                      .replace('THREE_3_6M','3-6m')
                      .replace('GREATER_6M','>6m')}
                  </option>
                )}
              </select>
            </td>
          </tr>

          <tr>
            <td><label>Source</label></td>
            <td>
              <select {...register('source')}>
                {sourceEnum.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </td>
          </tr>

          <tr>
            <td><label>Notes</label></td>
            <td><textarea {...register('notes')} /></td>
          </tr>

          <tr>
            <td colSpan={2}>
              <button disabled={isSubmitting} type="submit">Save</button>
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  );
}
