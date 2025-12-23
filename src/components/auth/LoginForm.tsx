"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import toast from "react-hot-toast";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("З поверненням!");
      router.push("/");
    } catch (err: any) {
      toast.error("Неправильний email або пароль"); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-gray-200 shadow-xl">
        <h2 className="text-3xl font-black text-center mb-8 uppercase tracking-tighter text-black">
          Вхід
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button fullWidth type="submit" className="py-4 text-lg">
            Увійти
          </Button>
        </form>
        <p className="mt-6 text-center font-bold text-gray-500">
          Немає акаунту?{" "}
          <Link href="/register" className="text-blue-600 hover:underline">
            Створити
          </Link>
        </p>
      </div>
    </div>
  );
}
