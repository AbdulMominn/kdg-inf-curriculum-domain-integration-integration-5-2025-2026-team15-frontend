import {useQuery} from "@tanstack/react-query";
import {getAllGames} from "../services/apiBackend";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext";

export function useGames() {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    return useQuery({
        queryKey: ["games"],
        queryFn: getAllGames,
        enabled: isInitialised && isAuthenticated(),
        initialData: []
    });
}
