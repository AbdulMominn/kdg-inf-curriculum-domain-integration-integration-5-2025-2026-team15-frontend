import axiosClient from "./axiosClient"
import chatbotAxiosClient from "./chatbotAxiosClient";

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

export async function getPlayerById(playerId: string) {
    const {data} = await axiosClient.get(`/api/players/${playerId}`);
    return data;
}

export async function createLobby(payload: {
    gameId: string;
    isPublic: boolean;
    password?: string | null;
    maxPlayers: number;
    aiOpponentEnabled: boolean;
    aiDifficulty?: string | null;
}) {
    const {data} = await axiosClient.post("/api/lobbies", payload);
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

export async function getPlayerNotifications() {
    const {data} = await axiosClient.get(`/api/notifications`);
    return data;
}

export async function acceptNotification(notificationId: string) {
    return axiosClient.post(`/api/notifications/${notificationId}/accept`);
}

export async function rejectNotification(notificationId: string) {
    return axiosClient.post(`/api/notifications/${notificationId}/reject`);
}

export async function dismissNotification(notificationId: string) {
    return axiosClient.post(`/api/notifications/${notificationId}/dismiss`);
}

export async function markNotificationAsRead(notificationId: string) {
    return axiosClient.post(`/api/notifications/${notificationId}/read`);
}


export async function removeFriend(friendId: string): Promise<void> {
    await axiosClient.delete(`/api/players/me/friends/${friendId}`);
}

export async function addFavoriteGame(gameId: string): Promise<void> {
    await axiosClient.post(`/api/players/me/favorites/${gameId}`);
}

export async function removeFavoriteGame(gameId: string): Promise<void> {
    await axiosClient.delete(`/api/players/me/favorites/${gameId}`);
}

export async function getLobbyById(lobbyId: string) {
    const {data} = await axiosClient.get(`/api/lobbies/${lobbyId}`);
    return data;
}

export async function inviteToLobby(lobbyId: string, inviteeId: string) {
    const {data} = await axiosClient.post(`/api/lobbies/${lobbyId}/invite`, {
        inviteeId
    });
    return data;
}

export async function joinLobby(lobbyId: string) {
    await axiosClient.post(`/api/lobbies/${lobbyId}/join`);
}

export async function leaveLobby(lobbyId: string) {
    await axiosClient.post(`/api/lobbies/${lobbyId}/leave`);
}

export async function toggleLobby(lobbyId: string) {
    await axiosClient.post(`/api/lobbies/${lobbyId}/ready`);
}

export async function startGame(lobbyId: string) {
    await axiosClient.post(`/api/lobbies/${lobbyId}/start`);
}


export interface RegisterGamePayload {
    name: string;
    backendUrl: string;
    genre: string;
    images: string[];
    minPlayers: number;
    maxPlayers: number;
    estimatedPlaytimeMinutes: number;
    rules: string;
    description: string;
}


export interface RegisterGameResponse {
    gameId: string;
}


export interface UpdateGamePayload {
    name: string;
    author: string;
    description: string;
    genre: string;
    estimatedPlaytimeMinutes: number;
    thumbnailUrl: string;
}


export async function registerGame(payload: RegisterGamePayload): Promise<RegisterGameResponse> {
    const {data} = await axiosClient.post("/api/games/register", payload);
    return data;
}

export async function updateGame(gameId: string, payload: UpdateGamePayload) {
    await axiosClient.put(`/api/games/${gameId}`, payload);
}

// ================
//   CHATBOT API
// ================

export interface ChatRequest {
    query: string;
}

export interface ChatResponse {
    answer: string;
    sources: Array<{
        type: string;
        title: string;
        section: string;
        similarity: number;
    }>;
    cached: boolean;
    response_time_ms: number;
}


export async function sendChat(query: string) {
    const {data} = await chatbotAxiosClient.post("/api/chat", {query});
    return data;
}
