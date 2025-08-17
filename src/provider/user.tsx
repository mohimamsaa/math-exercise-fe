"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { PaginationResponse } from "@/model/pagination";
import { User } from "@/model/user";

export const UserContext = createContext<{
  userId: string;
  setUserId: (userId: string) => void;
}>({
  userId: "",
  setUserId: () => {},
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [userId, setUserId] = useState<string>("");

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setUserId(storedUserId);
      return;
    }

    const fetchUser = async () => {
      const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/profile/all", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data: PaginationResponse<User> = await response.json();
      setUserId(data.items[0].id);
      localStorage.setItem("userId", data.items[0].id);
    };

    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ userId, setUserId }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);

  if (!ctx) {
    throw new Error("useUser must be used within a UserProvider");
  }

  return ctx;
};
