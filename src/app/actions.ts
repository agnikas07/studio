'use server';

import { trumpifyText, type TrumpifyTextOutput } from '@/ai/flows/trumpify-text';
import { z } from 'zod';

export type FormState = {
  tweet?: string;
  error?: string;
  timestamp?: number;
};

const textSchema = z.string().min(1, { message: 'Please enter some text.' }).max(280, { message: 'Text must be 280 characters or less.' });

export async function handleTrumpify(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const text = formData.get('text');
    const validation = textSchema.safeParse(text);

    if (!validation.success) {
      return { error: validation.error.errors[0].message, timestamp: Date.now() };
    }

    const result: TrumpifyTextOutput = await trumpifyText({ text: validation.data });

    if (result.tweet) {
      return { tweet: result.tweet, timestamp: Date.now() };
    } else {
      return { error: 'Failed to generate tweet. Please try again.', timestamp: Date.now() };
    }
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again later.', timestamp: Date.now() };
  }
}
