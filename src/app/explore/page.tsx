import { Card, CardContent } from "@/components/ui/card";

export default function ExplorePage() {
  return (
    <div className="container mx-auto max-w-2xl p-4">
      <header className="py-4">
        <h1 className="text-2xl font-bold font-headline">Explore</h1>
      </header>
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Welcome to the Explore Page!</p>
          <p className="text-muted-foreground">New content coming soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
