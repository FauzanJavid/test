import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2, 'Product name must be at least 2 characters'),
  description: z.string().optional().or(z.literal('')),
  sku: z.string().optional().or(z.literal('')),
  hsnCode: z.string().min(4, 'HSN code must be at least 4 characters').optional().or(z.literal('')),
  category: z.string().optional().or(z.literal('')),
  unit: z.string().default('PCS'),
  purchasePrice: z.coerce.number().min(0, 'Purchase price must be non-negative').optional(),
  sellingPrice: z.coerce.number().min(0, 'Selling price must be non-negative').optional(),
  taxRate: z.coerce.number().min(0, 'Tax rate must be non-negative').max(100, 'Tax rate cannot exceed 100%').default(0),
  stockQuantity: z.coerce.number().min(0, 'Stock quantity must be non-negative').default(0),
  minStockLevel: z.coerce.number().min(0, 'Minimum stock level must be non-negative').default(0),
});

export const productUpdateSchema = productSchema.partial();

export type ProductInput = z.infer<typeof productSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;
