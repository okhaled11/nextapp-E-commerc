"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface LinkButtonProps {
  href: string;
  label: string;
}

export default function LinkButton({ href, label }: LinkButtonProps) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={`hover:text-blue-400 transition ${
        pathname === href ? "font-bold text-blue-600" : ""
      }`}
    >
      {label}
    </Link>
  );
}
