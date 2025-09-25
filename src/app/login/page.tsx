"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";
import toast from "react-hot-toast";

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    try {
      await signIn("google", { callbackUrl: "/products" });
      toast.success("Login successful 🎉");
    } catch (error) {
      toast.error("Login failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-white to-blue-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">

        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back 👋</h1>
        <p className="text-gray-500 mb-6">
          Sign in to continue to <span className="font-semibold">E-commerce</span>
        </p>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white px-4 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          <Image src="/google.png" alt="Google" width={24} height={24} />
          <span className="font-medium">Sign in with Google</span>
        </button>
        <div className="my-6 flex items-center">
          <hr className="flex-1 border-gray-300" />
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <hr className="flex-1 border-gray-300" />
        </div>
        <button
          onClick={() => {
            toast("Continue as Guest ");
            window.location.href = "/products";
          }}
          className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-200 transition"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
