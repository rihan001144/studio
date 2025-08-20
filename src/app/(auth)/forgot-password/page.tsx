
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { FirebaseError } from 'firebase/app';


const forgotPasswordSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [isSent, setIsSent] = useState(false);
  
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    try {
      await sendPasswordResetEmail(auth, data.email);
      setIsSent(true);
    } catch (error: any) {
      console.error("Password Reset Error:", error);
      
      let errorMessage = 'Could not send password reset email. Please check your Firebase project settings or API key restrictions.';
      if (error instanceof FirebaseError) {
        // Provide more specific feedback for common errors
        if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-email') {
          // To prevent email enumeration, we don't reveal if the user exists.
          // We show a success message as if the email was sent.
          setIsSent(true); 
          return;
        }
        if (error.code === 'auth/missing-continue-uri') {
            errorMessage = 'Configuration error: The continue URL is missing in the request.';
        }
        if (error.code.includes('api-key')) {
             errorMessage = 'API Key error. Please ensure your domain is authorized in the Google Cloud Console for your Firebase API key.';
        }
      }

      toast({
        variant: 'destructive',
        title: 'Failed to Send Email',
        description: errorMessage,
      });
    }
  };

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Forgot Password</CardTitle>
        <CardDescription>
          {isSent
            ? 'A password reset link has been sent to your email.'
            : "Enter your email and we'll send you a link to reset your password."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!isSent ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="m@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full text-lg h-12" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Sending...' : 'Send Reset Link'}
              </Button>
            </form>
          </Form>
        ) : (
          <div className="text-center">
            <p className="text-muted-foreground mb-4">If you don't see the email, please check your spam folder.</p>
            <p className="text-sm">
                You can now close this page.
            </p>
          </div>
        )}
        <div className="mt-4 text-center text-sm">
          Remember your password?{' '}
          <Link href="/login" className="underline">
            Login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
