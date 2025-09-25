"use client";

import { useState } from "react";

export default function CategoriesPage() {
  const categories = [
    { name: "Electronics", path: "/category/electronics" },
    { name: "Jewelery", path: "/category/jewelery" },
    { name: "Men's Clothing", path: "/category/mensclothing" },
    { name: "Women's Clothing", path: "/category/womensclothing" },
  ];

  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex h-screen">
      
      <p className="text-gray-500">Please select a category from the left.</p>
    </div>
  );
}
