"use client";

import * as React from "react";
import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";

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

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}

export default function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ✅ نفك الـ Promise بتاع params
  const { id } = React.use(params);

  const [product, setProduct] = React.useState<Product | null>(null);

  React.useEffect(() => {
    getProduct(id).then(setProduct);
  }, [id]);

  if (!product) return <p className="text-center">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow">
      <div className="flex flex-col md:flex-row gap-8">
        <Image
          src={product.image}
          alt={product.title}
          width={300}
          height={300}
          className="mx-auto md:mx-0 object-contain rounded"
        />

        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <p className="text-gray-500 mb-4">{product.description}</p>
          <p className="text-lg font-semibold mb-2">${product.price}</p>
          <p className="text-yellow-500 mb-2">
            {product.rating.rate} ⭐ ({product.rating.count} reviews)
          </p>
          <p className="text-sm bg-gray-200 px-2 py-1 rounded mb-4 w-fit">
            {product.category}
          </p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
