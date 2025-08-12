'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { MessageCircle, Repeat, Heart, Copy, Check, Star } from 'lucide-react';

type TweetCardProps = {
  tweet: string;
};

export function TweetCard({ tweet }: TweetCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(tweet).then(() => {
      setIsCopied(true);
      toast({
        description: 'Tweet copied to clipboard!',
      });
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to copy tweet.',
      });
    });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl animate-in fade-in zoom-in-95 duration-500 border-primary/20">
      <CardHeader className="flex flex-row items-start gap-4 p-4">
        <Avatar className="w-12 h-12 border-2 border-accent">
          <AvatarImage src="data:image/jpeg;base64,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" alt="Donald Trump" data-ai-hint="donald trump" />
          <AvatarFallback>DT</AvatarFallback>
        </Avatar>
        <div className="flex-1 text-left">
          <div className="flex items-center gap-1">
            <h3 className="font-bold text-lg font-headline">Donald J. Trump</h3>
            <Star className="w-4 h-4 text-accent fill-accent" />
          </div>
          <p className="text-sm text-muted-foreground">@realDonaldTrump</p>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-2 text-left">
        <p className="text-xl whitespace-pre-wrap">{tweet}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 border-t">
        <div className="flex gap-1 sm:gap-4 text-muted-foreground">
          <Button variant="ghost" size="icon" className="hover:text-accent rounded-full">
            <MessageCircle className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:text-accent rounded-full">
            <Repeat className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:text-primary rounded-full">
            <Heart className="w-5 h-5" />
          </Button>
        </div>
        <Button variant="outline" onClick={handleCopy} className="rounded-full">
          {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span className="ml-2 hidden sm:inline">{isCopied ? 'Copied!' : 'Copy Tweet'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
