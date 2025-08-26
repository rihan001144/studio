
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { FirebaseError } from 'firebase/app';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const forgotPasswordSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
});

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const form = useForm<z.infer<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const handlePasswordReset = async (values: z.infer<typeof forgotPasswordSchema>) => {
    setIsSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, values.email);
      toast({
        title: 'Password Reset Email Sent',
        description: `An email has been sent to ${values.email} with instructions to reset your password.`,
      });
      setEmailSent(true);
    } catch (error: any) {
      let description = 'Could not send reset email. Please try again.';
      if (error instanceof FirebaseError) {
        if (error.code === 'auth/user-not-found') {
          description = 'No account found with this email.';
        } else {
            description = `Error: ${error.message}`;
        }
      }
      toast({
        variant: 'destructive',
        title: 'Request Failed',
        description,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Forgot Password</CardTitle>
        <CardDescription>
            {emailSent 
                ? "Check your inbox for the reset link."
                : "Enter your email and we'll send you a link to reset your password."
            }
        </CardDescription>
      </CardHeader>
      <CardContent>
        {emailSent ? (
             <div className="text-center">
                <p className="text-muted-foreground mb-4">Didn't receive the email? Check your spam folder or try again.</p>
                <Button variant="outline" asChild>
                    <Link href="/login">Back to Login</Link>
                </Button>
            </div>
        ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handlePasswordReset)} className="grid gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="m@example.com" {...field} disabled={isSubmitting} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending Link...' : 'Send Reset Link'}
                </Button>
              </form>
            </Form>
        )}
        {!emailSent && (
            <div className="mt-4 text-center text-sm">
             Remembered your password?{' '}
            <Link href="/login" className="underline">
                Login
            </Link>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
