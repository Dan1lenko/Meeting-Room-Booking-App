export interface Room {
  id: string;
  name: string;
  description: string;
  ownerId: string;
}

export interface Booking {
  id?: string;
  roomId: string;
  userId: string;
  userName: string;
  startTime: any;
  endTime: any;
  description: string;
}
