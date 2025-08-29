
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Hourglass } from 'lucide-react';

export default function ForgotPasswordPage() {
  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Coming Soon!</CardTitle>
        <CardDescription>
          This feature is currently under construction. Please save your password securely.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <Hourglass className="h-12 w-12 text-primary" />
        <Button asChild>
          <Link href="/login">
            Back to Login
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
