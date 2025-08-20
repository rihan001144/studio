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
  { id: 'male1', src: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'professional man' },
  { id: 'male2', src: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'man portrait' },
  { id: 'male3', src: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'man smiling' },
  { id: 'male4', src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'professional man suit' },
  { id: 'female1', src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'professional woman' },
  { id: 'female2', src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'woman smiling' },
  { id: 'female3', src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'professional woman suit' },
  { id: 'female4', src: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', hint: 'woman portrait' },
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
              className="relative cursor-pointer group"
              onClick={() => setSelectedAvatar(avatar.src)}
            >
              <Avatar className={cn(
                "h-20 w-20 border-2 border-transparent group-hover:border-primary/50 transition-all",
                selectedAvatar === avatar.src && "border-primary animate-pulse-scale"
              )}>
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
