
'use client';

import { SwapPostCard } from '@/components/swap-post';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { StoryReel } from '@/components/story-reel';
import { useAppContext } from '@/context/app-context';

export default function HomePage() {
  const { posts } = useAppContext();

  return (
    <div className="container mx-auto max-w-2xl px-0 md:px-4 pb-16 lg:pb-0">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
         <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search for skills or users..." className="pl-10" />
        </div>
      </header>
      
      <StoryReel />
      
      <Separator />

      <div className="flex flex-col gap-4 p-4 md:p-0 md:py-4">
        {posts.length > 0 ? (
          posts.map((post) => (
            <SwapPostCard key={post.id} post={post} />
          ))
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No swaps have been posted yet.</p>
              <p className="text-sm text-muted-foreground">Be the first one to post a swap!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
