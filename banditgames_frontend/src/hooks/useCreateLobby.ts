import {useMutation} from "@tanstack/react-query";
import {createLobby} from "../services/apiBackend.ts";

export function useCreateLobby() {
    return useMutation({
        mutationFn: createLobby
    });
}
