import type { User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { AvatarProps } from '@radix-ui/react-avatar';

interface UserAvatarProps extends AvatarProps {
  user: User;
}

export function UserAvatar({ user, className, ...props }: UserAvatarProps) {
  const fallback = user.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <Avatar className={cn('h-10 w-10', className)} {...props} data-ai-hint="user avatar">
      <AvatarImage src={user.avatarUrl} alt={user.name} />
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
}
