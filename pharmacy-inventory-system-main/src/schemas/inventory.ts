import * as zod from 'zod';
import type { PaginatedFormConfig } from '@/types';

export const inventoryFormSchema = zod.object({
  generic_name: zod.string().min(1, 'Generic name is required'),
  brand_name: zod.string().min(1, 'Brand name is required'),
  registration_number: zod.string().min(1, 'Registration number is required'),
  classification: zod.string().min(1, 'Classification is required'),
  price: zod
    .number({ error: 'Price is required' })
    .min(0, 'Price cannot be negative'),
  quantity: zod
    .number({ error: 'Quantity is required' })
    .int('Quantity must be a whole number')
    .min(0, 'Quantity cannot be negative'),
  pharmacologic_category: zod.string().min(1, 'Pharmacologic category is required'),
  dosage_form: zod.string().min(1, 'Dosage form is required'),
  dosage_strength: zod.string().min(1, 'Dosage strength is required'),
  packaging: zod.string().min(1, 'Packaging details are required'),
  manufacturer: zod.string().min(1, 'Manufacturer is required'),
  country_origin: zod.string().min(1, 'Country of origin is required'),
  batch_number: zod.string().min(1, 'Batch number is required'),
  received_date: zod.string().min(1, 'Delivered date is required'),
  expiry_date: zod.string().min(1, 'Expiry date is required'),
  importer: zod.string().min(1, 'Importer is required'),
  trader: zod.string().min(1, 'Trader is required'),
  distributor: zod.string().min(1, 'Distributor is required'),
});

export type InventoryFormValues = zod.infer<typeof inventoryFormSchema>;

export const INVENTORY_FORM_DEFAULT_VALUES: InventoryFormValues = {
  generic_name: '',
  brand_name: '',
  registration_number: '',
  classification: '',
  price: 0,
  quantity: 0,
  pharmacologic_category: '',
  dosage_form: '',
  dosage_strength: '',
  packaging: '',
  manufacturer: '',
  country_origin: '',
  batch_number: '',
  received_date: '',
  expiry_date: '',
  importer: '',
  trader: '',
  distributor: '',
};

export const INVENTORY_CLASSIFICATION_OPTIONS = [
  { label: 'Household remedy', value: 'Household Remedy' },
  { label: 'Supplements/Herbal', value: 'Supplements/Herbal' },
  { label: 'Over-The-Counter(OTC)', value: 'Over-The-Counter(OTC)' },
  { label: 'Prescription (Rx)', value: 'Prescription (Rx)' },
];

export const INVENTORY_COUNTRY_OPTIONS = [
  { label: 'Argentina', value: 'Argentina' },
  { label: 'Australia', value: 'Australia' },
  { label: 'Austria', value: 'Austria' },
  { label: 'Bangladesh', value: 'Bangladesh' },
  { label: 'Belgium', value: 'Belgium' },
  { label: 'Bosnia', value: 'Bosnia' },
  { label: 'Brazil', value: 'Brazil' },
  { label: 'Canada', value: 'Canada' },
  { label: 'China', value: 'China' },
  { label: 'Colombia', value: 'Colombia' },
  { label: 'Cuba', value: 'Cuba' },
  { label: 'Cyprus', value: 'Cyprus' },
  { label: 'Czech Republic', value: 'Czech Republic' },
  { label: 'Denmark', value: 'Denmark' },
  { label: 'England', value: 'England' },
  { label: 'Finland', value: 'Finland' },
  { label: 'France', value: 'France' },
  { label: 'Germany', value: 'Germany' },
  { label: 'Greece', value: 'Greece' },
  { label: 'Hong Kong', value: 'Hong Kong' },
  { label: 'Hungary', value: 'Hungary' },
  { label: 'India', value: 'India' },
  { label: 'Indonesia', value: 'Indonesia' },
  { label: 'Iran', value: 'Iran' },
  { label: 'Ireland', value: 'Ireland' },
  { label: 'Israel', value: 'Israel' },
  { label: 'Italy', value: 'Italy' },
  { label: 'Japan', value: 'Japan' },
  { label: 'Jordan', value: 'Jordan' },
  { label: 'Latvia', value: 'Latvia' },
  { label: 'Lithuania', value: 'Lithuania' },
  { label: 'Macedonia', value: 'Macedonia' },
  { label: 'Malaysia', value: 'Malaysia' },
  { label: 'Mexico', value: 'Mexico' },
  { label: 'Myanmar', value: 'Myanmar' },
  { label: 'Nepal', value: 'Nepal' },
  { label: 'Netherlands', value: 'Netherlands' },
  { label: 'Norway', value: 'Norway' },
  { label: 'Oman', value: 'Oman' },
  { label: 'Pakistan', value: 'Pakistan' },
  { label: 'Peru', value: 'Peru' },
  { label: 'Philippines', value: 'Philippines' },
  { label: 'Poland', value: 'Poland' },
  { label: 'Portugal', value: 'Portugal' },
  { label: 'Puerto Rico', value: 'Puerto Rico' },
  { label: 'Romania', value: 'Romania' },
  { label: 'Russia', value: 'Russia' },
  { label: 'Serbia', value: 'Serbia' },
  { label: 'Singapore', value: 'Singapore' },
  { label: 'Slovakia', value: 'Slovakia' },
  { label: 'Slovenia', value: 'Slovenia' },
  { label: 'South Africa', value: 'South Africa' },
  { label: 'South Korea', value: 'South Korea' },
  { label: 'Spain', value: 'Spain' },
  { label: 'Sweden', value: 'Sweden' },
  { label: 'Switzerland', value: 'Switzerland' },
  { label: 'Taiwan', value: 'Taiwan' },
  { label: 'Thailand', value: 'Thailand' },
  { label: 'Turkey', value: 'Turkey' },
  { label: 'United Arab Emirates', value: 'United Arab Emirates' },
  { label: 'United Kingdom', value: 'United Kingdom' },
  { label: 'United States of America', value: 'United States of America' },
  { label: 'Vietnam', value: 'Vietnam' },
];

