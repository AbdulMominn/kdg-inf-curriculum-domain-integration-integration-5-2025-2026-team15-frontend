export type Player = {
    id: string;
    keycloakId: string;
    username: string;
    email: string;
    displayName: string | null;
    stats: PlayerStats;
    settings: PlayerSettings;
    createdAt: string;
    lastSeen: string;
}

export interface PlayerStats {
    gamesPlayed: number;
    gamesWon: number;
    gamesLost: number;
}

export interface PlayerSettings {
    preferredDifficultyLevel: DifficultyLevel;
    notificationsEnabled: boolean;
    friendRequestsEnabled: boolean;
    favoriteGames: string[];
}

export type DifficultyLevel = "Easy" | "Medium" | "Hard";