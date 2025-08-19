'use client';

import type { Comment, SwapPost } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { MessageCircle, Repeat, Send } from 'lucide-react';
import Link from 'next/link';
import { UserAvatar } from './user-avatar';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Input } from './ui/input';
import { users } from '@/lib/mock-data';

interface SwapPostProps {
  post: SwapPost;
}

export function SwapPostCard({ post }: SwapPostProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>(post.comments);
  const [newComment, setNewComment] = useState('');

  const handleCommentsClick = () => {
    setShowComments(!showComments);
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
  };
  
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() === '') return;

    const currentUser = users[0];
    const commentToAdd: Comment = {
      id: `c${Date.now()}`,
      user: currentUser,
      content: newComment,
      createdAt: 'Just now',
    };

    setComments([...comments, commentToAdd]);
    setNewComment('');
    toast({
      title: 'Comment posted!',
    });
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
      
      {showComments && (
        <>
          <Separator />
          <div className="p-4 space-y-4">
            <h4 className="font-semibold">Comments</h4>
            {comments.length > 0 ? (
              comments.map(comment => (
                <div key={comment.id} className="flex items-start gap-3">
                  <UserAvatar user={comment.user} className="h-8 w-8" />
                  <div className="flex-1">
                    <p>
                      <Link href={`/${comment.user.username}`} className="font-semibold hover:underline">{comment.user.name}</Link>
                      <span className="text-xs text-muted-foreground ml-2">{comment.createdAt}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">{comment.content}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No comments yet. Be the first to comment!</p>
            )}
             <form onSubmit={handleCommentSubmit} className="flex items-center gap-2 pt-4">
                <UserAvatar user={users[0]} className="h-8 w-8" />
                <Input 
                  placeholder="Add a comment..." 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <Button type="submit" size="icon" disabled={!newComment.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
            </form>
          </div>
        </>
      )}

      <Separator />
      <CardFooter className="py-2">
        <div className="flex justify-around items-center w-full">
          <Button variant="ghost" size="sm" onClick={handleCommentsClick}>
            <MessageCircle className="mr-2 h-4 w-4" />
            {comments.length}
          </Button>
          <Button variant="ghost" size="sm" className="text-accent hover:text-accent" onClick={handleRequestSwapClick}>
            <Repeat className="mr-2 h-4 w-4" />
            Request Swap
          </Button>
           <Button variant="ghost" size="icon" onClick={handleMessageClick}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