export const inventoryFormPages: PaginatedFormConfig[] = [
  {
    title: 'Item details',
    fields: [
      {
        name: 'generic_name',
        label: 'Generic name',
        type: 'text',
        placeholder: 'Enter generic name',
        colSpan: 3,
        required: true,
      },
      {
        name: 'brand_name',
        label: 'Brand name',
        type: 'text',
        placeholder: 'Enter brand name',
        colSpan: 3,
        required: true,
      },
      {
        name: 'registration_number',
        label: 'Registration number',
        type: 'text',
        placeholder: 'Enter registration number',
        colSpan: 3,
        required: true,
      },
      {
        name: 'classification',
        label: 'Classification',
        type: 'select',
        placeholder: 'Select classification',
        options: INVENTORY_CLASSIFICATION_OPTIONS,
        colSpan: 3,
        required: true,
      },
      {
        name: 'price',
        label: 'Price',
        type: 'currency',
        placeholder: 'Enter price',
        colSpan: 3,
        required: true,
      },
      {
        name: 'quantity',
        label: 'Item quantity',
        type: 'stepper',
        placeholder: 'Enter item quantity',
        colSpan: 3,
        required: true,
      },
    ],
  },
  {
    title: 'Medication details',
    fields: [
      {
        name: 'pharmacologic_category',
        label: 'Pharmacologic category',
        type: 'text',
        placeholder: 'Enter pharmacologic category',
        required: true,
      },
      {
        name: 'dosage_form',
        label: 'Dosage form',
        type: 'text',
        placeholder: 'Enter dosage form',
        required: true,
      },
      {
        name: 'dosage_strength',
        label: 'Dosage strength',
        type: 'text',
        placeholder: 'Enter dosage strength',
        required: true,
      },
      {
        name: 'packaging',
        label: 'Packaging details',
        type: 'textarea',
        placeholder: 'Enter packaging details',
        colSpan: 6,
        required: true,
      },
    ],
  },
  {
    title: 'Delivery details',
    fields: [
      {
        name: 'manufacturer',
        label: 'Manufacturer',
        type: 'text',
        placeholder: 'Enter manufacturer',
        required: true,
      },
      {
        name: 'country_origin',
        label: 'Country of origin',
        type: 'select',
        placeholder: 'Select country of origin',
        options: INVENTORY_COUNTRY_OPTIONS,
        required: true,
      },
      {
        name: 'batch_number',
        label: 'Batch number',
        type: 'text',
        placeholder: 'Enter batch number',
        required: true,
      },
      {
        name: 'received_date',
        label: 'Delivered date',
        type: 'date',
        placeholder: 'Select date',
        colSpan: 3,
        required: true,
      },
      {
        name: 'expiry_date',
        label: 'Expire date',
        type: 'date',
        placeholder: 'Select date',
        colSpan: 3,
        required: true,
      },
      {
        name: 'importer',
        label: 'Importer',
        type: 'text',
        placeholder: 'Enter importer',
        required: true,
      },
      {
        name: 'trader',
        label: 'Trader',
        type: 'text',
        placeholder: 'Enter trader',
        required: true,
      },
      {
        name: 'distributor',
        label: 'Distributor',
        type: 'text',
        placeholder: 'Enter distributor',
        required: true,
      },
    ],
  },
];

export const inventoryRequestFormSchema = inventoryFormSchema.extend({
  detail: zod
    .string()
    .min(1, 'Reason is required')
    .max(500, 'Reason must be 500 characters or less'),
});

export type InventoryRequestFormValues = zod.infer<typeof inventoryRequestFormSchema>;

export const INVENTORY_REQUEST_FORM_DEFAULT_VALUES: InventoryRequestFormValues = {
  ...INVENTORY_FORM_DEFAULT_VALUES,
  detail: '',
};

const requestReasonPage: PaginatedFormConfig = {
  title: 'Request details',
  fields: [
    {
      name: 'detail',
      label: 'Reason',
      type: 'textarea',
      placeholder: 'Describe the reason for this request',
      colSpan: 6,
      required: true,
    },
  ],
};

export const inventoryRequestFormPages: PaginatedFormConfig[] = [
  ...inventoryFormPages,
  requestReasonPage,
];

export function toInventoryRequestPayload(
  data: InventoryRequestFormValues,
  type: 'create' | 'update',
  itemId?: number,
) {
  const { detail, ...formValues } = data;

  const item_data: Record<string, unknown> = {
    registration_number: formValues.registration_number,
    generic_name: formValues.generic_name,
    brand_name: formValues.brand_name,
    dosage_strength: formValues.dosage_strength,
    dosage_form: formValues.dosage_form,
    classification: formValues.classification,
    pharmacologic_category: formValues.pharmacologic_category,
    packaging: formValues.packaging,
    manufacturer: formValues.manufacturer,
    country_origin: formValues.country_origin,
    trader: formValues.trader,
    importer: formValues.importer,
    distributor: formValues.distributor,
    quantity: formValues.quantity,
    batch_number: formValues.batch_number,
    expiry_date: formValues.expiry_date,
    received_date: formValues.received_date,
    price: String(formValues.price.toFixed(2)),
  };

  return {
    type,
    detail,
    item_data,
    ...(type === 'update' && itemId != null ? { item_id: itemId } : {}),
  };
}
