
'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { User } from "@/lib/types";
import { UserAvatar } from "./user-avatar";
import Link from "next/link";
import { Eye } from "lucide-react";

interface StoryViewersSheetProps {
  children: React.ReactNode;
  viewers: User[];
}

export function StoryViewersSheet({ children, viewers }: StoryViewersSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent side="bottom" className="rounded-t-lg max-h-[80vh]">
        <SheetHeader className="text-center">
          <SheetTitle className="flex items-center justify-center gap-2">
            <Eye className="h-5 w-5" />
            Viewers ({viewers.length})
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(80vh-80px)] mt-4">
            <div className="flex flex-col gap-4 p-1">
                {viewers.map(user => (
                    <Link href={`/users/${user.username}`} key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary">
                        <UserAvatar user={user} />
                        <div>
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-muted-foreground">@{user.username}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
