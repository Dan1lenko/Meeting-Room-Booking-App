import Link from "next/link";

interface RoomCardProps {
  room: any;
  currentUserId?: string;
}

export const RoomCard = ({ room, currentUserId }: RoomCardProps) => {
  const isOwner = room.ownerId === currentUserId;

  return (
    <Link
      href={`/rooms/${room.id}`}
      className="bg-white p-6 rounded-3xl border-2 border-gray-100 flex justify-between items-center hover:border-blue-500 hover:shadow-xl transition-all group"
    >
      <div>
        <h3 className="text-xl font-black text-black group-hover:text-blue-600 transition-colors uppercase tracking-tight">
          {room.name}
        </h3>
        <p className="text-gray-500 font-bold text-sm">{room.description}</p>
      </div>
      <div className="flex flex-col items-end">
        <span
          className={`text-[10px] px-3 py-1 rounded-full font-black uppercase shadow-sm ${
            isOwner
              ? "bg-blue-100 text-blue-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {isOwner ? "Власник" : "Учасник"}
        </span>
      </div>
    </Link>
  );
};
