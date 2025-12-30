import {useQuery} from "@tanstack/react-query";
import {getLobbyById} from "../services/apiBackend.ts";

export function useLobbyById(lobbyId?: string) {
    return useQuery({
        queryKey: ["lobby", lobbyId],
        queryFn: () => {
            if (!lobbyId) throw new Error("No lobby found");
            return getLobbyById(lobbyId);
        },
        enabled: !!lobbyId
    });
}


