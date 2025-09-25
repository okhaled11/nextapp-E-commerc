import LinkButton from "./LinkButton";

export default function Navbar() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/category", label: "Categories" },
    { href: "/cart", label: "cart" },
    { href: "/account", label: "account" },
  ];

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between gap-6">
      <h2>Logo</h2>
      <div className="flex gap-4">
        {links.map((link) => (
          <LinkButton key={link.href} href={link.href} label={link.label} />
        ))}
      </div>
    </nav>
  );
}
