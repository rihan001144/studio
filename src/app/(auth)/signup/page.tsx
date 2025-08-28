
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { signInWithPhoneNumber, RecaptchaVerifier, updateProfile, type ConfirmationResult } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useState, useEffect, useRef } from 'react';
import { FirebaseError } from 'firebase/app';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';

const userDetailsSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required' }),
  lastName: z.string().min(1, { message: 'Last name is required' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number including country code.' }),
});

const otpSchema = z.object({
  otp: z.string().length(6, { message: 'OTP must be 6 digits.' }),
});

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const recaptchaVerifier = useRef<RecaptchaVerifier | null>(null);
  const [userData, setUserData] = useState<z.infer<typeof userDetailsSchema> | null>(null);


  const userForm = useForm<z.infer<typeof userDetailsSchema>>({
    resolver: zodResolver(userDetailsSchema),
    defaultValues: { firstName: '', lastName: '', phone: '' },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  useEffect(() => {
    if (auth && !recaptchaVerifier.current) {
        recaptchaVerifier.current = new RecaptchaVerifier(auth, 'recaptcha-container', {
            'size': 'invisible',
            'callback': () => {
                // reCAPTCHA solved
            }
        });
    }
  }, [auth]);

  const handleSendOtp = async (values: z.infer<typeof userDetailsSchema>) => {
    setIsSubmitting(true);
    setUserData(values);
    try {
        if (!recaptchaVerifier.current) {
            throw new Error("reCAPTCHA verifier not initialized.");
        }
        const result = await signInWithPhoneNumber(auth, `+${values.phone}`, recaptchaVerifier.current);
        setConfirmationResult(result);
        toast({
            title: 'OTP Sent!',
            description: `An OTP has been sent to +${values.phone}.`,
        });
    } catch (error: any) {
        let description = 'Could not send OTP. Please try again.';
        if (error instanceof FirebaseError) {
            description = `Error: ${error.message}`;
        }
        toast({
            variant: 'destructive',
            title: 'Request Failed',
            description,
        });
        setUserData(null);
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (values: z.infer<typeof otpSchema>) => {
    if (!confirmationResult || !userData) return;
    setIsSubmitting(true);
    try {
        const userCredential = await confirmationResult.confirm(values.otp);
        await updateProfile(userCredential.user, {
            displayName: `${userData.firstName} ${userData.lastName}`,
        });
        
        toast({
            title: 'Account Created!',
            description: 'Welcome to Swap Connect.',
        });
        router.push('/');
    } catch (error: any) {
        let description = 'Could not verify OTP. Please check the code and try again.';
        if (error instanceof FirebaseError) {
             description = `Error: ${error.message}`;
        }
        toast({
            variant: 'destructive',
            title: 'Sign Up Failed',
            description,
        });
    } finally {
        setIsSubmitting(false);
    }
  };


  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl font-headline">Sign Up</CardTitle>
        <CardDescription>
          {confirmationResult 
            ? 'Enter the OTP we sent to your phone.'
            : 'Enter your information to create an account.'
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!confirmationResult ? (
          <Form {...userForm}>
            <form onSubmit={userForm.handleSubmit(handleSendOtp)} className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={userForm.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First name</FormLabel>
                      <FormControl>
                        <Input placeholder="Max" {...field} disabled={isSubmitting} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={userForm.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last name</FormLabel>
                      <FormControl>
                        <Input placeholder="Robinson" {...field} disabled={isSubmitting} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={userForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="911234567890" {...field} disabled={isSubmitting} />
                    </FormControl>
                     <FormDescription className="text-xs">
                        Include country code without a '+'.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="animate-spin" /> : 'Send OTP'}
              </Button>
            </form>
          </Form>
        ) : (
           <Form {...otpForm}>
              <form onSubmit={otpForm.handleSubmit(handleVerifyOtp)} className="grid gap-4">
                <FormField
                  control={otpForm.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>One-Time Password</FormLabel>
                      <FormControl>
                        <Input placeholder="123456" {...field} disabled={isSubmitting} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 className="animate-spin" /> : 'Verify & Create Account'}
                </Button>
                <Button variant="link" size="sm" onClick={() => setConfirmationResult(null)} disabled={isSubmitting}>
                    Use a different number
                 </Button>
              </form>
            </Form>
        )}
        <div id="recaptcha-container" className="mt-4"></div>
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline">
            Login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
