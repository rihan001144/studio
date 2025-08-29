
'use client';

import { UserAvatar } from '@/components/user-avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { SwapPostCard } from '@/components/swap-post';
import { posts, users } from '@/lib/mock-data';
import * as LucideIcons from 'lucide-react';
import {
  MessageSquare,
  Repeat,
  Star,
  MapPin,
  Calendar,
  Clock,
  PackageCheck,
  Award,
  Gem,
  Medal,
  Plus,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { RequestSwapDialog } from '@/components/request-swap-dialog';
import { cn } from '@/lib/utils';
import type { User } from '@/lib/types';
import Link from 'next/link';
import { useAuth } from '@/components/auth-provider';
import { useEffect, useState } from 'react';

type IconName = keyof typeof LucideIcons;

const iconMap: Record<string, React.ElementType> = LucideIcons;

const InfoBlock = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | number }) => (
  <div className="flex items-center text-sm">
    <Icon className="h-4 w-4 mr-2 text-muted-foreground" />
    <span className="font-semibold">{label}:</span>
    <span className="ml-2 text-muted-foreground">{value}</span>
  </div>
);

const getAchievement = (swapCount: number) => {
    if (swapCount >= 2000) {
        return { name: 'PRO PLUS', icon: Plus, color: 'bg-black text-white', borderColor: 'border-gray-700' };
    }
    if (swapCount >= 1000) {
        return { name: 'PRO', icon: Award, color: 'bg-purple-600 text-white', borderColor: 'border-purple-400' };
    }
    if (swapCount >= 500) {
        return { name: 'Diamond', icon: Gem, color: 'bg-sky-500 text-white', borderColor: 'border-sky-300' };
    }
    if (swapCount >= 100) {
        return { name: 'Gold', icon: Medal, color: 'bg-amber-500 text-white', borderColor: 'border-amber-300' };
    }
    return { name: 'Silver', icon: Medal, color: 'bg-slate-500 text-white', borderColor: 'border-slate-300' };
};

const AchievementBadge = ({ user }: { user: User }) => {
    const achievement = getAchievement(user.swapCount || 0);
    const Icon = achievement.icon;
    return (
        <Badge variant="secondary" className={cn("border", achievement.color, achievement.borderColor)}>
            <Icon className="h-4 w-4 mr-1" /> {achievement.name}
        </Badge>
    );
};

export default function UserProfilePage({ params }: { params: { username: string } }) {
  const { user: authUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [userPosts, setUserPosts] = useState<typeof posts>([]);
  
  useEffect(() => {
    // In a real app, you would fetch user data from your backend based on the username.
    // Since we removed mock data, we'll show a "not found" state.
    // You'll need to implement user profile fetching from Firestore.
    const foundUser = users.find(u => u.username === params.username);
    if (foundUser) {
        setUser(foundUser);
        setUserPosts(posts.filter(p => p.user.id === foundUser.id));
    } else {
        setUser(null);
        setUserPosts([]);
    }
  }, [params.username]);


  if (!user) {
    return (
      <div className="container mx-auto max-w-2xl p-4">
        <Card>
            <CardContent className="p-8">
              <p className="text-muted-foreground text-center">User not found.</p>
            </CardContent>
          </Card>
      </div>
    )
  }

  const isOwnProfile = authUser && user.id === authUser.uid;

  return (
    <div className="container mx-auto max-w-2xl p-4">
      <Card className="overflow-hidden">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <UserAvatar user={user} className="h-28 w-28 border-4 border-background shadow-md" />
            <h1 className="text-3xl font-bold font-headline mt-4">{user.name}</h1>
            <p className="text-muted-foreground">@{user.username}</p>
            
            <div className="flex items-center gap-4 mt-2">
                {user.rating && user.rating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold">{user.rating.toFixed(1)}</span>
                    {user.reviewCount && user.reviewCount > 0 && <span className="text-muted-foreground">({user.reviewCount} reviews)</span>}
                  </div>
                )}
                {user.swapCount !== undefined && user.swapCount > 0 && (
                     <div className="flex items-center gap-1">
                        <Repeat className="h-5 w-5 text-primary" />
                        <span className="font-bold">{user.swapCount}</span>
                        <span className="text-muted-foreground">swaps</span>
                    </div>
                )}
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
             {isOwnProfile ? (
              <Button size="lg" className="flex-1" asChild>
                <Link href="/profile">Edit Your Profile</Link>
              </Button>
            ) : (
              <>
                <Button size="lg" className="flex-1">
                  <MessageSquare className="mr-2 h-5 w-5" /> Message
                </Button>
                <RequestSwapDialog user={user}>
                  <Button size="lg" variant="outline" className="flex-1">
                    <Repeat className="mr-2 h-5 w-5" /> Request Swap
                  </Button>
                </RequestSwapDialog>
              </>
            )}
          </div>
          
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <AchievementBadge user={user} />
          </div>
          
          {user.skills && user.skills.length > 0 && (
             <>
              <Separator className="my-6" />
              <div>
                <h2 className="text-lg font-semibold font-headline mb-3 text-center">Skills</h2>
                <div className="flex flex-wrap gap-3 justify-center">
                  {user.skills.map((skill, index) => {
                    const IconComponent = skill.icon ? iconMap[skill.icon as IconName] : null;
                    return (
                      <div key={index} className="flex flex-col items-center gap-2 p-3 rounded-lg border w-24">
                        {IconComponent && <IconComponent className="h-6 w-6 text-primary" />}
                        <span className="text-xs text-center">{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <Separator className="my-6" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {user.location && <InfoBlock icon={MapPin} label="Location" value={user.location} />}
            {user.memberSince && <InfoBlock icon={Calendar} label="Member Since" value={user.memberSince} />}
            {user.avgResponseTime && <InfoBlock icon={Clock} label="Avg. Response" value={user.avgResponseTime} />}
            {user.lastDelivery && <InfoBlock icon={PackageCheck} label="Last Swap" value={user.lastDelivery} />}
          </div>
          
           {user.about && (
            <>
              <Separator className="my-6" />
              <div>
                <h2 className="text-lg font-semibold font-headline mb-2">About Me</h2>
                <p className="text-sm text-muted-foreground">
                    {user.about}
                </p>
              </div>
            </>
           )}
        </CardContent>
      </Card>

      <div className="mt-6">
         <h2 className="text-xl font-bold font-headline mb-4">Swaps by {user.name}</h2>
        {userPosts.length > 0 ? (
            <div className="flex flex-col gap-4">
              {userPosts.map((post) => <SwapPostCard key={post.id} post={post} />)}
            </div>
        ) : (
          <Card>
            <CardContent className="p-8">
              <p className="text-muted-foreground text-center">@{user.username} hasn't posted any swaps yet.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
