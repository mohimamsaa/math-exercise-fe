import { Home, Settings, User } from "lucide-react";
import Link from "next/link";

export default function FooterBar() {
  return (
    <nav className="flex justify-around bg-white text-black p-3 rounded-t-2xl shadow-lg">
      <Link href="/" className="flex flex-col items-center">
        <Home size={22} />
        <span className="text-xs">Home</span>
      </Link>
      <Link href="/profile" className="flex flex-col items-center">
        <User size={22} />
        <span className="text-xs">Profile</span>
      </Link>
    </nav>
  );
}
