'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserAvatar } from '@/components/user-avatar';
import { useToast } from '@/hooks/use-toast';
import { users as initialUsers } from '@/lib/mock-data';
import type { User } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RateSwapDialog } from '@/components/rate-swap-dialog';

type Swap = { user: User; wants: string; offers: string; rated?: boolean };

type SwapCardProps = {
  swap: Swap;
  type: 'incoming' | 'outgoing' | 'in-progress' | 'completed';
  onAccept?: (user: User) => void;
  onDecline?: (user: User) => void;
  onCancel?: (user: User) => void;
  onComplete?: (user: User) => void;
  onRate?: (user: User) => void;
};

const SwapCard = ({ swap, type, onAccept, onDecline, onCancel, onComplete, onRate }: SwapCardProps) => (
  <Card>
    <CardHeader className="flex flex-row items-center gap-3 space-y-0 p-4">
       <UserAvatar user={swap.user} />
        <div>
          <p className="font-semibold">{swap.user.name}</p>
          <p className="text-sm text-muted-foreground">@{swap.user.username}</p>
        </div>
    </CardHeader>
    <CardContent className="p-4 space-y-3">
        <div>
            <h4 className="text-sm font-semibold text-muted-foreground">{type === 'outgoing' ? 'You Want' : 'Wants'}</h4>
            <p className="text-sm">{swap.wants}</p>
        </div>
         <div>
            <h4 className="text-sm font-semibold text-muted-foreground">{type === 'outgoing' ? 'You Offer' : 'Offers'}</h4>
            <p className="text-sm">{swap.offers}</p>
        </div>
    </CardContent>
    <CardContent className="p-4 pt-0">
        {type === 'incoming' && onAccept && onDecline && (
            <div className="flex gap-2">
                <Button size="sm" className="flex-1" variant="outline" onClick={() => onDecline(swap.user)}>
                Decline
                </Button>
                <Button size="sm" className="flex-1" onClick={() => onAccept(swap.user)}>
                Accept
                </Button>
            </div>
        )}
        {type === 'outgoing' && onCancel && (
            <Button size="sm" className="w-full" variant="outline" onClick={() => onCancel(swap.user)}>
                Cancel Request
            </Button>
        )}
        {type === 'in-progress' && onComplete && (
             <Button size="sm" className="w-full" onClick={() => onComplete(swap.user)}>
                Mark as Complete
            </Button>
        )}
        {type === 'completed' && onRate && (
             <div className="text-center">
                <p className="text-sm text-green-600 font-semibold mb-2">Swap Completed Successfully!</p>
                <RateSwapDialog 
                    user={swap.user} 
                    onReviewSubmit={() => onRate(swap.user)} 
                    isRated={swap.rated}
                >
                    <Button size="sm" className="w-full" variant="outline" disabled={swap.rated}>
                        {swap.rated ? 'Review Submitted' : 'Rate Swap'}
                    </Button>
                </RateSwapDialog>
             </div>
        )}
    </CardContent>
  </Card>
);

export default function SwapsPage() {
  const { toast } = useToast();
  
  const [incomingRequests, setIncomingRequests] = useState<Swap[]>([
    { user: initialUsers[1], wants: 'A cool new logo for my freelance business.', offers: 'I can build you a professional portfolio website with Next.js and Tailwind CSS.' },
    { user: initialUsers[3], wants: 'Help setting up my new podcast audio equipment.', offers: 'I will write compelling copy for your landing page that converts.' },
  ]);

  const [outgoingRequests, setOutgoingRequests] = useState<Swap[]>([
    { user: initialUsers[2], wants: 'Product photos for my new e-commerce store.', offers: 'I will design your brand identity, including logo and color palette.' },
  ]);
  
  const [inProgressSwaps, setInProgressSwaps] = useState<Swap[]>([]);
  const [completedSwaps, setCompletedSwaps] = useState<Swap[]>([]);

  const handleAccept = (user: User) => {
    const requestToMove = incomingRequests.find(req => req.user.id === user.id);
    if (requestToMove) {
      setInProgressSwaps(prev => [...prev, requestToMove]);
      setIncomingRequests(requests => requests.filter(req => req.user.id !== user.id));
      
      const acceptedSwaps: User[] = JSON.parse(localStorage.getItem('acceptedSwaps') || '[]');
      const isAlreadyAdded = acceptedSwaps.some((u: User) => u.id === user.id);
      if (!isAlreadyAdded) {
        localStorage.setItem('acceptedSwaps', JSON.stringify([...acceptedSwaps, user]));
      }

      toast({
        title: 'Swap Accepted!',
        description: `You can now message ${user.name}. The swap has been moved to 'In Progress'.`,
      });
    }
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

  const handleComplete = (user: User) => {
    const swapToComplete = inProgressSwaps.find(s => s.user.id === user.id);
    if(swapToComplete) {
        setCompletedSwaps(prev => [...prev, { ...swapToComplete, rated: false }]);
        setInProgressSwaps(swaps => swaps.filter(s => s.user.id !== user.id));
        toast({
            title: 'Swap Completed!',
            description: `Your swap with ${user.name} is now marked as complete. You can now rate this swap.`
        });
    }
  };
  
  const handleRate = (user: User) => {
    setCompletedSwaps(swaps => swaps.map(s => s.user.id === user.id ? { ...s, rated: true } : s));
    // In a real app, you would also update the user's rating and review count here.
  };

  return (
    <div className="container mx-auto max-w-2xl p-0 md:p-4">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Swap Requests</h1>
      </header>
      <Tabs defaultValue="incoming" className="w-full">
        <TabsList className="grid w-full grid-cols-4 rounded-none border-b">
          <TabsTrigger value="incoming">Incoming</TabsTrigger>
          <TabsTrigger value="outgoing">Outgoing</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="incoming" className="p-4">
          <div className="space-y-4">
            {incomingRequests.length > 0 ? (
              incomingRequests.map(req => (
                <SwapCard
                  key={req.user.id}
                  swap={req}
                  type="incoming"
                  onAccept={handleAccept}
                  onDecline={handleDecline}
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
                <SwapCard
                  key={req.user.id}
                  swap={req}
                  type="outgoing"
                  onCancel={handleCancel}
                />
              ))
            ) : (
               <p className="text-muted-foreground text-center py-8">You haven't sent any requests.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="p-4">
          <div className="space-y-4">
            {inProgressSwaps.length > 0 ? (
              inProgressSwaps.map(swap => (
                <SwapCard
                  key={swap.user.id}
                  swap={swap}
                  type="in-progress"
                  onComplete={handleComplete}
                />
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">No swaps are currently in progress.</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="p-4">
           <div className="space-y-4">
            {completedSwaps.length > 0 ? (
              completedSwaps.map(swap => (
                <SwapCard
                  key={swap.user.id}
                  swap={swap}
                  type="completed"
                  onRate={handleRate}
                />
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">No completed swaps yet.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
