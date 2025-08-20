
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, MessageSquare, Bell, User, Repeat, PlusCircle } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/user-avatar';
import { users } from '@/lib/mock-data';
import { CreateSwapDialog } from './create-swap-dialog';

export function DesktopSidebar() {
  const pathname = usePathname();
  const currentUser = users[0];

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/explore', icon: Compass, label: 'Explore' },
    { href: '/swaps', icon: Repeat, label: 'Swaps' },
    { href: '/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/notifications', icon: Bell, label: 'Notifications' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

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
         <Link href={`/users/${currentUser.username}`} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary">
          <UserAvatar user={currentUser} />
          <div>
            <p className="font-semibold">{currentUser.name}</p>
            <p className="text-sm text-muted-foreground">@{currentUser.username}</p>
          </div>
        </Link>
      </div>
    </aside>
  );
}
