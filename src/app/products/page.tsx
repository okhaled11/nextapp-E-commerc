import ProductCard from "@/components/ProductCard";
import { Suspense } from "react";
import Link from "next/link";
import toast from "react-hot-toast";


export default function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const currentCategory = searchParams.category || "all";

  const categories = [
    { name: "All", value: "all" },
    { name: "Electronics", value: "electronics" },
    { name: "Jewelery", value: "jewelery" },
    { name: "Men's Clothing", value: "men's clothing" },
    { name: "Women's Clothing", value: "women's clothing" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-blue-600 text-center">
        All Products
      </h1>

      <div className="flex flex-wrap gap-3 justify-center mb-6">
        {categories.map((cat) => (
          <Link
            key={cat.value}
            href={
              cat.value === "all"
                ? "/products"
                : `/products?category=${cat.value}`
            }
            className={`px-4 py-2 rounded-full border transition ${
              currentCategory === cat.value
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <Suspense fallback={<p className="text-gray-400 text-center">Loading products...</p>}>
        <ProductCard category={currentCategory} />
      </Suspense>
    </div>
  );
}
