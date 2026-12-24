import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(255),
  message: z.string().trim().min(1, 'Tell me a little about your project.').max(5000),
  trap: z.string().max(200).default(''),
});
