'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserAvatar } from '@/components/user-avatar';
import { useToast } from '@/hooks/use-toast';
import { users as initialUsers } from '@/lib/mock-data';
import type { User } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type SwapRequestProps = {
  request: { user: User; wants: string; offers: string };
  type: 'incoming' | 'outgoing';
  onAccept: (user: User) => void;
  onDecline: (user: User) => void;
  onCancel: (user: User) => void;
};

const SwapRequest = ({ request, type, onAccept, onDecline, onCancel }: SwapRequestProps) => (
  <Card>
    <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-4">
       <UserAvatar user={request.user} />
        <div>
          <p className="font-semibold">{request.user.name}</p>
          <p className="text-sm text-muted-foreground">@{request.user.username}</p>
        </div>
    </CardHeader>
    <CardContent className="p-4 space-y-3">
        <div>
            <h4 className="text-sm font-semibold text-muted-foreground">Wants</h4>
            <p className="text-sm">{request.wants}</p>
        </div>
         <div>
            <h4 className="text-sm font-semibold text-muted-foreground">Offers</h4>
            <p className="text-sm">{request.offers}</p>
        </div>
    </CardContent>
    <CardContent className="p-4 pt-0">
        {type === 'incoming' && (
        <div className="flex gap-2">
            <Button size="sm" className="flex-1" variant="outline" onClick={() => onDecline(request.user)}>
            Decline
            </Button>
            <Button size="sm" className="flex-1" onClick={() => onAccept(request.user)}>
            Accept
            </Button>
        </div>
        )}
        {type === 'outgoing' && (
        <Button size="sm" className="w-full" variant="outline" onClick={() => onCancel(request.user)}>
            Cancel Request
        </Button>
        )}
    </CardContent>
  </Card>
);

export default function SwapsPage() {
  const { toast } = useToast();
  
  const [incomingRequests, setIncomingRequests] = useState([
    { user: initialUsers[1], wants: 'A cool new logo for my freelance business.', offers: 'I can build you a professional portfolio website with Next.js and Tailwind CSS.' },
    { user: initialUsers[3], wants: 'Help setting up my new podcast audio equipment.', offers: 'I will write compelling copy for your landing page that converts.' },
  ]);

  const [outgoingRequests, setOutgoingRequests] = useState([
    { user: initialUsers[2], wants: 'Product photos for my new e-commerce store.', offers: 'I will design your brand identity, including logo and color palette.' },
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
          <div className="space-y-4">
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
          <div className="space-y-4">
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
