"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useRoom } from "@/hooks/useRoom";
import { Navbar } from "@/components/Navbar";
import { BookingCard } from "@/components/BookingCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import toast from "react-hot-toast";

export function RoomClient({ roomId }: { roomId: string }) {
  const { user } = useAuth();
  const router = useRouter();

  const {
    room,
    bookings,
    addBooking,
    saveBooking,
    deleteBooking,
    deleteRoom,
    addMember,
  } = useRoom(roomId, user);

  const [bDate, setBDate] = useState("");
  const [bStart, setBStart] = useState("");
  const [bEnd, setBEnd] = useState("");
  const [bDesc, setBDesc] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStates, setEditStates] = useState({
    date: "",
    start: "",
    end: "",
    desc: "",
  });

  if (!room)
    return (
      <div className="p-10 text-center font-black text-black tracking-widest uppercase">
        Завантаження...
      </div>
    );

  const isAdmin = room.ownerId === user?.uid;

  const onEditClick = (b: any) => {
    const start = b.startTime.toDate();
    const end = b.endTime.toDate();
    setEditingId(b.id);
    setEditStates({
      date: start.toISOString().split("T")[0],
      start: start.toTimeString().slice(0, 5),
      end: end.toTimeString().slice(0, 5),
      desc: b.description || "",
    });
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addBooking(bDate, bStart, bEnd, bDesc);
      toast.success("Успішно заброньовано!");
      setBDesc("");
    } catch (err: any) {
      toast.error(err.message || "Помилка при бронюванні");
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addMember(inviteEmail);
      setInviteEmail("");
      toast.success("Колегу додано до списку доступу");
    } catch (err: any) {
      toast.error("Не вдалося додати учасника");
    }
  };

  const onSaveBooking = async (id: string) => {
    try {
      await saveBooking(id, editStates);
      setEditingId(null);
      toast.success("Зміни збережено");
    } catch (err) {
      toast.error("Не вдалося оновити бронювання");
    }
  };

  const onDeleteBooking = async (id: string) => {
    if (confirm("Ви впевнені, що хочете видалити це бронювання?")) {
      try {
        await deleteBooking(id);
        toast.success("Бронювання видалено");
      } catch (err) {
        toast.error("Помилка при видаленні");
      }
    }
  };

  const handleDeleteRoom = async () => {
    if (
      confirm("Ви впевнені? Це видалить кімнату та ВСІ записи зустрічей у ній.")
    ) {
      const loadToast = toast.loading("Очищення даних та видалення...");
      try {
        await deleteRoom();
        toast.success("Кімнату та всі її дані видалено успішно! ✨", {
          id: loadToast,
        });

        setTimeout(() => {
          router.push("/");
        }, 1200);
      } catch (err: any) {
        toast.error(err.message, { id: loadToast });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userEmail={user?.email} />

      <div className="max-w-6xl mx-auto p-6">
        <Button
          variant="secondary"
          onClick={() => router.push("/")}
          className="mb-6"
        >
          ← НАЗАД ДО СПИСКУ
        </Button>

        <div className="bg-white p-8 rounded-3xl border border-gray-200 mb-8 flex justify-between items-center shadow-sm">
          <div>
            <h1 className="text-4xl font-black uppercase text-black tracking-tighter">
              {room.name}
            </h1>
            <p className="text-gray-500 font-bold mt-1">{room.description}</p>
          </div>
          {isAdmin && (
            <Button variant="danger" onClick={handleDeleteRoom}>
              ВИДАЛИТИ КІМНАТУ
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <aside className="space-y-6">
            <section className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-black mb-4 uppercase text-black">
                Забронювати
              </h3>
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <Input
                  label="Дата"
                  type="date"
                  value={bDate}
                  onChange={(e) => setBDate(e.target.value)}
                  required
                  className="bg-white text-black"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    label="З"
                    type="time"
                    value={bStart}
                    onChange={(e) => setBStart(e.target.value)}
                    required
                    className="bg-white text-black"
                  />
                  <Input
                    label="До"
                    type="time"
                    value={bEnd}
                    onChange={(e) => setBEnd(e.target.value)}
                    required
                    className="bg-white text-black"
                  />
                </div>
                <Input
                  label="Мета зустрічі"
                  value={bDesc}
                  onChange={(e) => setBDesc(e.target.value)}
                  className="bg-white text-black"
                />
                <Button fullWidth type="submit">
                  Підтвердити
                </Button>
              </form>
            </section>

            {isAdmin && (
              <section className="bg-blue-50 p-6 rounded-3xl border border-blue-100 shadow-sm">
                <h3 className="text-lg font-black text-blue-900 mb-1 uppercase">
                  Доступ колегам
                </h3>
                <form onSubmit={handleAddMember} className="space-y-2 mt-4">
                  <Input
                    type="email"
                    placeholder="colleague@company.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    required
                    className="bg-white border-blue-200 text-gray-900"
                  />
                  <Button fullWidth type="submit">
                    Надати доступ
                  </Button>
                </form>
                {room.members?.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-blue-200 space-y-2">
                    {room.members.map((m: any, idx: number) => (
                      <div
                        key={idx}
                        className="bg-white p-2 rounded-xl border border-blue-100 flex justify-between items-center text-black font-bold text-xs px-3"
                      >
                        {m.email}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </aside>

          <section className="lg:col-span-2 space-y-4">
            <h3 className="text-2xl font-black mb-4 uppercase text-black tracking-tighter">
              Графік бронювань
            </h3>

            {bookings.length === 0 ? (
              <div className="bg-white p-20 rounded-3xl border border-dashed border-gray-300 text-center text-gray-400 font-bold italic">
                На цю кімнату ще немає записів
              </div>
            ) : (
              bookings.map((b) => (
                <BookingCard
                  key={b.id}
                  booking={b}
                  isEditing={editingId === b.id}
                  isAdminOrAuthor={user?.uid === b.userId || isAdmin}
                  editStates={editStates}
                  setEditStates={setEditStates}
                  onEditClick={onEditClick}
                  onCancelEdit={() => setEditingId(null)}
                  onSave={onSaveBooking}
                  onDelete={onDeleteBooking}
                />
              ))
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
