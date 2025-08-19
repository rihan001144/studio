'use client';

import { UserAvatar } from '@/components/user-avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { users } from '@/lib/mock-data';
import { ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';

export default function ChatPage() {
  const pathname = usePathname();
  const id = pathname.split('/').pop();
  const user = users.find(u => u.id === id);
  const currentUser = users[0];

  if (!user) {
    return (
        <div className="container mx-auto max-w-2xl p-4 h-screen flex flex-col items-center justify-center">
             <Card>
                <CardContent className="p-8">
                    <p className="text-muted-foreground">User not found.</p>
                     <Button asChild variant="link">
                        <Link href="/messages">Go back to messages</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl p-0 md:p-4 h-screen flex flex-col">
      <header className="flex items-center gap-4 p-3 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <Link href="/messages" className="lg:hidden">
          <Button variant="ghost" size="icon">
            <ArrowLeft />
          </Button>
        </Link>
        <UserAvatar user={user} />
        <div className='flex-1'>
            <h1 className="text-lg font-bold font-headline">{user.name}</h1>
            <p className="text-xs text-muted-foreground">@{user.username}</p>
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="text-center text-xs text-muted-foreground">
          This is the beginning of your conversation with {user.name}.
        </div>
        
        {user.id === 'u2' && (
           <div className="flex items-end gap-2">
            <UserAvatar user={user} className="h-8 w-8" />
            <div className="bg-secondary rounded-lg p-3 max-w-xs">
              <p className="text-sm">Sounds great, let's discuss it further.</p>
            </div>
           </div>
        )}

         <div className="flex items-end gap-2 justify-end">
            <div className="bg-primary text-primary-foreground rounded-lg p-3 max-w-xs">
              <p className="text-sm">Awesome! I'll send over the details for the web dev project.</p>
            </div>
            <UserAvatar user={currentUser} className="h-8 w-8" />
           </div>
      </div>

      <footer className="p-4 border-t sticky bottom-0 bg-background/80 backdrop-blur-sm">
        <form className="flex items-center gap-2">
            <Input placeholder="Type a message..." className="flex-1" />
            <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
            </Button>
        </form>
      </footer>
    </div>
  );
}
