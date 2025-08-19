'use client';

import type { SwapPost } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { MessageCircle, Repeat, Send } from 'lucide-react';
import Link from 'next/link';
import { UserAvatar } from './user-avatar';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface SwapPostProps {
  post: SwapPost;
}

export function SwapPostCard({ post }: SwapPostProps) {
  const { toast } = useToast();
  const router = useRouter();

  const handleCommentsClick = () => {
    toast({
      title: 'Comments',
      description: 'Comment functionality is coming soon!',
    });
    // Future: router.push(`/post/${post.id}/comments`);
  };

  const handleRequestSwapClick = () => {
    toast({
      title: 'Swap Requested!',
      description: `Your request has been sent to @${post.user.username}.`,
    });
  };

  const handleMessageClick = () => {
    toast({
      title: 'Message Sent!',
      description: `Your message to @${post.user.username} is on its way.`,
    });
    // Future: router.push(`/messages/${post.user.username}`);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Link href={`/${post.user.username}`}>
            <UserAvatar user={post.user} />
          </Link>
          <div>
            <Link href={`/${post.user.username}`} className="font-semibold hover:underline">{post.user.name}</Link>
            <p className="text-sm text-muted-foreground">@{post.user.username} &middot; {post.createdAt}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-muted-foreground">Wants</h3>
          <p>{post.needs}</p>
        </div>
        <div>
          <h3 className="font-semibold text-muted-foreground">Offers</h3>
          <p>{post.offers}</p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {post.tags.map(tag => <Badge key={tag} variant="secondary">#{tag}</Badge>)}
        </div>
      </CardContent>
      <Separator />
      <CardFooter className="py-2">
        <div className="flex justify-around w-full">
          <Button variant="ghost" className="flex-1" onClick={handleCommentsClick}>
            <MessageCircle className="mr-2 h-4 w-4" />
            {post.comments.length} Comments
          </Button>
          <Button variant="ghost" className="flex-1 text-accent hover:text-accent" onClick={handleRequestSwapClick}>
            <Repeat className="mr-2 h-4 w-4" />
            Request Swap
          </Button>
           <Button variant="ghost" className="flex-1" onClick={handleMessageClick}>
            <Send className="mr-2 h-4 w-4" />
            Message
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
