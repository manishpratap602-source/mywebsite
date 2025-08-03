'use server';

import { analyzeCandlestickPattern } from '@/ai/flows/analyze-candlestick-pattern';
import { analyzerSchema } from '@/lib/schemas';

export type AnalyzerState = {
  data?: {
    analysis: string;
    potentialTradingStrategies: string;
    marketTrends: string;
  };
  error?: string;
  fieldErrors?: {
    historicalData?: string[];
    marketTrend?: string[];
  };
};

export async function getAnalysis(
  prevState: AnalyzerState,
  formData: FormData
): Promise<AnalyzerState> {
  const validatedFields = analyzerSchema.safeParse({
    historicalData: formData.get('historicalData'),
    marketTrend: formData.get('marketTrend'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid input. Please check the fields.',
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await analyzeCandlestickPattern(validatedFields.data);
    return { data: result };
  } catch (error) {
    console.error('AI analysis failed:', error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
