import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export const leadGenFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid 10-digit phone number.' }).max(15, { message: 'Phone number is too long.' }).regex(/^\+?[0-9]{10,14}$/, { message: 'Please enter a valid phone number.' }),
});


export const analyzerSchema = z.object({
  historicalData: z.string().min(20, { message: "Please provide more detailed historical data (e.g., 'Last 5 days: bullish engulfing pattern after a downtrend')." }),
  marketTrend: z.string().min(3, { message: "Please specify the current market trend (e.g., 'bullish', 'bearish', 'sideways')." }),
});
