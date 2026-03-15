import * as zod from 'zod';

export const createSaleSchema = zod.object({
  item_id: zod
    .number({ error: 'Please select an inventory item' })
    .min(1, 'Please select an inventory item'),
  quantity_sold: zod
    .number({ error: 'Quantity is required' })
    .int('Quantity must be a whole number')
    .min(1, 'Quantity must be at least 1'),
  unit_price: zod
    .number({ error: 'Unit price is required' })
    .min(0, 'Price cannot be negative'),
  notes: zod
    .string()
    .nullable()
    .optional(),
});

export type CreateSaleFormValues = zod.infer<typeof createSaleSchema>;

export const CREATE_SALE_DEFAULT_VALUES: CreateSaleFormValues = {
  item_id: 0,
  quantity_sold: 1,
  unit_price: 0,
  notes: '',
};
