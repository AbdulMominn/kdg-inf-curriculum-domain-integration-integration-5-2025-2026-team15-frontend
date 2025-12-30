import {useMutation, useQueryClient} from "@tanstack/react-query";
import {toggleLobby} from "../services/apiBackend.ts";


export function useToggleReady(lobbyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => toggleLobby(lobbyId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["lobby", lobbyId]}); // refresh lobby state
        },
        onError: (err) => console.error("Failed to toggle ready", err),
    });

}

