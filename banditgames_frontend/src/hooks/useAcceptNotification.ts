import {useMutation, useQueryClient} from "@tanstack/react-query";
import {acceptNotification} from "../services/apiBackend";

export function useAcceptNotification() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: acceptNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
            queryClient.invalidateQueries({queryKey: ["friends"]});
        },
    });
}
