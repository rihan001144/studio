import { UserAvatar } from '@/components/user-avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { SwapPostCard } from '@/components/swap-post';
import { posts, users } from '@/lib/mock-data';
import * as LucideIcons from 'lucide-react';
import {
  Star,
  MapPin,
  Calendar,
  Clock,
  PackageCheck,
  Award,
  Gem,
  Medal,
  Plus,
  Edit,
  Camera,
  LogOut
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { User } from '@/lib/types';

type IconName = keyof typeof LucideIcons;
const iconMap: Record<string, React.ElementType> = LucideIcons;

const InfoBlock = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) => (
  <div className="flex items-center text-sm">
    <Icon className="h-4 w-4 mr-2 text-muted-foreground" />
    <span className="font-semibold">{label}:</span>
    <span className="ml-2 text-muted-foreground">{value}</span>
  </div>
);

const getAchievement = (swapCount: number) => {
    if (swapCount >= 2000) return { name: 'PRO PLUS', icon: Plus, color: 'bg-black text-white', borderColor: 'border-gray-700' };
    if (swapCount >= 1000) return { name: 'PRO', icon: Award, color: 'bg-purple-600 text-white', borderColor: 'border-purple-400' };
    if (swapCount >= 500) return { name: 'Diamond', icon: Gem, color: 'bg-sky-500 text-white', borderColor: 'border-sky-300' };
    if (swapCount >= 100) return { name: 'Gold', icon: Medal, color: 'bg-amber-500 text-white', borderColor: 'border-amber-300' };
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

const ProfileSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div>
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold font-headline">{title}</h2>
            <Button variant="ghost" size="sm"><Edit className="h-4 w-4 mr-2" /> Edit</Button>
        </div>
        {children}
    </div>
);

export default function MyProfilePage() {
  const user = users[0]; // Logged in user
  const userPosts = posts.filter(p => p.user.id === user.id);

  return (
    <div className="container mx-auto max-w-2xl p-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="relative group">
                 <UserAvatar user={user} className="h-28 w-28 border-4 border-background shadow-md" />
                 <Button variant="outline" size="icon" className="absolute bottom-1 right-1 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100">
                    <Camera className="h-4 w-4"/>
                 </Button>
            </div>
            <h1 className="text-3xl font-bold font-headline mt-4">{user.name}</h1>
            <p className="text-muted-foreground">@{user.username}</p>
            
            {user.rating && (
              <div className="flex items-center gap-1 mt-2">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <span className="font-bold">{user.rating.toFixed(1)}</span>
                {user.reviewCount && <span className="text-muted-foreground">({user.reviewCount} reviews)</span>}
              </div>
            )}
          </div>

           <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <AchievementBadge user={user} />
          </div>

          <Separator className="my-6" />

           {user.about && (
            <ProfileSection title="About Me">
                 <p className="text-sm text-muted-foreground">{user.about}</p>
            </ProfileSection>
           )}
          
          <Separator className="my-6" />
          
          {user.skills && user.skills.length > 0 && (
            <ProfileSection title="Skills">
                <div className="flex flex-wrap gap-3">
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
            </ProfileSection>
          )}

          <Separator className="my-6" />

          <ProfileSection title="Details">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.location && <InfoBlock icon={MapPin} label="Location" value={user.location} />}
                {user.memberSince && <InfoBlock icon={Calendar} label="Member Since" value={user.memberSince} />}
                {user.avgResponseTime && <InfoBlock icon={Clock} label="Avg. Response" value={user.avgResponseTime} />}
                {user.lastDelivery && <InfoBlock icon={PackageCheck} label="Last Swap" value={user.lastDelivery} />}
            </div>
          </ProfileSection>

          <Separator className="my-6" />

          <Button variant="outline" className="w-full">
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>

        </CardContent>
      </Card>

      <div className="mt-6">
         <h2 className="text-xl font-bold font-headline mb-4">My Swaps</h2>
        {userPosts.length > 0 ? (
            <div className="flex flex-col gap-4">
              {userPosts.map((post) => <SwapPostCard key={post.id} post={post} />)}
            </div>
        ) : (
          <Card>
            <CardContent className="p-8">
              <p className="text-muted-foreground text-center">You haven't posted any swaps yet.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
