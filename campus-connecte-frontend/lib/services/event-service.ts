import { fetchFromApi } from "../api";

export interface Event {
    id: number;
    title: string;
    description: string;
    eventDate: string;
    location: string;
    maxParticipants: number;
    organizer: string;
    category?: string; // Optional as backend might not have it yet
    image?: string; // Optional
    attendees?: number; // Calculated from participants size
}

export const EventService = {
    getAllEvents: async (): Promise<Event[]> => {
        const data: any = await fetchFromApi("/api/events");
        // Handle both HAL (_embedded) and plain JSON arrays
        const events = data._embedded ? data._embedded.events : data;
        return events || [];
    },

    registerToEvent: async (eventId: number | string, userId: number | string) => {
        // Note: userId 1 is hardcoded for simulation as per plan
        return fetchFromApi(`/api/events/${eventId}/register/${userId}`, {
            method: "POST"
        });
    }
};
