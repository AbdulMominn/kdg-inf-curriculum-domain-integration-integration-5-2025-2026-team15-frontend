import {useMutation} from "@tanstack/react-query";
import {joinLobby} from "../services/apiBackend";

export function useJoinLobby() {
    return useMutation({
        mutationFn: (lobbyId: string) => joinLobby(lobbyId),
    });
}
