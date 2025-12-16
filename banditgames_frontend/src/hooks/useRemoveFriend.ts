import {useMutation, useQueryClient} from "@tanstack/react-query";
import {removeFriend} from "../services/apiBackend.ts";

export function useRemoveFriend() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (friendId: string) => removeFriend(friendId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["friends"]});
        }
    });
}
