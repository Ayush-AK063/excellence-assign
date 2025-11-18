"use client";

import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default function Protected({ children }) {
  const user = getUser();

  if (!user) {
    redirect("/login");
    return null;
  }

  return children;
}
