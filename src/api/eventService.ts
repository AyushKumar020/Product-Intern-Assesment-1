import { events, invites, users } from "../mock/mockData";
import { Invite } from "../types";

const delay = () =>
  new Promise((resolve) =>
    setTimeout(resolve, Math.random() * 1200 + 300)
  );

const CURRENT_USER = users[0];

export const eventService = {

  async fetchEvents() {
    await delay();

    return events;
  },

  async fetchEventById(id: string) {
    await delay();

    return events.find((e) => e.id === id);
  },

  async rsvp(eventId: string) {

    await delay();

    const event = events.find((e) => e.id === eventId);

    if (!event) {
      throw new Error("Event not found");
    }

    const alreadyGoing =
      event.attendees.some((u) => u.id === CURRENT_USER.id);

    if (alreadyGoing) {
      throw new Error("Already RSVP'd");
    }

    if (event.attendees.length < event.capacity) {

      event.attendees.push(CURRENT_USER);

      return {
        status: "going"
      };
    }

    event.waitlist.push(CURRENT_USER);

    return {
      status: "waitlisted",
      position: event.waitlist.length
    };
  },

  async revokeRSVP(eventId: string) {

    await delay();

    const event = events.find((e) => e.id === eventId);

    if (!event) {
      throw new Error("Event missing");
    }

    event.attendees =
      event.attendees.filter(
        (u) => u.id !== CURRENT_USER.id
      );

    if (event.waitlist.length > 0) {

      const promoted =
        event.waitlist.shift();

      if (promoted) {
        event.attendees.push(promoted);
      }
    }

    return event;
  },

  async sendInvite(
    eventId: string,
    receiverId: string
  ) {

    await delay();

    const invite: Invite = {

      id: Date.now().toString(),

      eventId,

      senderId: CURRENT_USER.id,

      receiverId,

      status: "pending"
    };

    invites.push(invite);

    return invite;
  },

  async fetchInvites() {

    await delay();

    return invites;
  },

  async acceptInvite(id: string) {

    await delay();

    const invite =
      invites.find((i) => i.id === id);

    if (!invite) {
      throw new Error("Invite not found");
    }

    invite.status = "accepted";

    return invite;
  },

  async rejectInvite(id: string) {

    await delay();

    const invite =
      invites.find((i) => i.id === id);

    if (!invite) {
      throw new Error("Invite not found");
    }

    invite.status = "rejected";

    return invite;
  }
};