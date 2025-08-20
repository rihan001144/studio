'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

const avatars = [
  { id: 'male1', src: 'https://placehold.co/128x128.png', hint: 'professional man' },
  { id: 'male2', src: 'https://placehold.co/128x128.png', hint: 'professional man suit' },
  { id: 'male3', src: 'https://placehold.co/128x128.png', hint: 'man smiling' },
  { id: 'male4', src: 'https://placehold.co/128x128.png', hint: 'man portrait' },
  { id: 'female1', src: 'https://placehold.co/128x128.png', hint: 'professional woman' },
  { id: 'female2', src: 'https://placehold.co/128x128.png', hint: 'professional woman suit' },
  { id: 'female3', src: 'https://placehold.co/128x128.png', hint: 'woman smiling' },
  { id: 'female4', src: 'https://placehold.co/128x128.png', hint: 'woman portrait' },
];

interface AvatarSelectionDialogProps {
  children: React.ReactNode;
  onAvatarSelect: (avatarUrl: string) => void;
}

export function AvatarSelectionDialog({ children, onAvatarSelect }: AvatarSelectionDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);

  const handleSelect = () => {
    if (selectedAvatar) {
      onAvatarSelect(selectedAvatar);
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">Choose Your Avatar</DialogTitle>
          <DialogDescription>
            Select a professional avatar that represents you.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-4 gap-4 py-4">
          {avatars.map((avatar) => (
            <div
              key={avatar.id}
              className="relative cursor-pointer"
              onClick={() => setSelectedAvatar(avatar.src)}
            >
              <Avatar className="h-20 w-20 border-2 border-transparent data-[selected=true]:border-primary" data-selected={selectedAvatar === avatar.src}>
                <AvatarImage src={avatar.src} data-ai-hint={avatar.hint} />
                <AvatarFallback>{avatar.id.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              {selectedAvatar === avatar.src && (
                <div className="absolute top-0 right-0 rounded-full bg-primary p-0.5">
                  <CheckCircle className="h-5 w-5 text-primary-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
        <Button onClick={handleSelect} disabled={!selectedAvatar}>
          Confirm Avatar
        </Button>
      </DialogContent>
    </Dialog>
  );
}
