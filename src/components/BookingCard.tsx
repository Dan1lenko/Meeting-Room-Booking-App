"use client";

import { Input } from "./ui/Input";

interface BookingCardProps {
  booking: any;
  isEditing: boolean;
  isAdminOrAuthor: boolean;
  editStates: any;
  onEditClick: (b: any) => void;
  onCancelEdit: () => void;
  onSave: (id: string) => void;
  onDelete: (id: string) => void;
  setEditStates: (data: any) => void;
}

export const BookingCard = ({
  booking,
  isEditing,
  isAdminOrAuthor,
  editStates,
  onEditClick,
  onCancelEdit,
  onSave,
  onDelete,
  setEditStates,
}: BookingCardProps) => {
  if (isEditing) {
    return (
      <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-400 shadow-inner space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Дата"
            type="date"
            value={editStates.date}
            onChange={(e) =>
              setEditStates({ ...editStates, date: e.target.value })
            }
            className="bg-white"
          />
          <Input
            label="Початок"
            type="time"
            value={editStates.start}
            onChange={(e) =>
              setEditStates({ ...editStates, start: e.target.value })
            }
            className="bg-white"
          />
          <Input
            label="Кінець"
            type="time"
            value={editStates.end}
            onChange={(e) =>
              setEditStates({ ...editStates, end: e.target.value })
            }
            className="bg-white"
          />
        </div>

        <Input
          label="Тема зустрічі"
          type="text"
          placeholder="Введіть нову тему..."
          value={editStates.desc}
          onChange={(e) =>
            setEditStates({ ...editStates, desc: e.target.value })
          }
          className="bg-white"
        />

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => onSave(booking.id)}
            className="bg-green-600 text-white px-6 py-2 rounded-xl font-black text-xs uppercase hover:bg-green-700 transition-all active:scale-95"
          >
            Зберегти
          </button>
          <button
            onClick={onCancelEdit}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-xl font-black text-xs uppercase hover:bg-gray-400 transition-all active:scale-95"
          >
            Скасувати
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 p-5 rounded-3xl border-l-[12px] border-blue-600 border border-gray-200 shadow-sm hover:bg-white transition-all">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-[10px] font-black uppercase">
              {booking.startTime.toDate().toLocaleDateString("uk-UA")}
            </span>
            <span className="text-xl font-black text-black">
              {booking.startTime.toDate().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              —{" "}
              {booking.endTime
                .toDate()
                .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
          <p className="text-lg font-black text-gray-900">
            {booking.description || "Без теми"}
          </p>
          <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">
            Організатор: {booking.userName}
          </p>
        </div>
        {isAdminOrAuthor && (
          <div className="flex flex-col gap-2 items-end">
            <button
              onClick={() => onEditClick(booking)}
              className="text-[10px] font-black text-blue-500 hover:text-blue-700 uppercase tracking-tighter"
            >
              РЕДАГУВАТИ
            </button>
            <button
              onClick={() => onDelete(booking.id)}
              className="text-[10px] font-black text-red-400 hover:text-red-600 uppercase tracking-tighter"
            >
              ВИДАЛИТИ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
