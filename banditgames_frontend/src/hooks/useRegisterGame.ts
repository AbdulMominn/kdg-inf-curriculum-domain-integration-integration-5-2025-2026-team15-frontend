import {useMutation, useQueryClient} from "@tanstack/react-query";
import {registerGame, type RegisterGamePayload, type RegisterGameResponse} from "../services/apiBackend";

interface Options {
    onSuccess?: (data: RegisterGameResponse) => void;
}

export function useRegisterGame(options?: Options) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: RegisterGamePayload) => registerGame(payload),
        onSuccess: (data) => {
            options?.onSuccess?.(data); // ✅ pass the data
            console.log("Game registered successfully:", data);
            queryClient.invalidateQueries({queryKey: ["games"]});
        },
        onError: (error) => {
            console.error("Failed to register game:", error);
        },
    });
}
