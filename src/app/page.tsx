import Link from "next/link";

export default function HomePage() {
  return (
    <section className="h-50vh flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-300 to-blue-600 ">
     
      <h1 className="text-5xl md:text-6xl font-extrabold text-white  mb-6 text-center">
        Welcome to Our E-Commerce
      </h1>

      
      <p className="text-lg md:text-xl text-gray-700 mb-8 text-center max-w-2xl">
        Discover all your favorite products in one place, with amazing deals and fast delivery.
      </p>

      <Link
        href="/products"
        className="px-8 py-3 rounded-2xl bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition"
      >
        Shop Now
      </Link>
    </section>
  );
}
