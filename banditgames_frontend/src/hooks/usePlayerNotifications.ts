import {useQuery} from "@tanstack/react-query";
import {getPlayerNotifications} from "../services/apiBackend";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext";

export function usePlayerNotifications() {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    return useQuery({
        queryKey: ["notifications"],
        queryFn: getPlayerNotifications,
        enabled: isInitialised && isAuthenticated(),
        initialData: [],
        refetchInterval: 1000, // Poll every 1 second
        refetchIntervalInBackground: false // Don't poll when tab is not active
    });
}
