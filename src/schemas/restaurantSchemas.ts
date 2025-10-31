import { z } from 'zod';

export const basicInfoSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  cuisine: z.string().min(1, 'Cuisine is required'),
  contactEmail: z.string().email('Valid email is required'),
  pictureUrl: z.string().url('Valid URL is required').optional().or(z.literal('')),
  defaultPreparationTimeMinutes: z.number().min(1, 'Must be at least 1 minute').max(180, 'Cannot exceed 180 minutes'),
});

export const addressSchema = z.object({
  street: z.string().min(1, 'Street is required'),
  number: z.string().min(1, 'House number is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
});

export type BasicInfoFormData = z.infer<typeof basicInfoSchema>;
export type AddressFormData = z.infer<typeof addressSchema>;