'use client';

import { UserAvatar } from "@/components/user-avatar";
import { users as initialUsers } from "@/lib/mock-data";
import type { User } from "@/lib/types";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function MessagesPage() {
  const [conversations, setConversations] = useState<User[]>([]);

  useEffect(() => {
    // This code runs only on the client-side
    const acceptedSwaps: User[] = JSON.parse(localStorage.getItem('acceptedSwaps') || '[]');
    // We get the base users to chat with, excluding the current user (u1)
    const baseConversations = initialUsers.filter(u => u.id !== 'u1');
    
    // Combine the lists and remove duplicates
    const combined = [...acceptedSwaps, ...baseConversations];
    const uniqueConversations = combined.filter((v, i, a) => a.findIndex(t => (t.id === v.id)) === i);

    setConversations(uniqueConversations);
  }, []);


  return (
    <div className="container mx-auto max-w-2xl p-0 md:p-4 h-screen flex flex-col">
       <header className="p-4 border-b">
         <h1 className="text-2xl font-bold font-headline">Messages</h1>
      </header>
      <div className="flex-1 overflow-y-auto">
        {conversations.length > 0 ? (
          conversations.map(user => (
            <Link href={`/messages/${user.id}`} key={user.id} className="flex items-center gap-4 p-4 border-b hover:bg-secondary">
              <UserAvatar user={user} />
              <div className="flex-1">
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {user.id === 'u2' ? 'Sounds great, let\'s discuss it further.' : 'Click to start chatting...'}
                </p>
              </div>
              <span className="text-xs text-muted-foreground">Now</span>
            </Link>
          ))
        ) : (
          <div className="text-center p-8 text-muted-foreground">
            You have no active conversations. Accept a swap to start chatting!
          </div>
        )}
      </div>
    </div>
  );
}
