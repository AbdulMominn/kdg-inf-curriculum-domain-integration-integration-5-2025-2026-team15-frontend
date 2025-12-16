import {useMutation, useQueryClient} from "@tanstack/react-query";
import {markNotificationAsRead} from "../services/apiBackend";

export function useMarkNotificationAsRead() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: markNotificationAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        },
    });
}