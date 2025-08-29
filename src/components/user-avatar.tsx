import type { User } from '@/lib/types';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { AvatarProps } from '@radix-ui/react-avatar';

interface UserAvatarProps extends AvatarProps {
  user: Partial<User> & { name: string; avatarUrl?: string | null };
}

export function UserAvatar({ user, className, ...props }: UserAvatarProps) {
  const fallback = user.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((n) => n[0])
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <Avatar className={cn('h-10 w-10 transition-transform hover:scale-105', className)} {...props}>
      {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
}
