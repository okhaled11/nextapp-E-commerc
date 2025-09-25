"use client";


import SidebarCat from "@/components/SidebarCat";
import { Suspense } from "react";

export default function CategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <SidebarCat />
      <Suspense fallback={<span className="animate-pulse mx-auto">Loading..</span>}>
        <div className="flex-1 p-8">{children}</div>
      </Suspense>
    </div>
  );
}
