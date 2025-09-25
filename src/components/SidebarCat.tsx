import Link from "next/link";
import React from "react";
const categories = [
  { name: "Electronics", path: "/category/electronics" },
  { name: "Jewelery", path: "/category/jewelery" },
  { name: "Men's Clothing", path: "/category/mensclothing" },
  { name: "Women's Clothing", path: "/category/womensclothing" },
];
export default function SidebarCat() {
  return (
    <div className="w-1/4 bg-gray-100 p-6 border-r">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">Categories</h1>
      <ul className="space-y-4">
        {categories.map((cat) => (
          <li key={cat.name}>
            <Link
              href={cat.path}
              className="block w-full text-left p-3 rounded-lg transition bg-white shadow hover:bg-blue-50"
            >
              {cat.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
