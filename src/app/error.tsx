"use client";
import Link from "next/link";

interface ErrorProps {
  error: {
    message: string;
  };
}

export default function Error({ error }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-6xl font-bold text-red-600 mb-4">
        Something went wrong
      </h1>
      <p className="text-gray-700 mb-6">{error.message}</p>
      <Link
        href="/"
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Go to Homepage
      </Link>
    </div>
  );
}
