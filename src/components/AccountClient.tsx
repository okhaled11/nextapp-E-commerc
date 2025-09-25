// components/AccountClient.tsx
"use client";

import Image from "next/image";
import { signOut } from "next-auth/react";

interface User {
  name: string;
  email: string;
  avatar: string;
}

export default function AccountClient({ user }: { user: User }) {
  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-2xl p-6 mt-10">
      <div className="flex flex-col items-center text-center">
        <Image
          src={user.avatar}
          alt={user.name}
          width={100}
          height={100}
          className="rounded-full shadow-lg"
        />
        <h2 className="mt-4 text-2xl font-bold">{user.name}</h2>
        <p className="text-gray-600">{user.email}</p>

        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="mt-6 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
