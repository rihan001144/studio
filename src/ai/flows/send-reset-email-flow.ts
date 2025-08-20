'use server';
/**
 * @fileOverview A flow for sending password reset emails.
 *
 * - sendPasswordResetEmailFlow - A function that sends a password reset email using Firebase Admin.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK if not already initialized
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });
}

const SendPasswordResetEmailOutputSchema = z.object({
  success: z.boolean(),
  error: z.string().optional(),
});

export async function sendPasswordResetEmailFlow(email: string): Promise<z.infer<typeof SendPasswordResetEmailOutputSchema>> {
    return sendPasswordResetEmail(email);
}

const sendPasswordResetEmail = ai.defineFlow(
  {
    name: 'sendPasswordResetEmailFlow',
    inputSchema: z.string().email(),
    outputSchema: SendPasswordResetEmailOutputSchema,
  },
  async (email) => {
    try {
      await admin.auth().generatePasswordResetLink(email);
      return { success: true };
    } catch (error: any) {
      console.error('Error sending password reset email:', error);
      let errorMessage = 'An unexpected error occurred.';
      if (error.code === 'auth/user-not-found') {
        // To prevent email enumeration, we don't reveal if the user exists.
        // The client-side will show a success message regardless.
        // This is a security best practice.
        return { success: true };
      }
      return { success: false, error: errorMessage };
    }
  }
);
