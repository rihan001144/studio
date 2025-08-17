import { UserAvatar } from "@/components/user-avatar";
import { users } from "@/lib/mock-data";
import Link from "next/link";

export default function MessagesPage() {
  return (
    <div className="container mx-auto max-w-2xl p-0 md:p-4 h-screen flex flex-col">
       <header className="p-4 border-b">
         <h1 className="text-2xl font-bold font-headline">Messages</h1>
      </header>
      <div className="flex-1 overflow-y-auto">
        {users.slice(1).map(user => (
          <Link href="#" key={user.id} className="flex items-center gap-4 p-4 border-b hover:bg-secondary">
            <UserAvatar user={user} />
            <div className="flex-1">
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-muted-foreground truncate">
                {user.id === 'u2' ? 'Sounds great, let\'s discuss it further.' : 'Thanks for reaching out!'}
              </p>
            </div>
            <span className="text-xs text-muted-foreground">2d ago</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
