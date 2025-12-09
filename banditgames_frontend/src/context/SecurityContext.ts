import {createContext} from "react";
import type {User} from "../model/user";
import type {Player} from "../model/Player";

export type SecurityContextType = {
    isInitialised: boolean;
    isAuthenticated: () => boolean;
    loggedInUser: User | undefined;
    player: Player | undefined;
    isFirstLogin: boolean;
    login: () => void;
    logout: () => void;
    createPlayer: (payload: any) => Promise<void>;
};

export default createContext<SecurityContextType>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInUser: undefined,
    player: undefined,
    isFirstLogin: false,
    login: () => {
    },
    logout: () => {
    },
    createPlayer: async () => {
    },
});



