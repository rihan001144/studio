
'use client';

import { Card, CardContent } from "@/components/ui/card";
import { SwapPostCard } from "@/components/swap-post";
import { useAppContext } from "@/context/app-context";

export default function ExplorePage() {
  const { posts } = useAppContext();

  return (
    <div className="container mx-auto max-w-2xl p-4">
      <header className="py-4">
        <h1 className="text-2xl font-bold font-headline">Explore Swaps</h1>
      </header>
       <div className="flex flex-col gap-4">
        {posts.length > 0 ? (
          posts.map((post) => (
            <SwapPostCard key={post.id} post={post} />
          ))
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">Nothing to explore yet.</p>
              <p className="text-sm text-muted-foreground">Create the first swap post to see it here!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
