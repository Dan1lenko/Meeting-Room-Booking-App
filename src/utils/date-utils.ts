export const formatDate = (date: Date) => date.toLocaleDateString("uk-UA");
export const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export const parseDateTime = (dateStr: string, timeStr: string) =>
  new Date(`${dateStr}T${timeStr}`);
