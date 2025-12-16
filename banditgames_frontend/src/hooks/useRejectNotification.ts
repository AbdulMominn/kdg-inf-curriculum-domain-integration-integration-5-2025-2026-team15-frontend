import {rejectNotification} from "../services/apiBackend";
import {useMutation, useQueryClient} from "@tanstack/react-query";

export function useRejectNotification() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: rejectNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
            queryClient.invalidateQueries({queryKey: ["friends"]});
        },
    });
}
