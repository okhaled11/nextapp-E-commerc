import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating: { rate: number; count: number };
}

export default async function ProductCard({ category }: { category: string }) {
  const url =
    category === "all"
      ? "https://fakestoreapi.com/products"
      : `https://fakestoreapi.com/products/category/${category}`;

  // ❗️ ده promise، فـ Suspense يقدر يستنى عليه
  const res = await fetch(url, { next: { revalidate: 15 } });
  const products: Product[] = await res.json();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Link key={product.id} href={`/products/${product.id}`}>
          <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition cursor-pointer">
            <Image
              src={product.image}
              alt={product.title}
              width={200}
              height={200}
              className="h-40 object-contain mx-auto"
            />
            <h2 className="mt-2 font-semibold line-clamp-1">{product.title}</h2>
            <p className="text-green-600 font-bold">${product.price}</p>
            <p className="text-yellow-500">{product.rating.rate} ⭐</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
