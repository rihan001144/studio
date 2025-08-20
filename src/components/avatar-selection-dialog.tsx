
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
  { id: 'male1', src: 'https://images.unsplash.com/photo-1639747280804-dd2d6b3d88ac?q=80&w=128&auto=format&fit=crop', hint: '3d avatar man glasses' },
  { id: 'female1', src: 'https://images.unsplash.com/photo-1639747280946-b2d2a46c24de?q=80&w=128&auto=format&fit=crop', hint: '3d avatar woman' },
  { id: 'male2', src: 'https://images.unsplash.com/photo-1639747280894-2e827b0bba28?q=80&w=128&auto=format&fit=crop', hint: '3d avatar man beard' },
  { id: 'female2', src: 'https://images.unsplash.com/photo-1639747280939-063a58e0a2e7?q=80&w=128&auto=format&fit=crop', hint: '3d avatar woman glasses' },
  { id: 'male3', src: 'https://images.unsplash.com/photo-1639747280839-83b646c8b417?q=80&w=128&auto=format&fit=crop', hint: '3d avatar boy smiling' },
  { id: 'female3', src: 'https://images.unsplash.com/photo-1639747280818-6c0b3bf4ca56?q=80&w=128&auto=format&fit=crop', hint: '3d avatar girl' },
  { id: 'male4', src: 'https://images.unsplash.com/photo-1639747280948-4a13d1a896d8?q=80&w=128&auto=format&fit=crop', hint: '3d avatar man smiling' },
  { id: 'female4', src: 'https://images.unsplash.com/photo-1639747280816-834224106574?q=80&w=128&auto=format&fit=crop', hint: '3d avatar woman short hair' },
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
