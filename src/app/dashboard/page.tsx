"use client";

import React from "react";
import Button from "~/components/ui/button";
import { useUser } from "~/store/contexts/user-context";

export default function Dashboard() {
  const { user, logout } = useUser();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Welcome, {user?.name.first}!</h1>
      <Button onClick={logout}>Logout</Button>
    </main>
  );
}
