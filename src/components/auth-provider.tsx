
"use client";

import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useState, useEffect, createContext, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Skeleton } from "./ui/skeleton";

const AuthContext = createContext<{ user: User | null; loading: boolean }>({
  user: null,
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // We are commenting out the auth guard to allow access to the app without logging in.
    // if (loading) return;
    // const isAuthPage =
    //   pathname === "/login" ||
    //   pathname === "/signup" ||
    //   pathname === "/forgot-password";
    // if (user && isAuthPage) {
    //   router.push("/");
    // } else if (!user && !isAuthPage) {
    //   router.push("/login");
    // }
  }, [user, loading, pathname, router]);

  // When auth is bypassed, we can just show the children directly without a loading skeleton.
  // if (loading) {
  //    return (
  //     <div className="flex min-h-screen items-center justify-center">
  //       <div className="w-full max-w-sm space-y-4">
  //           <Skeleton className="h-10 w-full" />
  //           <Skeleton className="h-10 w-full" />
  //           <Skeleton className="h-10 w-full" />
  //       </div>
  //     </div>
  //   );
  // }

  return <AuthContext.Provider value={{ user, loading: false }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
