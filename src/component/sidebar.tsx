import { Home, Settings, User } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  return (
    <nav className="flex flex-col space-y-4 h-[100vh]">
      <Link href="/" className="flex items-center gap-2 hover:text-gray-300 mt-8">
        <Home size={20} /> Home
      </Link>
      <Link
        href="/profile"
        className="flex items-center gap-2 hover:text-gray-300"
      >
        <User size={20} /> Profile
      </Link>
    </nav>
  );
}
