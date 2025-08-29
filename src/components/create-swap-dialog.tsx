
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import React, { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "./auth-provider";
import type { SwapPost, User } from "@/lib/types";
import { useAppContext } from "@/context/app-context";

export function CreateSwapDialog({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const { user: authUser } = useAuth();
  const { addPost } = useAppContext();

  const [isOpen, setIsOpen] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [needs, setNeeds] = useState('');
  const [offers, setOffers] = useState('');

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!authUser) {
      toast({ variant: 'destructive', title: 'You must be logged in to post.' });
      return;
    }

     if (!needs.trim() || !offers.trim()) {
        toast({
            variant: 'destructive',
            title: 'Please fill out both fields.',
            description: 'You need to specify what you want and what you offer.',
        });
        return;
    }

    const currentUser: User = {
        id: authUser.uid,
        name: authUser.displayName || 'Anonymous',
        username: authUser.email?.split('@')[0] || 'user',
        avatarUrl: authUser.photoURL || '',
    };
    
    const newPost: SwapPost = {
        id: `post_${Date.now()}`,
        user: currentUser,
        needs,
        offers,
        tags,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        comments: [],
    }

    addPost(newPost);

    toast({
      title: "Swap Posted!",
      description: "Your new swap is now live for others to see.",
    });

    // Reset form and close dialog
    setNeeds('');
    setOffers('');
    setTags([]);
    setTagInput('');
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
            <DialogTitle className="font-headline">Create a new Swap</DialogTitle>
            <DialogDescription>
              Detail what you need and what you can offer in exchange. Click post when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="needs" className="text-right">
                You Need
              </Label>
              <Textarea 
                id="needs" 
                placeholder="e.g., A new logo for my startup" 
                className="col-span-3" 
                value={needs}
                onChange={(e) => setNeeds(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="offers" className="text-right">
                You Offer
              </Label>
              <Textarea 
                id="offers" 
                placeholder="e.g., Professional photography session" 
                className="col-span-3"
                value={offers}
                onChange={(e) => setOffers(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="tags" className="text-right">
                Tags
              </Label>
              <div className="col-span-3">
                <Input
                  id="tags"
                  placeholder="Add tags and press Enter"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagInputKeyDown}
                />
                <div className="mt-2 flex flex-wrap gap-1">
                  {tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => removeTag(tag)}>
                      {tag} &times;
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Post Swap</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
