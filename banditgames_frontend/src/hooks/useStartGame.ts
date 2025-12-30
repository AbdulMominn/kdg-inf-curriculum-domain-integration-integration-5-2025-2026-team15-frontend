import {useMutation} from "@tanstack/react-query";
import {startGame} from "../services/apiBackend.ts";

export function useStartGame() {
    return useMutation({
        mutationFn: startGame
    });
}