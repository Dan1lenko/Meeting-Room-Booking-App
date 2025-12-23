"use client";

import { useState } from "react";
import { useDashboard } from "@/hooks/useDashboard";
import { Navbar } from "@/components/Navbar";
import { RoomCard } from "@/components/RoomCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import toast from "react-hot-toast";

export function DashboardClient() {
  const { rooms, user, loading, createRoom } = useDashboard();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  if (loading)
    return (
      <div className="p-10 text-center font-black text-black tracking-widest uppercase">
        Завантаження...
      </div>
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Будь ласка, введіть назву кімнати");
      return;
    }

    const createPromise = createRoom(name, desc);

    toast.promise(createPromise, {
      loading: "Створення кімнати...",
      success: "Кімната успішно створена!",
      error: (err: any) => err.message || "Не вдалося створити кімнату",
    });

    try {
      await createPromise;
      setName("");
      setDesc("");
    } catch (err) {}
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar userEmail={user?.email} />

      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
        <section className="md:col-span-1">
          <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-lg font-black mb-4 uppercase text-black ">
              Нова кімната
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Назва переговорки"
                placeholder="Напр. Sky Room"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-white text-black"
              />
              <Input
                label="Опис"
                placeholder="Для кого ця кімната?"
                isTextArea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="bg-white text-black"
              />
              <Button fullWidth type="submit">
                Створити
              </Button>
            </form>
          </div>
        </section>

        <section className="md:col-span-2">
          <h2 className="text-2xl font-black mb-6 uppercase text-black ">
            Ваші переговорні
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {rooms.length === 0 ? (
              <div className="bg-gray-50 p-12 rounded-3xl border border-dashed border-gray-200 text-center">
                <p className="text-gray-400 font-bold italic">
                  Ви ще не створили жодної кімнати.
                </p>
              </div>
            ) : (
              rooms.map((room) => (
                <RoomCard key={room.id} room={room} currentUserId={user?.uid} />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
