
'use client';

import { stories as initialStories } from '@/lib/mock-data';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { UserAvatar } from './user-avatar';
import { PlusCircle } from 'lucide-react';
import { AddStoryDialog } from './add-story-dialog';
import { useState } from 'react';
import type { Story } from '@/lib/types';

export function StoryReel() {
  const [stories, setStories] = useState<Story[]>(initialStories);

  const handleStoryAdd = (newStory: Story) => {
    setStories([newStory, ...stories]);
  };

  return (
    <div className="w-full py-4">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-3 pb-3">
          <AddStoryDialog onStoryAdd={handleStoryAdd}>
            <Card className="relative h-48 w-28 flex-shrink-0 overflow-hidden group cursor-pointer">
              <CardContent className="p-2 flex flex-col items-center justify-center h-full text-center bg-secondary/50">
                 <div className="absolute inset-0 bg-secondary/50 flex flex-col items-center justify-center text-center p-2">
                  <PlusCircle className="h-10 w-10 text-primary mb-2" />
                  <span className="text-xs font-semibold">Add Story</span>
                </div>
              </CardContent>
            </Card>
          </AddStoryDialog>
          {stories.map((story) => (
            <Card key={story.id} className="relative h-48 w-28 flex-shrink-0 overflow-hidden group">
              <Image
                src={story.imageUrl || 'https://placehold.co/200x300.png'}
                alt={`Story by ${story.user.name}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint="user story"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-2 left-2">
                <UserAvatar user={story.user} className="h-8 w-8 border-2 border-primary" />
              </div>
               <div className="absolute bottom-2 left-2 right-2 text-white">
                 {story.content ? (
                   <p className="text-xs font-medium text-center bg-black/50 p-1 rounded">{story.content}</p>
                 ) : (
                  <p className="text-xs font-semibold truncate">{story.user.name}</p>
                 )}
              </div>
            </Card>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
