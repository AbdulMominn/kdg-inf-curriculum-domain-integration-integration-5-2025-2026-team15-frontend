import {useQuery} from "@tanstack/react-query";
import {getPlayerByUsername} from "../services/apiBackend";

// not used yet might delete later
export function useSearchPlayer(username: string) {
    return useQuery({
        queryKey: ["searchPlayer", username],
        queryFn: () => getPlayerByUsername(username),
        enabled: username.length > 0,
        retry: false
    });
}

