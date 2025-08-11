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
          <AvatarImage src="https://placehold.co/128x128.png" alt="Donald Trump" data-ai-hint="donald trump" />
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
