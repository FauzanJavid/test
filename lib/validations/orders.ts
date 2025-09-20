import { z } from 'zod';

export const orderItemSchema = z.object({
  productId: z.number().min(1, 'Product is required'),
  quantity: z.coerce.number().min(0.01, 'Quantity must be greater than 0'),
  unitPrice: z.coerce.number().min(0, 'Unit price must be non-negative'),
  taxRate: z.coerce.number().min(0).max(100).default(0),
});

export const orderSchema = z.object({
  type: z.enum(['PURCHASE', 'SALES']),
  contactId: z.number().min(1, 'Contact is required'),
  orderDate: z.date(),
  deliveryDate: z.date().optional(),
  notes: z.string().optional().or(z.literal('')),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
});

export const orderUpdateSchema = orderSchema.partial();

export type OrderInput = z.infer<typeof orderSchema>;
export type OrderUpdateInput = z.infer<typeof orderUpdateSchema>;
export type OrderItemInput = z.infer<typeof orderItemSchema>;
