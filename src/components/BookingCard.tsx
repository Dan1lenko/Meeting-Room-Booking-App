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
      <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-400 space-y-4 shadow-inner">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            label="Дата"
            type="date"
            value={editStates.date}
            onChange={(e) =>
              setEditStates({ ...editStates, date: e.target.value })
            }
            className="bg-white text-gray-900"
          />
          <Input
            label="Початок"
            type="time"
            value={editStates.start}
            onChange={(e) =>
              setEditStates({ ...editStates, start: e.target.value })
            }
            className="bg-white text-gray-900"
          />
          <Input
            label="Кінець"
            type="time"
            value={editStates.end}
            onChange={(e) =>
              setEditStates({ ...editStates, end: e.target.value })
            }
            className="bg-white text-gray-900"
          />
        </div>
        <Input
          label="Опис зустрічі"
          value={editStates.desc}
          onChange={(e) =>
            setEditStates({ ...editStates, desc: e.target.value })
          }
          className="bg-white text-gray-900"
        />
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onSave(booking.id)}
            className="bg-green-600 text-white px-6 py-2 rounded-xl font-black text-[10px] uppercase"
          >
            Зберегти
          </button>
          <button
            onClick={onCancelEdit}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-xl font-black text-[10px] uppercase"
          >
            Скасувати
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex justify-between items-center group hover:shadow-md transition-all">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
            {booking.startTime.toDate().toLocaleDateString("uk-UA")}
          </span>
          <span className="text-lg font-black text-gray-900">
            {booking.startTime
              .toDate()
              .toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
            —{" "}
            {booking.endTime
              .toDate()
              .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
        <p className="text-xl font-bold text-gray-800 tracking-tight">
          {booking.description}
        </p>
        <p className="text-[9px] font-black text-gray-400 mt-2 uppercase tracking-widest">
          Організатор: {booking.userName}
        </p>
      </div>

      {isAdminOrAuthor && (
        <div className="flex gap-4">
          <button
            onClick={() => onEditClick(booking)}
            className="text-[10px] font-black text-blue-500 hover:text-blue-700 uppercase"
          >
            Редагувати
          </button>
          <button
            onClick={() => onDelete(booking.id)}
            className="text-[10px] font-black text-red-400 hover:text-red-600 uppercase"
          >
            Видалити
          </button>
        </div>
      )}
    </div>
  );
};
