"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import {
  doc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  addDoc,
  arrayUnion,
  writeBatch,
  getDocs,
} from "firebase/firestore";
import { isRoomAvailable } from "@/lib/booking-logic";

export function useRoom(roomId: string, user: any) {
  const [room, setRoom] = useState<any>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!roomId) return;

    const unsubRoom = onSnapshot(doc(db, "rooms", roomId), (snip) => {
      if (snip.exists()) setRoom({ id: snip.id, ...snip.data() });
    });

    const q = query(collection(db, "bookings"), where("roomId", "==", roomId));
    const unsubBookings = onSnapshot(q, (snip) => {
      const bData = snip.docs.map((d) => ({ id: d.id, ...d.data() }));
      const sorted = bData.sort(
        (a: any, b: any) =>
          a.startTime.toDate().getTime() - b.startTime.toDate().getTime()
      );
      setBookings(sorted);
    });

    return () => {
      unsubRoom();
      unsubBookings();
    };
  }, [roomId]);

  const addBooking = async (
    date: string,
    start: string,
    end: string,
    desc: string
  ) => {
    if (!user) throw new Error("Ви повинні бути авторизовані");
    if (!date || !start || !end)
      throw new Error("Будь ласка, заповніть усі поля часу");

    const startTime = new Date(`${date}T${start}`);
    const endTime = new Date(`${date}T${end}`);
    const now = new Date();

    if (startTime < now) throw new Error("Не можна бронювати час у минулому");
    if (startTime >= endTime)
      throw new Error("Час завершення має бути пізнішим за початок");

    const available = await isRoomAvailable(roomId, startTime, endTime);
    if (!available) throw new Error("Цей час уже зайнятий іншою зустріччю");

    try {
      await addDoc(collection(db, "bookings"), {
        roomId,
        userId: user.uid,
        userName: user.displayName || user.email,
        startTime,
        endTime,
        description: desc || "Без теми",
      });
    } catch (e: any) {
      if (e.code === "permission-denied")
        throw new Error("У вас немає прав для запису в цю кімнату");
      throw new Error("Помилка бази даних. Спробуйте пізніше");
    }
  };

  const saveBooking = async (id: string, editStates: any) => {
    const start = new Date(`${editStates.date}T${editStates.start}`);
    const end = new Date(`${editStates.date}T${editStates.end}`);

    if (start >= end)
      throw new Error("Час завершення має бути пізнішим за початок");

    await updateDoc(doc(db, "bookings", id), {
      startTime: start,
      endTime: end,
      description: editStates.desc,
    });
  };

  const deleteBooking = async (id: string) => {
    await deleteDoc(doc(db, "bookings", id));
  };

  const deleteRoom = async () => {
    try {
      const batch = writeBatch(db);

      const q = query(
        collection(db, "bookings"),
        where("roomId", "==", roomId)
      );
      const snapshot = await getDocs(q);

      snapshot.forEach((bookingDoc) => {
        batch.delete(bookingDoc.ref);
      });

      batch.delete(doc(db, "rooms", roomId));

      await batch.commit();
    } catch (e) {
      console.error(e);
      throw new Error("Не вдалося видалити кімнату та її дані");
    }
  };

  const addMember = async (email: string) => {
    if (!email.trim()) throw new Error("Введіть коректний email");

    await updateDoc(doc(db, "rooms", roomId), {
      members: arrayUnion({ email: email.toLowerCase().trim(), role: "user" }),
    });
  };

  return {
    room,
    bookings,
    addBooking,
    saveBooking,
    deleteBooking,
    deleteRoom,
    addMember,
  };
}
