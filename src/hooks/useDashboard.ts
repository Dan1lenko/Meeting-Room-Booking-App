import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";

export function useDashboard() {
  const { user, loading } = useAuth();
  const [rooms, setRooms] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "rooms"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const allRooms = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRooms(
        allRooms.filter(
          (r: any) =>
            r.ownerId === user.uid ||
            r.members?.some((m: any) => m.email === user.email)
        )
      );
    });
  }, [user]);

  const createRoom = async (name: string, description: string) => {
    if (!user) return;
    return await addDoc(collection(db, "rooms"), {
      name,
      description,
      ownerId: user.uid,
      ownerEmail: user.email,
      createdAt: new Date(),
      members: [],
    });
  };

  return { rooms, user, loading, createRoom };
}
