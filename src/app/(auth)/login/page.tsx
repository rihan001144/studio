
'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { signInWithPopup, GoogleAuthProvider, FacebookAuthProvider } from 'firebase/auth';
import { auth, googleProvider, facebookProvider } from '@/lib/firebase';
import { FirebaseError } from 'firebase/app';
import React from 'react';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSocialSignIn = async (provider: GoogleAuthProvider | FacebookAuthProvider, providerName: string) => {
    setIsSubmitting(true);
    try {
      await signInWithPopup(auth, provider);
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      });
      router.push('/');
    } catch (error: any) {
       let description = `Could not sign in with ${providerName}. Please try again.`;
      if (error instanceof FirebaseError) {
        if (error.code === 'auth/popup-closed-by-user') {
            description = 'Sign-in process was cancelled.';
        } else if (error.code === 'auth/account-exists-with-different-credential') {
            description = 'An account already exists with the same email address but different sign-in credentials.';
        } else if (error.code === 'auth/operation-not-allowed') {
            description = 'Sign-in method is not enabled in Firebase. Please contact support.';
        }
      }
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description,
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Login</CardTitle>
        <CardDescription>Choose your preferred login method to continue</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
         <Button variant="outline" className="w-full text-base h-11" onClick={() => handleSocialSignIn(googleProvider, 'Google')} disabled={isSubmitting}>
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 62.3l-66.5 64.6C305.5 102.7 274.9 88 248 88c-73.2 0-133.1 59.9-133.1 133.1s59.9 133.1 133.1 133.1c76.1 0 124.3-54.4 128.6-109.8H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
          Continue with Google
        </Button>
        <Button variant="outline" className="w-full text-base h-11 bg-[#1877F2] text-white hover:bg-[#166fe5] hover:text-white" onClick={() => handleSocialSignIn(facebookProvider, 'Facebook')} disabled={isSubmitting}>
           <svg className="mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"></path></svg>
           Continue with Facebook
        </Button>
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="underline">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
