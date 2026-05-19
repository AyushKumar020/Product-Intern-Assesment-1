import { useQuery } from "@tanstack/react-query";
import { eventService } from "../api/eventService";

export const useEvents = () => {
  return useQuery({
    queryKey: ["events"],

    queryFn: () =>
      eventService.fetchEvents()
  });
};