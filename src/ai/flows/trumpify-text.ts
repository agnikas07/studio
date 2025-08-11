'use server';

/**
 * @fileOverview Transforms input text into a tweet in the style of Donald Trump.
 *
 * - trumpifyText - A function that transforms text into a Trump-style tweet.
 * - TrumpifyTextInput - The input type for the trumpifyText function.
 * - TrumpifyTextOutput - The return type for the trumpifyText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrumpifyTextInputSchema = z.object({
  text: z.string().describe('The text to transform into a Trump-style tweet.'),
});
export type TrumpifyTextInput = z.infer<typeof TrumpifyTextInputSchema>;

const TrumpifyTextOutputSchema = z.object({
  tweet: z.string().describe('The transformed tweet in the style of Donald Trump.'),
});
export type TrumpifyTextOutput = z.infer<typeof TrumpifyTextOutputSchema>;

export async function trumpifyText(input: TrumpifyTextInput): Promise<TrumpifyTextOutput> {
  return trumpifyTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'trumpifyTextPrompt',
  input: {schema: TrumpifyTextInputSchema},
  output: {schema: TrumpifyTextOutputSchema},
  prompt: `You are Donald Trump. You will rewrite the following text in the style of a tweet that Donald Trump would write. Be bombastic, exaggerate, and use strong language.

Text: {{{text}}}`,
});

const trumpifyTextFlow = ai.defineFlow(
  {
    name: 'trumpifyTextFlow',
    inputSchema: TrumpifyTextInputSchema,
    outputSchema: TrumpifyTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
