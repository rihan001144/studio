import { UserAvatar } from "@/components/user-avatar";
import { users } from "@/lib/mock-data";
import { Bell, MessageSquare, Repeat } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const notifications: any[] = []; // Empty notifications for launch

const iconMap = {
    comment: <MessageSquare className="h-5 w-5 text-primary" />,
    swap_request: <Repeat className="h-5 w-5 text-accent" />,
    new_follower: <Bell className="h-5 w-5 text-yellow-500" />
}

export default function NotificationsPage() {
  return (
    <div className="container mx-auto max-w-2xl p-0 md:p-4 h-screen flex flex-col">
       <header className="p-4 border-b">
         <h1 className="text-2xl font-bold font-headline">Notifications</h1>
      </header>
      <div className="flex-1 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map((notification, index) => (
                <div key={index} className="flex items-start gap-4 p-4 border-b hover:bg-secondary">
                    <div className="w-8 flex justify-center">
                        {iconMap[notification.type as keyof typeof iconMap]}
                    </div>
                    <div className="flex-1">
                        <UserAvatar user={notification.user} className="h-8 w-8 mb-2" />
                        <p>
                            <span className="font-semibold">{notification.user.name}</span>
                            <span className="text-muted-foreground"> {notification.text}</span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                    </div>
                </div>
            ))
          ) : (
            <div className="text-center p-8">
                <p className="text-muted-foreground">You have no new notifications.</p>
            </div>
          )}
      </div>
    </div>
  );
}
