'use client';

import { UserAvatar } from '@/components/user-avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { users } from '@/lib/mock-data';
import { ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import type { User } from '@/lib/types';

interface Message {
  id: string;
  text: string;
  user: User;
}

export default function ChatPage() {
  const params = useParams();
  const id = params.id;
  const user = users.find(u => u.id === id);
  const currentUser = users[0];

  const initialMessages: Message[] = user?.id === 'u2' ? [
    { id: 'm1', text: "Sounds great, let's discuss it further.", user: user },
    { id: 'm2', text: "Awesome! I'll send over the details for the web dev project.", user: currentUser },
  ] : [];

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const message: Message = {
      id: `m${Date.now()}`,
      text: newMessage,
      user: currentUser,
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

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
    <div className="container mx-auto max-w-2xl h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-10 max-w-2xl mx-auto flex items-center gap-4 p-3 border-b bg-background/80 backdrop-blur-sm">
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
      
      <main className="pt-20 pb-24 h-full overflow-y-auto">
        <div className="p-4 space-y-4">
            <div className="text-center text-xs text-muted-foreground">
              This is the beginning of your conversation with {user.name}.
            </div>
            
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex items-end gap-2 ${msg.user.id === currentUser.id ? 'justify-end' : 'justify-start'}`}
              >
                {msg.user.id !== currentUser.id && <UserAvatar user={msg.user} className="h-8 w-8" />}
                <div className={`rounded-lg p-3 max-w-xs ${msg.user.id === currentUser.id ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
                {msg.user.id === currentUser.id && <UserAvatar user={currentUser} className="h-8 w-8" />}
              </div>
            ))}
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-10 max-w-2xl mx-auto p-4 border-t bg-background/80 backdrop-blur-sm">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input 
              placeholder="Type a message..." 
              className="flex-1" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button type="submit" size="icon" disabled={!newMessage.trim()}>
                <Send className="h-4 w-4" />
            </Button>
        </form>
      </footer>
    </div>
  );
}
