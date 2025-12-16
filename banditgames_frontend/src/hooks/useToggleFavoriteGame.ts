import {useMutation, useQueryClient} from "@tanstack/react-query";
import {addFavoriteGame, removeFavoriteGame} from "../services/apiBackend.ts";

export function useToggleFavoriteGame() {
    const queryClient = useQueryClient();

    const addFavorite = useMutation({
        mutationFn: (gameId: string) => addFavoriteGame(gameId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["player"]});
        }
    });

    const removeFavorite = useMutation({
        mutationFn: (gameId: string) => removeFavoriteGame(gameId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["player"]});
        }
    });

    return {addFavorite, removeFavorite};
}
