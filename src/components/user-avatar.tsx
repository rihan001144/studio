import type { User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { AvatarProps } from '@radix-ui/react-avatar';

// This component can accept either the full User type or a partial one with just name and avatarUrl.
// This makes it more flexible for use with Firebase Auth user objects.
interface UserAvatarProps extends AvatarProps {
  user: Partial<User> & { name: string; avatarUrl: string | null | undefined };
}

export function UserAvatar({ user, className, ...props }: UserAvatarProps) {
  const fallback = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
    : 'U';

  return (
    <Avatar className={cn('h-10 w-10', className)} {...props} data-ai-hint="user avatar">
      <AvatarImage src={user.avatarUrl || undefined} alt={user.name || 'User avatar'} />
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
}
