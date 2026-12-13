import React from 'react';
import { Account, Address, AccountDetails } from '../utils/accountApi';
import { Field, inputClass } from './ProductEditor';

export type DetailsFormValues = Omit<AccountDetails, 'address'> & Address;

export const detailsFormValues = ({ name, phone, address }: Account): DetailsFormValues => ({ name, phone, ...address });

export const toDetails = ({ name, phone, ...address }: DetailsFormValues): AccountDetails => ({ name, phone, address });

interface AddressFieldsProps {
  values: DetailsFormValues;
  onChange: (values: DetailsFormValues) => void;
  /** A delivery needs the full address and a phone number; a profile doesn't. */
  forDelivery?: boolean;
}

/** Name, phone number and delivery address. */
export const AddressFields: React.FC<AddressFieldsProps> = ({ values, onChange, forDelivery = false }) => {
  const input = (field: keyof DetailsFormValues, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input
      value={values[field]}
      onChange={(e) => onChange({ ...values, [field]: e.target.value })}
      required={forDelivery}
      className={inputClass}
      {...props}
    />
  );

  return (
    <>
      <Field label="Name">{input('name', { required: true, maxLength: 80, autoComplete: 'name' })}</Field>
      <Field label="Phone number" hint={forDelivery ? 'for delivery updates' : 'optional'}>
        {input('phone', { type: 'tel', maxLength: 20, autoComplete: 'tel' })}
      </Field>
      <h2 className="text-xl font-semibold pt-3">Delivery address</h2>
      <Field label="House number and street">{input('line1', { maxLength: 120, autoComplete: 'address-line1' })}</Field>
      <Field label="Apartment or landmark" hint="optional">
        {input('line2', { required: false, maxLength: 120, autoComplete: 'address-line2' })}
      </Field>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Field label="City">{input('city', { maxLength: 60, autoComplete: 'address-level2' })}</Field>
        <Field label="State">{input('state', { maxLength: 60, autoComplete: 'address-level1' })}</Field>
        <Field label="Pincode">
          {input('pincode', { maxLength: 6, inputMode: 'numeric', autoComplete: 'postal-code' })}
        </Field>
      </div>
    </>
  );
};
