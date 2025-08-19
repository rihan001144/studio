'use client';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import React, { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import type { User } from "@/lib/types";

export function RequestSwapDialog({ children, user }: { children: React.ReactNode, user: User }) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [wants, setWants] = useState('');
  const [offers, setOffers] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wants.trim() || !offers.trim()) {
        toast({
            variant: 'destructive',
            title: 'Please fill out both fields.',
            description: 'You need to specify what you want and what you offer.',
        });
        return;
    }
    
    toast({
      title: "Swap Request Sent!",
      description: `Your request has been sent to @${user.username}.`,
    });

    setWants('');
    setOffers('');
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="font-headline">Request Swap with {user.name}</DialogTitle>
            <DialogDescription>
              Clearly describe what you need from {user.name} and what you are offering in return.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="wants">You Want</Label>
              <Textarea 
                id="wants" 
                placeholder="e.g., A new logo for my startup" 
                value={wants}
                onChange={(e) => setWants(e.target.value)}
                required
              />
            </div>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="offers">You Offer</Label>
              <Textarea 
                id="offers" 
                placeholder="e.g., Professional photography session" 
                value={offers}
                onChange={(e) => setOffers(e.target.value)}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Send Request</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
