import {useQuery} from "@tanstack/react-query";
import {getPlayerFriends, getPlayerMe} from "../services/apiBackend";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext.ts";

export function usePlayerFriends() {
    const {isInitialised, isAuthenticated} = useContext(SecurityContext);


    const {data: me} = useQuery({
        queryKey: ["me"],
        queryFn: getPlayerMe,
        enabled: isInitialised && isAuthenticated(),
    });


    return useQuery({
        queryKey: ["friends", me?.id],
        queryFn: () => getPlayerFriends(me!.id),
        enabled: !!me && isInitialised && isAuthenticated(),
        initialData: [],
    });
}
