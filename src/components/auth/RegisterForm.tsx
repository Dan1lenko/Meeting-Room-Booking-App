"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await updateProfile(userCredential.user, { displayName: name });
      router.push("/");
    } catch (err) {
      alert("Помилка реєстрації.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-gray-200 shadow-xl">
        <h2 className="text-3xl font-black text-center mb-8 uppercase tracking-tighter text-black">
          Реєстрація
        </h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Ваше ім'я"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
            Зареєструватися
          </Button>
        </form>
        <p className="mt-6 text-center font-bold text-gray-500">
          Вже є акаунт?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Увійти
          </Link>
        </p>
      </div>
    </div>
  );
}
