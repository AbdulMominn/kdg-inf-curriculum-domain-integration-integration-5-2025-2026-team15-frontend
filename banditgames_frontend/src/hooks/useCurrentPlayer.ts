import {useContext} from "react";
import {useQuery} from "@tanstack/react-query";
import {getPlayerMe} from "../services/apiBackend";
import SecurityContext from "../context/SecurityContext";
import {AxiosError} from "axios";

export function useCurrentPlayer() {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);

    return useQuery({
        queryKey: ["player"],
        queryFn: async () => {
            try {
                return await getPlayerMe();
            } catch (err) {
                if (err instanceof AxiosError && err.response?.status === 404) {
                    return null;
                }
                throw err;
            }
        },
        enabled: isInitialised && isAuthenticated(),
        retry: false,
        refetchOnMount: false, // fixed double fetches
    });
}
