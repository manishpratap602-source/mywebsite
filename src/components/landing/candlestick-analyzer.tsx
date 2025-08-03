'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { getAnalysis } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { LeadGenDialog } from './lead-gen-dialog';
import type { AnalyzerState } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Bot className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" /> Get AI Analysis
        </>
      )}
    </Button>
  );
}

export default function CandlestickAnalyzer() {
  const initialState: AnalyzerState = { data: undefined, error: undefined, fieldErrors: undefined };
  const [state, formAction] = useActionState(getAnalysis, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const [isLeadGenOpen, setIsLeadGenOpen] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalyzerState['data']>(undefined);

  useEffect(() => {
    if (state?.data) {
        setAnalysisData(state.data);
        setIsLeadGenOpen(true);
        formRef.current?.reset();
    }
  }, [state]);

  const handleLeadGenClose = () => {
    setIsLeadGenOpen(false);
  }

  return (
    <section id="analyzer" className="w-full bg-secondary section-padding">
        <LeadGenDialog isOpen={isLeadGenOpen} onOpenChange={setIsLeadGenOpen} onFormSubmit={handleLeadGenClose}/>
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            AI-Powered Candlestick Analysis
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Describe a candlestick pattern and market conditions to receive instant, AI-driven analysis and potential trading strategies.
          </p>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Analyzer Input</CardTitle>
                <CardDescription>Provide the data for analysis.</CardDescription>
              </CardHeader>
              <CardContent>
                <form ref={formRef} action={formAction} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="historicalData">Candlestick Pattern / Historical Data</Label>
                    <Textarea
                      id="historicalData"
                      name="historicalData"
                      placeholder="e.g., 'Bullish engulfing pattern appeared on the daily chart after a week-long downtrend.'"
                      rows={4}
                      className={state?.fieldErrors?.historicalData ? 'border-destructive' : ''}
                    />
                    {state?.fieldErrors?.historicalData && <p className="text-sm text-destructive">{state.fieldErrors.historicalData[0]}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="marketTrend">Current Market Trend</Label>
                    <Input
                      id="marketTrend"
                      name="marketTrend"
                      placeholder="e.g., 'Overall bullish sentiment'"
                      className={state?.fieldErrors?.marketTrend ? 'border-destructive' : ''}
                    />
                    {state?.fieldErrors?.marketTrend && <p className="text-sm text-destructive">{state.fieldErrors.marketTrend[0]}</p>}
                  </div>
                  <SubmitButton />
                  {state?.error && !state.fieldErrors && (
                     <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{state.error}</AlertDescription>
                    </Alert>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-3">
            <Card className="min-h-full shadow-lg">
              <CardHeader>
                <CardTitle>AI Insights</CardTitle>
                <CardDescription>Results from our AI analysis will appear here.</CardDescription>
              </CardHeader>
              <CardContent>
                {analysisData && !isLeadGenOpen ? (
                    <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="font-semibold"><Lightbulb className="mr-2 h-5 w-5 text-primary"/>Pattern Analysis</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">{analysisData.analysis}</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger className="font-semibold"><TrendingUp className="mr-2 h-5 w-5 text-primary"/>Potential Trading Strategies</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">{analysisData.potentialTradingStrategies}</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger className="font-semibold"><Bot className="mr-2 h-5 w-5 text-primary"/>Predicted Market Trends</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">{analysisData.marketTrends}</AccordionContent>
                        </AccordionItem>
                    </Accordion>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center bg-muted/50 rounded-lg p-8">
                        <Bot className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-muted-foreground">Your analysis results are waiting.</p>
                        <p className="text-sm text-muted-foreground/70">Fill out the form to get started.</p>
                    </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
