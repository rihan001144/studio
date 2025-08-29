'use client';

import { UserAvatar } from "@/components/user-avatar";
import type { User } from "@/lib/types";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function MessagesPage() {
  const [conversations, setConversations] = useState<User[]>([]);

  useEffect(() => {
    // In a real app, you'd fetch active conversations from your backend.
    // For now, we will use accepted swaps from local storage.
    const acceptedSwaps: User[] = JSON.parse(localStorage.getItem('acceptedSwaps') || '[]');
    setConversations(acceptedSwaps);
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
                  Click to start chatting...
                </p>
              </div>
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
