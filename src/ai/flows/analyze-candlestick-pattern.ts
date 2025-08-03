'use server';
/**
 * @fileOverview AI-powered analysis of candlestick patterns for trading insights.
 *
 * - analyzeCandlestickPattern - Analyzes candlestick patterns and provides trading strategies.
 * - AnalyzeCandlestickPatternInput - The input type for the analyzeCandlestickPattern function.
 * - AnalyzeCandlestickPatternOutput - The return type for the analyzeCandlestickPattern function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCandlestickPatternInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical candlestick patterns data, such as OHLC (Open, High, Low, Close) values, represented as a string.'
    ),
  marketTrend: z.string().describe('The current trend of the market.'),
});
export type AnalyzeCandlestickPatternInput = z.infer<typeof AnalyzeCandlestickPatternInputSchema>;

const AnalyzeCandlestickPatternOutputSchema = z.object({
  analysis: z.string().describe('The analysis of the candlestick patterns.'),
  potentialTradingStrategies: z
    .string()
    .describe('Potential trading strategies based on the analysis.'),
  marketTrends: z.string().describe('Predicted market trends based on the candlestick patterns.'),
});
export type AnalyzeCandlestickPatternOutput = z.infer<typeof AnalyzeCandlestickPatternOutputSchema>;

export async function analyzeCandlestickPattern(
  input: AnalyzeCandlestickPatternInput
): Promise<AnalyzeCandlestickPatternOutput> {
  return analyzeCandlestickPatternFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCandlestickPatternPrompt',
  input: {schema: AnalyzeCandlestickPatternInputSchema},
  output: {schema: AnalyzeCandlestickPatternOutputSchema},
  prompt: `You are an expert financial analyst specializing in candlestick pattern analysis.

You will use the provided historical candlestick patterns and current market trend to provide insights, potential trading strategies, and predict market trends.

Historical Data: {{{historicalData}}}
Current Market Trend: {{{marketTrend}}}

Analyze the candlestick patterns and provide potential trading strategies and market trend predictions.`,
});

const analyzeCandlestickPatternFlow = ai.defineFlow(
  {
    name: 'analyzeCandlestickPatternFlow',
    inputSchema: AnalyzeCandlestickPatternInputSchema,
    outputSchema: AnalyzeCandlestickPatternOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
