'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserAvatar } from '@/components/user-avatar';
import { useToast } from '@/hooks/use-toast';
import { users as initialUsers } from '@/lib/mock-data';
import type { User } from '@/lib/types';

type SwapRequestProps = {
  request: { user: User; wants: string; offers: string };
  type: 'incoming' | 'outgoing';
  onAccept: (user: User) => void;
  onDecline: (user: User) => void;
  onCancel: (user: User) => void;
};

const SwapRequest = ({ request, type, onAccept, onDecline, onCancel }: SwapRequestProps) => (
  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary">
    <div className="flex items-center gap-3">
      <UserAvatar user={request.user} />
      <div>
        <p className="font-semibold">{request.user.name}</p>
        <p className="text-sm text-muted-foreground">
          Wants: {request.wants} / Offers: {request.offers}
        </p>
      </div>
    </div>
    {type === 'incoming' && (
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => onDecline(request.user)}>
          Decline
        </Button>
        <Button size="sm" onClick={() => onAccept(request.user)}>
          Accept
        </Button>
      </div>
    )}
    {type === 'outgoing' && (
      <Button size="sm" variant="outline" onClick={() => onCancel(request.user)}>
        Cancel Request
      </Button>
    )}
  </div>
);

export default function SwapsPage() {
  const { toast } = useToast();
  
  const [incomingRequests, setIncomingRequests] = useState([
    { user: initialUsers[1], wants: 'Web Dev', offers: 'Logo Design' },
    { user: initialUsers[3], wants: 'Web Dev', offers: 'Logo Design' },
  ]);

  const [outgoingRequests, setOutgoingRequests] = useState([
    { user: initialUsers[2], wants: 'Photography', offers: 'Marketing' },
  ]);

  const handleAccept = (user: User) => {
    // Add user to local storage for messages page
    const acceptedSwaps: User[] = JSON.parse(localStorage.getItem('acceptedSwaps') || '[]');
    const isAlreadyAdded = acceptedSwaps.some((u: User) => u.id === user.id);
    if (!isAlreadyAdded) {
      localStorage.setItem('acceptedSwaps', JSON.stringify([...acceptedSwaps, user]));
    }
    
    setIncomingRequests(requests => requests.filter(req => req.user.id !== user.id));
    toast({
      title: 'Swap Accepted!',
      description: `You can now message ${user.name}.`,
    });
  };

  const handleDecline = (user: User) => {
    setIncomingRequests(requests => requests.filter(req => req.user.id !== user.id));
    toast({
      variant: 'destructive',
      title: 'Swap Declined',
      description: `You have declined the swap with ${user.name}.`,
    });
  };

  const handleCancel = (user: User) => {
    setOutgoingRequests(requests => requests.filter(req => req.user.id !== user.id));
    toast({
      title: 'Request Canceled',
      description: `Your swap request to ${user.name} has been canceled.`,
    });
  };

  return (
    <div className="container mx-auto max-w-2xl p-0 md:p-4">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Swap Requests</h1>
      </header>
      <Tabs defaultValue="incoming" className="w-full">
        <TabsList className="grid w-full grid-cols-3 rounded-none border-b">
          <TabsTrigger value="incoming">Incoming</TabsTrigger>
          <TabsTrigger value="outgoing">Outgoing</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="incoming" className="p-4">
          <div className="space-y-2">
            {incomingRequests.length > 0 ? (
              incomingRequests.map(req => (
                <SwapRequest
                  key={req.user.id}
                  request={req}
                  type="incoming"
                  onAccept={handleAccept}
                  onDecline={handleDecline}
                  onCancel={handleCancel}
                />
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">No new incoming requests.</p>
            )}
          </div>
        </TabsContent>
        <TabsContent value="outgoing" className="p-4">
          <div className="space-y-2">
            {outgoingRequests.length > 0 ? (
               outgoingRequests.map(req => (
                <SwapRequest
                  key={req.user.id}
                  request={req}
                  type="outgoing"
                  onAccept={handleAccept}
                  onDecline={handleDecline}
                  onCancel={handleCancel}
                />
              ))
            ) : (
               <p className="text-muted-foreground text-center py-8">You haven't sent any requests.</p>
            )}
          </div>
        </TabsContent>
        <TabsContent value="completed" className="p-4">
          <p className="text-muted-foreground text-center py-8">No completed swaps yet.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
