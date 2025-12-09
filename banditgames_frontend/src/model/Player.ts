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
    wins: number;
    losses: number;
    draws: number;
}

export interface PlayerSettings {
    preferredDifficultyLevel: DifficultyLevel;
    preferredSkillLevel: SkillLevel
    notificationsEnabled: boolean;
    friendRequestsEnabled: boolean;
    favoriteGames: string[];
}

export type DifficultyLevel = "Easy" | "Medium" | "Hard";
export type SkillLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";