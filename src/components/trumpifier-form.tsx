'use client';

import { useActionState, useEffect, useRef } from 'react';
import { handleTrumpify, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { TweetCard } from './tweet-card';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const initialState: FormState = {};

export function TrumpifierForm() {
  const [state, formAction, isPending] = useActionState(handleTrumpify, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
    if (state.tweet) {
      formRef.current?.reset();
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state, toast]);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-12">
      <form ref={formRef} action={formAction} className="space-y-6">
        <div className="grid w-full gap-2">
          <Label htmlFor="text-input" className="text-lg font-semibold text-left">Enter your text</Label>
          <Textarea
            id="text-input"
            name="text"
            placeholder="e.g., 'We need to fix the economy.'"
            rows={5}
            className="text-base"
            required
            disabled={isPending}
          />
          <p className="text-sm text-muted-foreground text-left">
            Enter any text and watch it get the full Trump treatment. Bigly.
          </p>
        </div>
        <Button 
            type="submit" 
            size="lg" 
            className={cn(
                "w-full text-lg font-bold h-14",
                isPending && "animate-shake"
            )} 
            disabled={isPending}
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-6 w-6 animate-spin" />
              Trumpifying...
            </>
          ) : (
            'Make it Great!'
          )}
        </Button>
      </form>
      
      {state.tweet && (
        <div ref={resultRef} key={state.timestamp}>
          <TweetCard tweet={state.tweet} />
        </div>
      )}
    </div>
  );
}
