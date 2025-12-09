import {useQuery} from "@tanstack/react-query";
import {getGameById} from "../services/apiBackend";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext.ts";

export function useGameById(gameId: string | undefined) {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    return useQuery({
        queryKey: ["game", gameId],
        queryFn: () => {
            if (!gameId) throw new Error("No gameId provided");
            return getGameById(gameId);
        },

        enabled: !!gameId && isInitialised && isAuthenticated(),
    });
}
