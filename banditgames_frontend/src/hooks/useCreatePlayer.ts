import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createPlayerApi} from "../services/apiBackend";


export function useCreatePlayer() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createPlayerApi,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["player"]});
        },
    });
}
