import Image from "next/image";
import Link from "next/link";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export default async function Womensclothing() {
  const res = await fetch(
    "https://fakestoreapi.com/products/category/women's clothing",
    { cache: "no-store" }
  );
  const products: Product[] = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-600 text-center">
        {"women's clothing"}{" "}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="bg-white rounded-xl shadow-md hover:shadow-lg p-4 transition block"
          >
            <Image
              src={product.image}
              alt={product.title}
              width={200}
              height={200}
              className="w-full h-40 object-contain mb-4"
            />
            <h2 className="font-semibold text-lg line-clamp-1 text-gray-800">
              {product.title}
            </h2>
            <p className="text-gray-500 mt-1">${product.price}</p>
            <p className="text-yellow-500 text-sm mt-1">
              {product.rating.rate} ⭐ ({product.rating.count})
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
