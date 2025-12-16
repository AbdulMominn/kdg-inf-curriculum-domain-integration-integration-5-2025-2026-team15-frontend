import {useQuery} from "@tanstack/react-query";
import {getPlayerById} from "../services/apiBackend";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext";

export function usePlayerById(playerId: string) {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    return useQuery({
        queryKey: ["player", playerId],
        queryFn: () => getPlayerById(playerId),
        enabled: isInitialised && isAuthenticated(),
        initialData: []
    });
}