import {useMutation} from "@tanstack/react-query";
import {updateGame, type UpdateGamePayload} from "../services/apiBackend.ts";

export function useUpdateGame(gameId: string | null) {
    return useMutation({
        mutationFn: (payload: UpdateGamePayload) => {
            if (!gameId) throw new Error("No gameId provided");
            return updateGame(gameId, payload);
        },
        onSuccess: () => {
            alert("Game updated successfully!");
        },
        onError: (err) => console.error("Update failed:", err),
    });
}
