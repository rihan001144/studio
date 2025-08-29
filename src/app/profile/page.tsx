
'use client';

import { UserAvatar } from '@/components/user-avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { SwapPostCard } from '@/components/swap-post';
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
  Edit,
  Save,
  X,
  PlusCircle,
  Trash2,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { User as MockUser, SwapPost } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/components/auth-provider';
import { Skeleton } from '@/components/ui/skeleton';
import { updateProfile, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { generateProfile } from '@/ai/flows/generate-profile-flow';
import { useAppContext } from '@/context/app-context';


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

const AchievementBadge = ({ user }: { user: MockUser }) => {
    const achievement = getAchievement(user.swapCount || 0);
    const Icon = achievement.icon;
    return (
        <Badge variant="secondary" className={cn("border", achievement.color, achievement.borderColor)}>
            <Icon className="h-4 w-4 mr-1" /> {achievement.name}
        </Badge>
    );
};

// Create a default user structure for new users
const createNewUser = (authUser: any): MockUser => ({
  id: authUser.uid,
  username: authUser.email?.split('@')[0] || `user${authUser.uid.substring(0, 5)}`,
  name: authUser.displayName || 'New User',
  avatarUrl: authUser.photoURL || '',
  rating: 0,
  reviewCount: 0,
  swapCount: 0,
  skills: [],
  location: '',
  memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  avgResponseTime: 'N/A',
  lastDelivery: 'N/A',
  about: 'Welcome to Swap Connect! Tell us a bit about yourself.'
});

export default function MyProfilePage() {
  const { user: authUser, loading } = useAuth();
  const { posts } = useAppContext();
  const [currentUser, setCurrentUser] = useState<MockUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<MockUser | null>(null);
  const [newSkill, setNewSkill] = useState('');
  const [userPosts, setUserPosts] = useState<SwapPost[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  
  useEffect(() => {
    if (authUser) {
      // In a real app, you would fetch the user profile from Firestore.
      // For now, we'll create a new profile based on the auth user.
      const userProfile = createNewUser(authUser);
      setCurrentUser(userProfile);
      setEditedUser(userProfile);
      
      // Filter global posts to get user's posts
      const myPosts = posts.filter(p => p.user.id === authUser.uid);
      setUserPosts(myPosts);
    }
  }, [authUser, posts]);
  
  const handleEditToggle = async () => {
    if (isEditing && editedUser && authUser) {
        try {
            await updateProfile(authUser, {
                displayName: editedUser.name,
                // photoURL: editedUser.avatarUrl, // You would handle avatar uploads separately
            });

            // In a real app, you would save the entire `editedUser` object to Firestore.
            setCurrentUser(editedUser);
            
            toast({
                title: 'Profile Updated!',
                description: 'Your changes have been saved successfully.',
            });
        } catch (error) {
             toast({
                variant: 'destructive',
                title: 'Update Failed',
                description: 'Could not update your profile.',
            });
        }
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
      setEditedUser(currentUser);
      setIsEditing(false);
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      if (editedUser) {
        setEditedUser(prev => ({ ...prev!, [name]: value }));
      }
  }

  const handleAddSkill = () => {
    if (newSkill.trim() && editedUser && !editedUser.skills?.some(s => s.name.toLowerCase() === newSkill.trim().toLowerCase())) {
        const updatedSkills = [...(editedUser.skills || []), { name: newSkill.trim() }];
        setEditedUser(prev => ({...prev!, skills: updatedSkills}));
        setNewSkill('');
    }
  }

  const handleRemoveSkill = (skillName: string) => {
    if (editedUser) {
        const updatedSkills = editedUser.skills?.filter(s => s.name !== skillName);
        setEditedUser(prev => ({...prev!, skills: updatedSkills}));
    }
  }

  const handleGenerateProfile = async () => {
    if (!editedUser) return;
    setIsGenerating(true);
    try {
      const result = await generateProfile({
        name: editedUser.name,
        skills: editedUser.skills?.map(s => s.name) || [],
        needs: 'new opportunities to collaborate and swap skills.',
      });
      if (result.profileDescription && editedUser) {
        setEditedUser(prev => ({ ...prev!, about: result.profileDescription }));
        toast({
            title: 'About Me Generated!',
            description: 'The AI has written a new bio for you.'
        });
      }
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate a profile description.',
      });
    } finally {
      setIsGenerating(false);
    }
  };


  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/login');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'Could not log you out. Please try again.',
      });
    }
  };

  if (loading || !currentUser || !editedUser) {
    return (
        <div className="container mx-auto max-w-2xl p-4">
            <Card>
                <CardContent className="p-6 flex flex-col items-center">
                    <Skeleton className="h-28 w-28 rounded-full" />
                    <Skeleton className="h-8 w-48 mt-4" />
                    <Skeleton className="h-4 w-32 mt-2" />
                </CardContent>
            </Card>
        </div>
    );
  }

  const displayUser = isEditing ? editedUser : currentUser;

  return (
    <div className="container mx-auto max-w-2xl p-4">
      <Card className="overflow-hidden">
        <CardContent className="p-6 relative">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-4 right-4 text-primary hover:text-primary"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            <span className="sr-only">Logout</span>
          </Button>

          <div className="flex flex-col items-center text-center">
            <UserAvatar user={displayUser} className="h-28 w-28 border-4 border-background shadow-md text-4xl" />
            
            {isEditing ? (
                 <Input 
                    name="name"
                    className="text-3xl font-bold font-headline mt-4 text-center h-12" 
                    value={editedUser.name}
                    onChange={handleInputChange}
                />
            ) : (
                <h1 className="text-3xl font-bold font-headline mt-4">{currentUser.name}</h1>
            )}
             {isEditing ? (
                <div className='flex items-center mt-1'>
                    <span className="text-muted-foreground text-lg">@</span>
                    <Input 
                        name="username"
                        className="text-muted-foreground text-lg h-8 border-0 shadow-none focus-visible:ring-1"
                        value={editedUser.username}
                        onChange={handleInputChange}
                    />
                </div>
            ) : (
                <p className="text-muted-foreground">@{currentUser.username}</p>
            )}
            
            <div className="flex items-center gap-4 mt-2">
                {currentUser.rating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold">{currentUser.rating.toFixed(1)}</span>
                    {currentUser.reviewCount > 0 && <span className="text-muted-foreground">({currentUser.reviewCount} reviews)</span>}
                  </div>
                )}
                 {currentUser.swapCount > 0 && (
                     <div className="flex items-center gap-1">
                        <Repeat className="h-5 w-5 text-primary" />
                        <span className="font-bold">{currentUser.swapCount}</span>
                        <span className="text-muted-foreground">swaps</span>
                    </div>
                )}
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
             <Button size="lg" className="flex-1" onClick={handleEditToggle}>
                {isEditing ? <Save className="mr-2 h-5 w-5" /> : <Edit className="mr-2 h-5 w-5" />}
                {isEditing ? 'Save Changes' : 'Edit Your Profile'}
             </Button>
             {isEditing && (
                 <Button size="lg" variant="outline" onClick={handleCancel}>
                     <X className="mr-2 h-5 w-5" /> Cancel
                 </Button>
             )}
          </div>
          
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <AchievementBadge user={currentUser} />
          </div>
          
           <>
              <Separator className="my-6" />
              <div>
                <h2 className="text-lg font-semibold font-headline mb-3 text-center">Skills</h2>
                {isEditing ? (
                     <div className="flex flex-col gap-4">
                        <div className="flex gap-2">
                           <Input 
                                placeholder="Add a new skill"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                           />
                           <Button onClick={handleAddSkill}><PlusCircle className="mr-2 h-4 w-4" /> Add</Button>
                        </div>
                        <div className="flex flex-wrap gap-3 justify-center">
                          {editedUser.skills?.map((skill, index) => (
                              <Badge key={index} variant="secondary" className="text-base py-1 pr-1">
                                {skill.name}
                                <button onClick={() => handleRemoveSkill(skill.name)} className="ml-2 rounded-full hover:bg-destructive/20 p-0.5">
                                    <X className="h-3 w-3" />
                                </button>
                              </Badge>
                          ))}
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-3 justify-center">
                      {currentUser.skills && currentUser.skills.length > 0 ? (
                        currentUser.skills.map((skill, index) => {
                            const IconComponent = skill.icon ? iconMap[skill.icon as IconName] : null;
                            return (
                            <div key={index} className="flex flex-col items-center gap-2 p-3 rounded-lg border w-24">
                                {IconComponent && <IconComponent className="h-6 w-6 text-primary" />}
                                <span className="text-xs text-center">{skill.name}</span>
                            </div>
                            );
                        })
                      ) : (
                          <p className="text-sm text-muted-foreground">No skills added yet. Click 'Edit Your Profile' to add some!</p>
                      )}
                    </div>
                )}
              </div>
            </>
          

          <Separator className="my-6" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             {isEditing ? (
                <div className="flex items-center text-sm">
                    <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="font-semibold">Location:</span>
                    <Input 
                        name="location"
                        className="ml-2 h-8"
                        value={editedUser.location || ''}
                        onChange={handleInputChange}
                    />
                </div>
            ) : (
                currentUser.location && <InfoBlock icon={MapPin} label="Location" value={currentUser.location} />
            )}
            {currentUser.memberSince && <InfoBlock icon={Calendar} label="Member Since" value={currentUser.memberSince} />}
            {currentUser.avgResponseTime && <InfoBlock icon={Clock} label="Avg. Response" value={currentUser.avgResponseTime} />}
            {currentUser.lastDelivery && <InfoBlock icon={PackageCheck} label="Last Swap" value={currentUser.lastDelivery} />}
          </div>
          
           {(currentUser.about || isEditing) && (
            <>
              <Separator className="my-6" />
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold font-headline">About Me</h2>
                  {isEditing && (
                    <Button variant="outline" size="sm" onClick={handleGenerateProfile} disabled={isGenerating}>
                      <Sparkles className={cn("mr-2 h-4 w-4", isGenerating && "animate-spin")} />
                      {isGenerating ? 'Generating...' : 'Generate with AI'}
                    </Button>
                  )}
                </div>
                {isEditing ? (
                    <Textarea 
                        name="about"
                        className="text-sm text-muted-foreground"
                        value={editedUser.about || ''}
                        onChange={handleInputChange}
                        rows={5}
                        placeholder="Tell everyone a little bit about yourself and your skills."
                    />
                ) : (
                    <p className="text-sm text-muted-foreground">
                        {currentUser.about}
                    </p>
                )}
              </div>
            </>
           )}
        </CardContent>
      </Card>

      <div className="mt-6">
         <h2 className="text-xl font-bold font-headline mb-4">Your Swaps</h2>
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
