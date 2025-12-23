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
      const bData = snip.docs.map((d) => ({ id: d.id, ...d.data() })) as any[];
      const sorted = bData.sort(
        (a, b) =>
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
    if (!user) return;
    const startTime = new Date(`${date}T${start}`);
    const endTime = new Date(`${date}T${end}`);

    const available = await isRoomAvailable(roomId, startTime, endTime);
    if (!available) throw new Error("Цей час уже зайнятий!");

    await addDoc(collection(db, "bookings"), {
      roomId,
      userId: user.uid,
      userName: user.displayName || user.email, 
      startTime,
      endTime,
      description: desc,
    });
  };

  const saveBooking = async (id: string, editStates: any) => {
    const start = new Date(`${editStates.date}T${editStates.start}`);
    const end = new Date(`${editStates.date}T${editStates.end}`);
    await updateDoc(doc(db, "bookings", id), {
      startTime: start,
      endTime: end,
      description: editStates.desc,
    });
  };

  const deleteBooking = async (id: string) => {
    if (confirm("Видалити це бронювання?")) {
      await deleteDoc(doc(db, "bookings", id));
    }
  };

  const deleteRoom = async () => {
    if (confirm("Видалити цю кімнату?")) {
      await deleteDoc(doc(db, "rooms", roomId));
      router.push("/");
    }
  };

  const addMember = async (email: string) => {
    if (!email.trim()) return;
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
