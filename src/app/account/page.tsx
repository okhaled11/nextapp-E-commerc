// app/account/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/nextAuth";
import AccountClient from "../../components/AccountClient";

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-xl font-bold">You need to login first</h2>
        <a
          href="/login"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Go to Login
        </a>
      </div>
    );
  }

  const user = {
    name: session.user?.name || "Unknown User",
    email: session.user?.email || "No Email",
    avatar: session.user?.image || "https://i.pravatar.cc/150?img=2",
  };

  return <AccountClient user={user} />;
}
