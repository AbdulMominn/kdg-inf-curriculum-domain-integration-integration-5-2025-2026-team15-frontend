import {useQueries} from "@tanstack/react-query";
import {useCurrentPlayer} from "./useCurrentPlayer";
import {getGameById} from "../services/apiBackend";

export function useFavoriteGames() {
    const {data: player} = useCurrentPlayer();
    const favoriteGameIds = player?.settings?.favoriteGames ?? [];

    const queries = useQueries({
        queries: favoriteGameIds.map((id) => ({
            queryKey: ["game", id],
            queryFn: () => getGameById(id),
            enabled: !!id,
        })),
    });

    const games = queries
        .map((q) => q.data)
        .filter(Boolean);

    const isLoading = queries.some((q) => q.isLoading);
    const isError = queries.some((q) => q.isError);

    return {games, isLoading, isError};
}
