import {useQuery} from "@tanstack/react-query";
import {getAllPlayers} from "../services/apiBackend";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext";

export function usePlayers() {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    return useQuery({
        queryKey: ["players"],
        queryFn: getAllPlayers,
        enabled: isInitialised && isAuthenticated(),
        initialData: []
    });
}

