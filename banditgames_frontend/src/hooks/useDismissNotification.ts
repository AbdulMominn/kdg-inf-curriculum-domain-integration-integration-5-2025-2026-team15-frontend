import {useMutation, useQueryClient} from "@tanstack/react-query";
import {dismissNotification} from "../services/apiBackend";

export function useDismissNotification() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: dismissNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        },
    });
}