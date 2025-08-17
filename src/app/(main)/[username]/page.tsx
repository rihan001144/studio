import { UserAvatar } from '@/components/user-avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { SwapPostCard } from '@/components/swap-post';
import { posts, users } from '@/lib/mock-data';
import { MessageSquare, UserPlus } from 'lucide-react';

export default function UserProfilePage({ params }: { params: { username: string } }) {
  const user = users.find(u => u.username === params.username) || users[0];
  const userPosts = posts.filter(p => p.user.id === user.id);

  return (
    <div className="container mx-auto max-w-2xl">
      <Card className="rounded-none border-x-0 border-t-0">
        <div className="h-40 bg-secondary" data-ai-hint="header background"></div>
        <CardContent className="p-4">
          <div className="flex justify-between items-start -mt-16">
            <UserAvatar user={user} className="h-28 w-28 border-4 border-background" />
            <div className="flex gap-2">
              <Button variant="secondary">
                <MessageSquare className="h-4 w-4" />
              </Button>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" /> Follow
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <h1 className="text-2xl font-bold font-headline">{user.name}</h1>
            <p className="text-muted-foreground">@{user.username}</p>
          </div>
          <div className="mt-4">
            <p className="text-sm">
              Passionate designer and photographer helping startups build beautiful and functional products.
            </p>
          </div>
        </CardContent>
      </Card>
      <Separator />
      <div className="flex flex-col gap-4 p-4">
         <h2 className="text-xl font-bold font-headline">Swaps by {user.name}</h2>
        {userPosts.length > 0 ? (
            userPosts.map((post) => <SwapPostCard key={post.id} post={post} />)
        ) : (
            <p className="text-muted-foreground text-center py-8">@{user.username} hasn't posted any swaps yet.</p>
        )}
      </div>
    </div>
  );
}
