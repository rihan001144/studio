
'use client';

import type { Comment, SwapPost, User } from '@/lib/types';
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
import { RequestSwapDialog } from './request-swap-dialog';
import { useAuth } from './auth-provider';
import { useAppContext } from '@/context/app-context';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


interface SwapPostProps {
  post: SwapPost;
}

export function SwapPostCard({ post }: SwapPostProps) {
  const { toast } = useToast();
  const { user: authUser } = useAuth();
  const { deletePost } = useAppContext();
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>(post.comments);
  const [newComment, setNewComment] = useState('');

  const currentUser: User | null = authUser ? {
      id: authUser.uid,
      name: authUser.displayName || 'Anonymous',
      username: authUser.email?.split('@')[0] || 'user',
      avatarUrl: authUser.photoURL || '',
  } : null;

  const handleCommentsClick = () => {
    setShowComments(!showComments);
  };
  
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
        toast({ variant: 'destructive', title: 'Please login to comment.' });
        return;
    }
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

  const handleDeletePost = () => {
    deletePost(post.id);
    toast({
      title: 'Swap Post Deleted',
      description: 'Your swap post has been successfully removed.',
    });
  };

  const isOwner = authUser && post.user.id === authUser.uid;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Link href={`/users/${post.user.username}`}>
            <UserAvatar user={post.user} />
          </Link>
          <div className='flex-1'>
            <Link href={`/users/${post.user.username}`} className="font-semibold hover:underline">{post.user.name}</Link>
            <p className="text-sm text-muted-foreground">@{post.user.username} &middot; {post.createdAt}</p>
          </div>
          {isOwner && (
             <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your swap post.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDeletePost}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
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
                      {currentUser && comment.user.id === currentUser.id && (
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
                {currentUser && <UserAvatar user={currentUser} className="h-8 w-8" />}
                <Input 
                  placeholder="Add a comment..." 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  disabled={!currentUser}
                />
                <Button type="submit" size="icon" disabled={!newComment.trim() || !currentUser}>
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
            <Button variant="ghost" size="sm" className="text-accent hover:text-accent" disabled={isOwner}>
              <Repeat className="mr-2 h-4 w-4" />
              Request Swap
            </Button>
          </RequestSwapDialog>
        </div>
      </CardFooter>
    </Card>
  );
}
