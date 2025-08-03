'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { submitLeadGenForm, type LeadGenFormState } from '@/app/contact/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, AlertCircle, Loader2, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        'Get My Analysis'
      )}
    </Button>
  );
}

type LeadGenDialogProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onFormSubmit: () => void;
}

export function LeadGenDialog({ isOpen, onOpenChange, onFormSubmit }: LeadGenDialogProps) {
  const initialState: LeadGenFormState = { message: '', isSuccess: false, isError: false, errors: undefined };
  const [state, formAction] = useActionState(submitLeadGenForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.isSuccess) {
      formRef.current?.reset();
      const timer = setTimeout(() => {
        onFormSubmit();
        onOpenChange(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [state.isSuccess, onFormSubmit, onOpenChange]);
  
  // Allow closing with Escape key or by clicking outside
  const handleDialogClose = (open: boolean) => {
    if (!open) {
        onOpenChange(false);
        onFormSubmit(); // Show results even if form is dismissed
    } else {
        onOpenChange(true);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogClose}>
      <DialogContent className="sm:max-w-md shadow-2xl">
        <DialogHeader>
          <div className="flex justify-center items-center mb-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <Mail className="h-8 w-8 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold text-primary">Unlock Your Free Analysis</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground pt-2">
            Just one more step! Provide your details below to view the complete AI-powered analysis and receive future insights.
          </DialogDescription>
        </DialogHeader>
        
        <form ref={formRef} action={formAction} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="lead-name">Full name</Label>
            <Input id="lead-name" name="name" autoComplete="name" />
            {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lead-email">Email</Label>
            <Input id="lead-email" name="email" type="email" autoComplete="email" />
            {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lead-phone">Phone number</Label>
            <Input id="lead-phone" name="phone" type="tel" autoComplete="tel" />
            {state.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone[0]}</p>}
          </div>
          <SubmitButton />

          {state.message && !state.isSuccess && (
            <Alert variant={state.isError ? 'destructive' : 'default'}>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{'Error'}</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
        </form>

        {state.isSuccess && (
            <Alert variant='default' className='border-green-500 text-green-700 dark:border-green-700 dark:text-green-400'>
                <CheckCircle className="h-4 w-4 text-green-500" />
                <AlertTitle>{'Success!'}</AlertTitle>
                <AlertDescription>{state.message} Preparing your results...</AlertDescription>
            </Alert>
        )}

        <DialogFooter className="text-xs text-muted-foreground text-center justify-center mt-4">
            <p>We respect your privacy. By submitting, you agree to receive relevant communications from Stock Bazaar.</p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
