"use client";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

interface NavbarProps {
  userEmail?: string | null;
}

export const Navbar = ({ userEmail }: NavbarProps) => {
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <nav className="bg-gray-50 border-b p-4 flex justify-between items-center px-8 shadow-sm">
      <h1
        className="text-xl font-black text-blue-600 tracking-tighter cursor-pointer"
        onClick={() => router.push("/")}
      >
        MEETING ROOMS
      </h1>
      <div className="flex items-center gap-4">
        <span className="text-sm font-bold text-gray-900">{userEmail}</span>
        <button
          onClick={handleSignOut}
          className="text-sm text-red-600 font-black hover:underline uppercase"
        >
          Вийти
        </button>
      </div>
    </nav>
  );
};
