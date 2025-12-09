import {useQuery} from "@tanstack/react-query";
import {getPlayerByUsername} from "../services/apiBackend";

export function useSearchPlayer(username: string) {
    return useQuery({
        queryKey: ["searchPlayer", username],
        queryFn: () => getPlayerByUsername(username),
        enabled: username.length > 0,
        retry: false
    });
}

