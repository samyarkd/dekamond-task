"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";
import z from "zod";
import type { User } from "~/types";

interface UserContextType {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

const validateUser = z.object({
  name: z.object({
    first: z.string(),
  }),
});

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUserState] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const setUser = (user: User) => {
    localStorage.setItem("user", JSON.stringify(user));
    setUserState(user);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUserState(null);
    router.push("/auth");
  };

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        const data = JSON.parse(stored) as User;
        // basic local storage validation
        validateUser.parse(data);
        setUserState(data);
      } catch {
        localStorage.removeItem("user");
      }
    } else if (pathname !== "/auth") {
      router.replace("/auth");
    }
  }, [pathname, router]);

  if (!user && pathname !== "/auth") {
    return null;
  }

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
};
