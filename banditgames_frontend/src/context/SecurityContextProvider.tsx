import {type PropsWithChildren, useEffect, useState} from 'react'
import SecurityContext from './SecurityContext'
import {isExpired} from 'react-jwt'
import Keycloak from 'keycloak-js'
import type {User} from "../model/user.ts"
import type {Player} from "../model/Player.ts";
import {createPlayerApi, getPlayerMe} from "../services/apiBackend.ts";


const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

export const keycloak: Keycloak = new Keycloak(keycloakConfig)

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined)
    const [player, setPlayer] = useState<Player | undefined>(undefined);
    const [isInitialised, setIsInitialised] = useState(false)


    useEffect(() => {
        keycloak.init({onLoad: 'check-sso'})
    }, [])

    keycloak.onReady = () => {
        setIsInitialised(true);

    }

    keycloak.onAuthSuccess = () => {
        updateUserFromToken()
        fetchPlayer();

    }

    keycloak.onAuthLogout = () => {
        clearUserState();
    }

    keycloak.onTokenExpired = () => {
        keycloak.updateToken(-1).then(function () {
            updateUserFromToken()
            fetchPlayer()
        })
    }

    function login() {
        keycloak.login()
    }

    function logout() {
        keycloak.logout();
        clearUserState();
    }

    function clearUserState() {
        setLoggedInUser(undefined);
        setPlayer(undefined);
        setIsFirstLogin(false);
    }

    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return


        setLoggedInUser({
            id: keycloak.subject || '',
            name: keycloak.idTokenParsed.given_name || '',
            email: keycloak.idTokenParsed.email || '',
            roles: keycloak.realmAccess?.roles || [],
        })
    }

    const [isFirstLogin, setIsFirstLogin] = useState(false);

    async function fetchPlayer() {
        try {
            const data = await getPlayerMe();
            setPlayer(data);
            setIsFirstLogin(data.displayName == null);
            console.log("PLAYER LOADED:", data);
        } catch (err: any) {
            if (err.response?.status === 404) {
                console.log("FIRST LOGIN");
                setPlayer(undefined);
                setIsFirstLogin(true);
                return;
            }
            console.error("Failed to load player", err);
        }
    }


    async function createPlayer(payload) {
        try {
            await createPlayerApi(payload);
            await fetchPlayer();
        } catch (err) {
            console.error("Failed to create player", err);
        }
    }


    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInUser,
                player,
                isFirstLogin,
                login,
                logout,
                createPlayer

            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}
