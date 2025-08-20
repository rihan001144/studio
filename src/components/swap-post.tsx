
'use client';

import type { Comment, SwapPost } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { MessageCircle, Repeat, Send, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { UserAvatar } from './user-avatar';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Input } from './ui/input';
import { users } from '@/lib/mock-data';
import { RequestSwapDialog } from './request-swap-dialog';

interface SwapPostProps {
  post: SwapPost;
}

export function SwapPostCard({ post }: SwapPostProps) {
  const { toast } = useToast();
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>(post.comments);
  const [newComment, setNewComment] = useState('');

  // Let's assume the current user is users[0] ('alexdesign')
  const currentUser = users[0];

  const handleCommentsClick = () => {
    setShowComments(!showComments);
  };
  
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() === '') return;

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

  const handleDeleteComment = (commentId: string) => {
    setComments(comments.filter(comment => comment.id !== commentId));
    toast({
      title: 'Comment deleted',
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Link href={`/users/${post.user.username}`}>
            <UserAvatar user={post.user} />
          </Link>
          <div>
            <Link href={`/users/${post.user.username}`} className="font-semibold hover:underline">{post.user.name}</Link>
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
                <div key={comment.id} className="flex items-start gap-3 group">
                  <UserAvatar user={comment.user} className="h-8 w-8" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                       <p>
                        <Link href={`/users/${comment.user.username}`} className="font-semibold hover:underline">{comment.user.name}</Link>
                        <span className="text-xs text-muted-foreground ml-2">{comment.createdAt}</span>
                      </p>
                      {comment.user.id === currentUser.id && (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6 opacity-0 group-hover:opacity-100"
                          onClick={() => handleDeleteComment(comment.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      )}
                    </div>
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
          <RequestSwapDialog user={post.user}>
            <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
              <Repeat className="mr-2 h-4 w-4" />
              Request Swap
            </Button>
          </RequestSwapDialog>
        </div>
      </CardFooter>
    </Card>
  );
}
