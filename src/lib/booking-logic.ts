import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export const isRoomAvailable = async (
  roomId: string,
  start: Date,
  end: Date,
  excludeBookingId?: string
) => {
  const bookingsRef = collection(db, "bookings");
  const q = query(bookingsRef, where("roomId", "==", roomId));
  const snapshot = await getDocs(q);

  const hasConflict = snapshot.docs.some((doc) => {
    if (excludeBookingId && doc.id === excludeBookingId) return false;
    const data = doc.data();
    const existingStart = data.startTime.toDate();
    const existingEnd = data.endTime.toDate();
    return start < existingEnd && end > existingStart;
  });

  return !hasConflict;
};
