export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  image?: string;
  capacity: number;
  attendees: User[];
  waitlist: User[];
}

export interface Invite {
  id: string;
  eventId: string;
  senderId: string;
  receiverId: string;
  status: "pending" | "accepted" | "rejected";
}