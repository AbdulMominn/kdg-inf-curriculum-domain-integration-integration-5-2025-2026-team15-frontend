import {createContext} from 'react'
import type {User} from "../model/user.ts"
import type {Player} from "../model/Player.ts";

export type SecurityContext = {
    isInitialised: boolean;
    isAuthenticated: () => boolean;
    loggedInUser: User | undefined;
    player: Player | undefined;
    isFirstLogin: boolean;
    login: () => void;
    createPlayer: (payload: any) => Promise<void>;
}

export default createContext<SecurityContext>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInUser: undefined,
    player: undefined,
    isFirstLogin: false,
    login: () => {
    },
    createPlayer: async () => {
    },


})


