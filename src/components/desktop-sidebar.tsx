
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Compass, MessageSquare, Bell, User, Repeat, PlusCircle, LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/user-avatar';
import { users } from '@/lib/mock-data';
import { CreateSwapDialog } from './create-swap-dialog';
import { useAuth } from './auth-provider';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export function DesktopSidebar() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const currentUser = users[0]; // For username link, will be replaced later

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/explore', icon: Compass, label: 'Explore' },
    { href: '/swaps', icon: Repeat, label: 'Swaps' },
    { href: '/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/notifications', icon: Bell, label: 'Notifications' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

   const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/login');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'Could not log you out. Please try again.',
      });
    }
  };

  const UserProfileLink = () => {
    if (loading || !user) {
      return (
        <div className="flex items-center gap-3 p-2">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className='space-y-2'>
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      );
    }
    // Using mock username for now as Firebase Auth object doesn't have it by default.
    // In a real app, you'd fetch this from your database.
    return (
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary">
        <Link href={`/profile`} className="flex-1 flex items-center gap-3">
            <UserAvatar user={{ name: user.displayName || 'User' }} />
            <div>
            <p className="font-semibold">{user.displayName || 'User'}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
        </Link>
         <Button variant="ghost" size="icon" onClick={handleLogout} className="h-8 w-8 text-primary hover:text-primary">
            <LogOut className="h-4 w-4" />
            <span className="sr-only">Logout</span>
          </Button>
      </div>
    );
  };

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:border-r lg:border-gray-200 lg:bg-background lg:p-4 lg:dark:border-gray-800">
      <div className="flex-1 flex flex-col gap-y-4">
        <Link href="/" className="flex items-center gap-2 px-2">
           <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8 text-primary"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          </svg>
          <h1 className="text-2xl font-headline font-bold text-foreground">Swap Connect</h1>
        </Link>
        <nav className="flex flex-col gap-y-2 mt-4">
          {navItems.map((item) => (
            <Button
              key={item.label}
              variant={pathname === item.href ? 'secondary' : 'ghost'}
              className="justify-start text-base h-12"
              asChild
            >
              <Link href={item.href}>
                <item.icon className="mr-4 h-6 w-6" />
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="mt-4">
           <CreateSwapDialog>
            <Button size="lg" className="w-full text-lg h-12">
              <PlusCircle className="mr-2 h-6 w-6" />
              Post Swap
            </Button>
          </CreateSwapDialog>
        </div>
      </div>
      <div className="mt-auto">
         <UserProfileLink />
      </div>
    </aside>
  );
}
