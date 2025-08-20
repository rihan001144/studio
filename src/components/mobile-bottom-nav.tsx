
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Repeat, MessageSquare, User, PlusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CreateSwapDialog } from './create-swap-dialog';
import { users } from '@/lib/mock-data';
import { useAppContext } from '@/context/app-context';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { isModalOpen } = useAppContext();
  const currentUser = users[0];
  const isChatPage = /^\/messages\/.+$/.test(pathname);
  
  const navItems = [
    { href: '/', icon: Home },
    { href: '/explore', icon: Compass },
    { href: '/swaps', icon: Repeat },
    { href: '/messages', icon: MessageSquare },
    { href: `/profile`, icon: User },
  ];

  if (isChatPage || isModalOpen) {
    return null;
  }

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.slice(0, 2).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center w-full h-full',
              pathname === item.href ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            <item.icon className="h-6 w-6" />
          </Link>
        ))}
        
        <CreateSwapDialog>
          <button className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground -mt-8 border-4 border-background">
            <PlusCircle className="h-8 w-8" />
          </button>
        </CreateSwapDialog>

        {navItems.slice(2).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center w-full h-full',
              pathname === item.href ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            <item.icon className="h-6 w-6" />
          </Link>
        ))}
      </div>
    </div>
  );
}
