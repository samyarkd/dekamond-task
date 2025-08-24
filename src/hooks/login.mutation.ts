"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useUser } from "~/store/contexts/user-context";
import type { FetchUserAPI, User } from "~/types";

const fetchRandomUser = async (): Promise<User> => {
  const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }
  const json = (await res.json()) as FetchUserAPI;
  return json.results[0]!;
};

export const useLoginMutation = () => {
  const { setUser } = useUser();
  const router = useRouter();

  return useMutation<User, Error, void>({
    mutationFn: fetchRandomUser,
    onSuccess: (user) => {
      setUser(user);
      router.push("/dashboard");
    },
    onError: (error) => {
      console.error(error);
    },
  });
};
