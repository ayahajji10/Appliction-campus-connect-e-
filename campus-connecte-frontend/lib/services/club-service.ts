import { fetchFromApi } from "../api";

export interface Club {
    id?: number;
    name: string;
    description: string;
}

export const ClubService = {
    getAllClubs: async (): Promise<Club[]> => {
        const data: any = await fetchFromApi("/api/clubs");
        return data._embedded ? data._embedded.clubs : [];
    },
};
