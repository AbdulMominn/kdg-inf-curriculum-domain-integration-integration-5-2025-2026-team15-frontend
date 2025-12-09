// useSendFriendRequest.ts
import {useMutation} from "@tanstack/react-query";
import {sendFriendRequest} from "../services/apiBackend";

export function useSendFriendRequest() {
    return useMutation({
        mutationFn: sendFriendRequest
    });
}

