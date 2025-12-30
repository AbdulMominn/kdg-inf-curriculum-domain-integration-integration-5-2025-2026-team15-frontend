import {useMutation, useQueryClient} from "@tanstack/react-query";
import {leaveLobby} from "../services/apiBackend.ts";

// --- Leave Lobby Mutation
export function useLeaveLobby(lobbyId: string, onSuccess?: () => void) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => leaveLobby(lobbyId),
        onSuccess: () => {
            // Optionally invalidate lobby data or close modal
            queryClient.invalidateQueries({queryKey: ["lobby", lobbyId]});
            if (onSuccess) onSuccess();
        },
        onError: (err) => console.error("Failed to leave lobby", err),
    });
}