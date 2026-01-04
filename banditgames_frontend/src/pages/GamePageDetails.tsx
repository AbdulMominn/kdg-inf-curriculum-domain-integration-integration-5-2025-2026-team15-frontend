import styles from "../styles/backgrounds.module.css";
import Navbar from "../components/Navbar.tsx";
import homeStyles from "../styles/home-page.module.css";
import gameDetailStyle from "../styles/game-detail-page.module.css";
import {Carousel} from "../components/Carousel.tsx";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {MdOutlineStarPurple500} from "react-icons/md";
import AchievementCard from "../components/AchievementCard.tsx";
import {useGameById} from "../hooks/useGameById.ts";
import defaultBg from "../assets/defaultCoverPhoto.gif";
import {useNavigate} from "react-router";
import {useToggleFavoriteGame} from "../hooks/useToggleFavoriteGame.ts";

import {useCurrentPlayer} from "../hooks/useCurrentPlayer.ts";
import {useCreateLobby} from "../hooks/useCreateLobby.ts";
import {usePlayerFriends} from "../hooks/usePlayerFriends.ts";
import {usePlayers} from "../hooks/usePlayers.ts";
import Chat from "../components/Chatbot.tsx";

export default function GameDetailsPage() {
    const {gameId} = useParams<{ gameId: string }>();
    const {data: player} = useCurrentPlayer()
    const navigate = useNavigate();
    const {data: game, isLoading} = useGameById(gameId);
    const {addFavorite, removeFavorite} = useToggleFavoriteGame();
    const createLobbyMutation = useCreateLobby();
    const {data: friends} = usePlayerFriends();
    const {data: allPlayers} = usePlayers();


    const [isFavorite, setIsFavorite] = useState(
        !!gameId && player?.settings?.favoriteGames?.includes(gameId)
    );

    useEffect(() => {
        setIsFavorite(
            !!gameId && player?.settings?.favoriteGames?.includes(gameId)
        );
    }, [player, gameId]);

    const [activeTab, setActiveTab] = useState<"screenshots" | "achievements">("screenshots");

    const backgroundImage =
        game?.images?.length > 0
            ? game.images[0]
            : defaultBg;


    if (isLoading) return <p className="text-white">Loading game...</p>;
    if (!game) return <p className="text-white">Finding Game</p>;

    const {configuration, achievements = []} = game;

    // Helper function to check achievement ownership
    const getAchievementInfo = (achievement: any) => {
        const playerAchievements = player?.achievements ?? [];
        const isOwned = playerAchievements.some((pa: any) => pa.achievementType === achievement.achievementName);

        // Find friends who have this achievement
        const friendsWithAchievement = (friends ?? []).filter((friend: any) => {
            const friendAchievements = friend.achievements ?? [];
            return friendAchievements.some((fa: any) => fa.achievement_type === achievement.achievement_name);
        });

        return {
            isOwned,
            friendsWithAchievement
        };
    };

    return (
        <div className={styles.gameDetailPage}>
            <Navbar/>
            <Chat/>

            <div className={gameDetailStyle.parentContainer}>

                <div className={gameDetailStyle.mainCard} style={{
                    backgroundImage: `
                    linear-gradient(180deg, rgba(28, 27, 27, 0.56),rgb(0, 0, 0)),
                    url(${backgroundImage})
        `
                }}>

                    <div className={gameDetailStyle.mainCardChildDev}>
                        {/* 1st side / Image */}
                        <div>
                            <img
                                className={gameDetailStyle.mainCardChildFirstSideImg}
                                src={game.thumbnailUrl}
                                alt={game.name}
                            />
                        </div>

                        {/* 2nd side / Text + Tags */}
                        <div className={gameDetailStyle.mainCardChildSecondSideInfo}>

                            <div>
                                <h1>{game.name}</h1>
                                <p style={{fontWeight: "bold"}}>{game.description}</p>
                            </div>

                            <div className={gameDetailStyle.mainCardChildSecondSideTags}>
                                <p className={homeStyles.sgcTag}>AI bots</p>
                                <p className={homeStyles.sgcTag}>Player/Friends</p>
                                <p className={gameDetailStyle.mainCardChildSecondSideGenre}>
                                    {game.genre}
                                </p>
                            </div>

                        </div>

                        {/* 3rd side / Details */}
                        <div className={gameDetailStyle.mainCardChildThirdSide}>

                            <h1>Details</h1>

                            <div className={gameDetailStyle.mainCardChildThirdSideGameInfo}>
                                <div className={gameDetailStyle.mainCardChildThirdSideGameInfoRow}>
                                    <span
                                        className={gameDetailStyle.mainCardChildThirdSideGameInfoLabel}>Created By:</span>
                                    <span>{game?.author || "N/A"}</span>
                                </div>
                                <div className={gameDetailStyle.mainCardChildThirdSideGameInfoRow}>
                                    <span
                                        className={gameDetailStyle.mainCardChildThirdSideGameInfoLabel}>Release Day:</span>
                                    <span>
                                        {game?.createdAt ? new Date(game.createdAt).toLocaleDateString("en-GB", {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        }) : "N/A"}
                                    </span>
                                </div>
                                <div className={gameDetailStyle.mainCardChildThirdSideGameInfoRow}>
                                    <span
                                        className={gameDetailStyle.mainCardChildThirdSideGameInfoLabel}>Min players:</span>
                                    <span>{configuration?.minPlayers || "N/A"}</span>
                                </div>
                                <div className={gameDetailStyle.mainCardChildThirdSideGameInfoRow}>
                                    <span
                                        className={gameDetailStyle.mainCardChildThirdSideGameInfoLabel}>Max players:</span>
                                    <span>{configuration?.maxPlayers || "N/A"}</span>
                                </div>
                                <div className={gameDetailStyle.mainCardChildThirdSideGameInfoRow}>
                                    <span
                                        className={gameDetailStyle.mainCardChildThirdSideGameInfoLabel}>EstimatedTime:</span>
                                    <span>{configuration?.estimatedPlayTime || "N/A"} min</span>
                                </div>
                            </div>

                            <div className={gameDetailStyle.mainCardChildThirdSideButtonsDiv}>
                                <button
                                    className={gameDetailStyle.mainCardChildThirdSideButtonPlay}
                                    disabled={createLobbyMutation.isPending}
                                    onClick={() => {
                                        if (!game) return;
                                        // console.log("Creating lobby for gameId:", game.id);

                                        createLobbyMutation.mutate(
                                            {
                                                gameId: game.id,
                                                isPublic: true,
                                                password: null,
                                                maxPlayers: configuration?.maxPlayers ?? 2,
                                                aiOpponentEnabled: true,
                                                aiDifficulty: null,
                                            },
                                            {
                                                onSuccess: (data) => {
                                                    navigate(`/user/lobby/${data.lobbyId}`);
                                                },
                                            }
                                        );
                                    }}
                                >
                                    {createLobbyMutation.isPending ? "Creating..." : "Play"}
                                </button>
                                <button
                                    onClick={() => {
                                        if (!gameId) return;

                                        if (isFavorite) {
                                            setIsFavorite(false);          // 👈 instant UI update
                                            removeFavorite.mutate(gameId);
                                        } else {
                                            setIsFavorite(true);           // 👈 instant UI update
                                            addFavorite.mutate(gameId);
                                        }
                                    }}
                                >
                                    <MdOutlineStarPurple500
                                        size={35}
                                        style={{
                                            cursor: "pointer",
                                            color: isFavorite ? "#e4b348" : "gray",
                                            transition: "color 0.3s ease",
                                        }}
                                    />
                                </button>


                            </div>


                        </div>

                    </div>

                </div>

                <div className={gameDetailStyle.navContainer}>
                    <div
                        className={`${gameDetailStyle.navItem} ${activeTab === "screenshots" ? gameDetailStyle.active : ""}`}
                        onClick={() => setActiveTab("screenshots")}
                    >
                        Gameplay / Screenshots
                    </div>

                    <div
                        className={`${gameDetailStyle.navItem} ${activeTab === "achievements" ? gameDetailStyle.active : ""}`}
                        onClick={() => setActiveTab("achievements")}
                    >
                        Achievements
                    </div>

                </div>

                {activeTab === "screenshots" && (
                    <div className={gameDetailStyle.screenshotSection}>
                        <h2>Gameplay / Screenshots</h2>
                        <Carousel images={game.images || []}/>
                    </div>
                )}

                {activeTab === "achievements" && (
                    <div className={gameDetailStyle.achievementsSection}>
                        <h2>Achievements</h2>
                        <div className={gameDetailStyle.achievementsGrid}>
                            {achievements.map((ach: any) => {
                                const {isOwned, friendsWithAchievement} = getAchievementInfo(ach);
                                return (
                                    <AchievementCard
                                        key={ach.id}
                                        achievement={ach}
                                        isOwned={isOwned}
                                        friendsWithAchievement={friendsWithAchievement}
                                    />
                                );
                            })}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

