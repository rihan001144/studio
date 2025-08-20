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
import { UserAvatar } from "./user-avatar";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RateSwapDialogProps {
  children: React.ReactNode;
  user: User;
  onReviewSubmit: () => void;
  isRated?: boolean;
}

export function RateSwapDialog({ children, user, onReviewSubmit, isRated }: RateSwapDialogProps) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
        toast({
            variant: 'destructive',
            title: 'Please select a rating.',
            description: 'You must give at least one star.',
        });
        return;
    }
    
    toast({
      title: "Review Submitted!",
      description: `Your review for @${user.username} has been recorded.`,
    });

    onReviewSubmit();
    setRating(0);
    setReview('');
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild disabled={isRated}>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="text-center items-center">
            <UserAvatar user={user} className="h-16 w-16 mb-2" />
            <DialogTitle className="font-headline text-2xl">Rate your swap with {user.name}</DialogTitle>
            <DialogDescription>
              Your feedback helps build a trustworthy community.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex justify-center items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    'h-8 w-8 cursor-pointer transition-colors',
                    (hoverRating >= star || rating >= star)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  )}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                />
              ))}
            </div>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="review">Share your experience (optional)</Label>
              <Textarea 
                id="review" 
                placeholder={`How was your experience swapping with ${user.name}?`}
                value={review}
                onChange={(e) => setReview(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Submit Review</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
