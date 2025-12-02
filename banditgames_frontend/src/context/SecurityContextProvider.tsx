import {type PropsWithChildren, useEffect, useState} from 'react'
import SecurityContext from './SecurityContext'
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from '../services/auth'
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
        setIsInitialised(true)
    }

    keycloak.onAuthSuccess = () => {
        addAccessTokenToAuthHeader(keycloak.token)
        updateUserFromToken()
        fetchPlayer()
    }

    keycloak.onAuthLogout = () => {
        removeAccessTokenFromAuthHeader()
    }

    keycloak.onAuthError = () => {
        removeAccessTokenFromAuthHeader()
    }

    keycloak.onTokenExpired = () => {
        keycloak.updateToken(-1).then(function () {
            addAccessTokenToAuthHeader(keycloak.token)
            updateUserFromToken()
            fetchPlayer()
        })
    }

    function login() {
        keycloak.login()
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
        if (!keycloak.token) return;

        try {
            const data = await getPlayerMe(keycloak.token);

            setPlayer(data);
            setIsFirstLogin(data.displayName == null);
            console.log("PLAYER LOADED:", data);

        } catch (err: any) {
            if (err.response?.status === 404) {
                console.log("NO PLAYER — FIRST LOGIN");
                setPlayer(undefined);
                setIsFirstLogin(true);
                return;
            }
            console.error("Failed to load player", err);
        }
    }

    async function createPlayer(payload) {
        if (!keycloak.token) return;

        try {
            await createPlayerApi(keycloak.token, payload);
            await fetchPlayer(); // reload new player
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
                createPlayer

            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}
