"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import toast from "react-hot-toast";

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadToast = toast.loading("Створюємо акаунт...");
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await updateProfile(userCredential.user, { displayName: name });
      toast.success(`Вітаємо, ${name}! Акаунт створено.`, { id: loadToast });
      router.push("/");
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") {
        toast.error("Цей Email вже використовується", { id: loadToast });
      } else {
        toast.error("Помилка реєстрації. Перевірте дані.", { id: loadToast });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100">
        <h2 className="text-4xl font-black text-center mb-10 uppercase tracking-tighter text-gray-900">
          Реєстрація
        </h2>
        <form onSubmit={handleRegister} className="space-y-5">
          <Input
            label="Ваше ім'я"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="text-gray-900"
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="text-gray-900"
          />
          <Input
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="text-gray-900"
          />
          <Button
            fullWidth
            type="submit"
            className="py-5 text-lg shadow-lg shadow-blue-200"
          >
            Зареєструватися
          </Button>
        </form>
        <p className="mt-8 text-center font-bold text-gray-400 uppercase text-xs tracking-widest">
          Вже є акаунт?{" "}
          <Link href="/login" className="text-blue-600 hover:underline ml-1">
            Увійти
          </Link>
        </p>
      </div>
    </div>
  );
}
