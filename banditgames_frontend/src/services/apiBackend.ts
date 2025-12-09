import axiosClient from "./axiosClient";

export async function getAllGames() {
    const {data} = await axiosClient.get("/api/games");
    return data;
}

export async function getGameById(gameId: string) {
    const {data} = await axiosClient.get(`/api/games/${gameId}`);
    return data;
}

export async function getPlayerMe() {
    const {data} = await axiosClient.get("/api/players/me");
    return data;
}

export async function createPlayerApi(payload: any) {
    const {data} = await axiosClient.post("/api/players", payload);
    return data;
}

export async function getAllPlayers() {
    const {data} = await axiosClient.get("/api/players");
    return data;
}


export async function getPlayerByUsername(username: string) {
    const {data} = await axiosClient.get(`/api/players/username/${username}`);
    return data;
}

export async function getPlayerFriends(playerId: string) {
    const {data} = await axiosClient.get(`/api/players/${playerId}/friends`);
    return data;
}


export async function sendFriendRequest(payload: { recipientId: string }) {
    const {data} = await axiosClient.post(
        "/api/players/friends/request",
        payload
    );
    return data;
}

