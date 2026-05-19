import { Event, User, Invite } from "../types";

export const users: User[] = [
  { id: "u1", name: "Ayush Kumar" },
  { id: "u2", name: "Rahul Sharma" },
  { id: "u3", name: "Priya Singh" },
  { id: "u4", name: "Ananya Verma" },
  { id: "u5", name: "Vikas Patel" }
];

export let events: Event[] = [
  {
    id: "e1",
    title: "Tech Meetup Delhi",
    description: "Networking + AI discussion",

    capacity: 2,

    attendees: [users[1], users[2]],

    waitlist: [users[3]]
  },

  {
    id: "e2",
    title: "Startup Pitch Night",

    description: "Founders meetup",

    capacity: 3,

    attendees: [users[4]],

    waitlist: []
  }
];

export let invites: Invite[] = [];