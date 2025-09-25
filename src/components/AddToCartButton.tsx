"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useDispatch();
  const { data: session } = useSession();
  const router = useRouter();

  const handleAddToCart = () => {
    if (!session) {
    
      router.push("/login");
      return;
    }

    dispatch(addToCart({ ...product, quantity: 1 }));
    toast.success("add to cart successful ");
  };

  return (
    <button
      onClick={handleAddToCart}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
    >
      Add to Cart
    </button>
  );
}
