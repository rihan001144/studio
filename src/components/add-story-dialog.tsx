
'use client';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import type { Story, User } from "@/lib/types";
import { Camera, Type } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import { useAuth } from "./auth-provider";

interface AddStoryDialogProps {
  children: React.ReactNode;
  onStoryAdd: (newStory: Story) => void;
}

export function AddStoryDialog({ children, onStoryAdd }: AddStoryDialogProps) {
  const { toast } = useToast();
  const { user: authUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [textContent, setTextContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
        toast({ variant: 'destructive', title: 'You must be logged in.' });
        return;
    }

    const currentUser: User = {
        id: authUser.uid,
        name: authUser.displayName || 'Anonymous',
        username: authUser.email?.split('@')[0] || 'user',
        avatarUrl: authUser.photoURL || '',
    };

    if (!textContent.trim() && !imageFile) {
        toast({
            variant: 'destructive',
            title: 'Empty Story',
            description: 'Please add some text or an image to post a story.',
        });
        return;
    }

    const newStory: Story = {
        id: `s${Date.now()}`,
        user: currentUser,
        content: textContent.trim() || undefined,
        imageUrl: previewUrl || undefined,
    };

    onStoryAdd(newStory);

    toast({
      title: "Story Posted!",
      description: "Your new story is now live for your followers to see.",
    });

    // Reset form and close dialog
    setTextContent("");
    setImageFile(null);
    setPreviewUrl(null);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="font-headline">Create a new Story</DialogTitle>
            <DialogDescription>
              Share an update with your followers. It will be visible for 24 hours.
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="text" className="w-full mt-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="text"><Type className="mr-2 h-4 w-4" /> Text Story</TabsTrigger>
              <TabsTrigger value="image"><Camera className="mr-2 h-4 w-4" /> Image Story</TabsTrigger>
            </TabsList>
            <TabsContent value="text" className="py-4">
               <Textarea
                id="story-text"
                placeholder="What's on your mind?"
                className="col-span-3 min-h-[150px] text-lg"
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
              />
            </TabsContent>
            <TabsContent value="image" className="py-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="picture">Picture</Label>
                    <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} />
                </div>
                {previewUrl && (
                    <div className="mt-4 relative h-48 w-full rounded-md overflow-hidden">
                        <Image src={previewUrl} alt="Image preview" fill className="object-cover" />
                    </div>
                )}
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button type="submit">Post Story</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
