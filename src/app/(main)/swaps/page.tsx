import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { users } from "@/lib/mock-data";
import { UserAvatar } from "@/components/user-avatar";

const SwapRequest = ({ user, type }: { user: typeof users[0], type: 'incoming' | 'outgoing' }) => (
  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary">
    <div className="flex items-center gap-3">
      <UserAvatar user={user} />
      <div>
        <p className="font-semibold">{user.name}</p>
        <p className="text-sm text-muted-foreground">Wants: Web Dev / Offers: Logo Design</p>
      </div>
    </div>
    {type === 'incoming' && (
      <div className="flex gap-2">
        <Button size="sm" variant="outline">Decline</Button>
        <Button size="sm">Accept</Button>
      </div>
    )}
    {type === 'outgoing' && (
      <Button size="sm" variant="outline">Cancel Request</Button>
    )}
  </div>
);


export default function SwapsPage() {
  return (
    <div className="container mx-auto max-w-2xl p-0 md:p-4">
       <header className="p-4 border-b">
         <h1 className="text-2xl font-bold font-headline">Swap Requests</h1>
      </header>
      <Tabs defaultValue="incoming" className="w-full">
        <TabsList className="grid w-full grid-cols-3 rounded-none border-b">
          <TabsTrigger value="incoming">Incoming</TabsTrigger>
          <TabsTrigger value="outgoing">Outgoing</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="incoming" className="p-4">
          <div className="space-y-2">
            <SwapRequest user={users[1]} type="incoming" />
            <SwapRequest user={users[3]} type="incoming" />
          </div>
        </TabsContent>
        <TabsContent value="outgoing" className="p-4">
           <div className="space-y-2">
            <SwapRequest user={users[2]} type="outgoing" />
          </div>
        </TabsContent>
        <TabsContent value="completed" className="p-4">
          <p className="text-muted-foreground text-center py-8">No completed swaps yet.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
