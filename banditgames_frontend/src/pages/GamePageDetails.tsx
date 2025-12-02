import styles from "../components/backgrounds.module.css";
import Navbar from "../components/Navbar.tsx";
import homestyles from "../components/homepagestyle.module.css";
import gameDetailstyle from "../components/gameDetailStyle.module.css";
import cardStyle from "../components/GlassEffect.module.css";
import Carousel from "../components/Carousel.tsx";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {MdOutlineStarPurple500} from "react-icons/md";
import {getGameById} from "../services/apiBackend.ts";

export default function GameDetailsPage() {
    const {gameId} = useParams<{ gameId: string }>();
    const [game, setGame] = useState<any>(null);
    const [isFavorite, setIsFavorite] = useState(false);
    const [activeTab, setActiveTab] = useState<"screenshots" | "achievements">("screenshots");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchGame() {
            if (!gameId) return;
            try {
                const data = await getGameById(gameId);
                setGame(data);
            } catch (err) {
                console.error("Failed to fetch game:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchGame();
    }, [gameId]);

    if (loading) return <p style={{color: "white"}}>Loading game...</p>;
    if (!game) return <p style={{color: "white"}}>Game not found</p>;

    const {configuration, achievements = []} = game;

    return (
        <div className={styles.gameDetailPage}>
            <Navbar/>

            <div className={gameDetailstyle.parentContainer}>

                <div className={gameDetailstyle.mainCard}>

                    <div style={{display: "flex", gap: "2rem", width: "100%"}}>
                        {/* 1st side / Image */}
                        <div>
                            <img
                                style={{
                                    height: "280px",
                                    width: "100%",
                                    objectFit: "cover",
                                    borderRadius: "20px",
                                }}
                                src={game.thumbnailUrl}
                                alt={game.name}
                            />
                        </div>

                        {/* 2nd side / Text + Tags */}
                        <div
                            style={{
                                flex: 0.6,
                                textAlign: "left",
                                display: "flex",
                                flexDirection: "column",
                                position: "relative",
                                paddingBottom: "40px",
                            }}
                        >
                            <div>
                                <h1>{game.name}</h1>
                                <p style={{fontWeight: "bold"}}>{game.description}</p>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    gap: "1rem",
                                    position: "absolute",
                                    bottom: 0,
                                }}
                            >
                                <p className={homestyles.sgcTag}>AI bots</p>
                                <p className={homestyles.sgcTag}>Player/Friends</p>
                                <p
                                    style={{
                                        backgroundColor: "#543563",
                                        borderRadius: "20px",
                                        paddingLeft: "1rem",
                                        paddingRight: "1rem",
                                        fontWeight: 600,
                                    }}
                                >
                                    {game.genre}
                                </p>
                            </div>
                        </div>

                        {/* 3rd side / Details */}
                        <div style={{textAlign: "left", flex: 0.5}}>
                            <h1>Details</h1>
                            <div style={{display: "flex", flexDirection: "column", gap: "5px"}}>
                                <div style={{display: "flex"}}>
                                    <span style={{width: "180px", fontWeight: "bold"}}>Created By:</span>
                                    <span>{configuration?.creator || "N/A"}</span>
                                </div>
                                <div style={{display: "flex"}}>
                                    <span style={{width: "180px", fontWeight: "bold"}}>Release Day:</span>
                                    <span>
                                        {game?.createdAt ? new Date(game.createdAt).toLocaleDateString("en-GB", {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        }) : "N/A"}
                                    </span>
                                </div>

                                <div style={{display: "flex"}}>
                                    <span style={{width: "180px", fontWeight: "bold"}}>Min players:</span>
                                    <span>{configuration?.minPlayers || "N/A"}</span>
                                </div>
                                <div style={{display: "flex"}}>
                                    <span style={{width: "180px", fontWeight: "bold"}}>Max players:</span>
                                    <span>{configuration?.maxPlayers || "N/A"}</span>
                                </div>
                                <div style={{display: "flex"}}>
                                    <span style={{width: "180px", fontWeight: "bold"}}>EstimatedTime:</span>
                                    <span>{configuration?.estimatedPlayTime || "N/A"} min</span>
                                </div>
                            </div>

                            <div
                                style={{display: "flex", gap: "0.5rem", justifyContent: "flex-end", marginTop: "15px"}}
                            >
                                <button style={{height: "70px", width: "180px", borderRadius: "20px"}}>Play</button>
                                <button style={{borderRadius: "20px"}} onClick={() => setIsFavorite(!isFavorite)}>
                                    <MdOutlineStarPurple500
                                        size={35}
                                        style={{
                                            cursor: "pointer",
                                            color: isFavorite ? "#e4b348" : "gray",
                                            transition: "color 0.5s ease",
                                        }}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

                <div className={gameDetailstyle.navContainer}>
                    <div
                        className={`${gameDetailstyle.navItem} ${activeTab === "screenshots" ? gameDetailstyle.active : ""}`}
                        onClick={() => setActiveTab("screenshots")}
                    >
                        Gameplay / Screenshots
                    </div>

                    <div
                        className={`${gameDetailstyle.navItem} ${activeTab === "achievements" ? gameDetailstyle.active : ""}`}
                        onClick={() => setActiveTab("achievements")}
                    >
                        Achievements
                    </div>

                </div>

                {activeTab === "screenshots" && (
                    <div className={gameDetailstyle.screenshotSection}>
                        <h2>Gameplay / Screenshots</h2>
                        <Carousel images={game.configuration?.screenshots || []}/>
                    </div>
                )}

                {activeTab === "achievements" && (
                    <div style={{color: "white"}}>
                        <h2>Achievements</h2>
                        <div style={{display: "flex", flexWrap: "wrap", gap: "2rem"}}>
                            {achievements.map((ach: any) => (
                                <div key={ach.id}>
                                    <div
                                        style={{
                                            padding: "1rem",
                                            display: "flex",
                                            gap: "2rem",
                                            height: "100px",
                                            width: "380px",
                                        }}
                                        className={cardStyle.glassCard}
                                    >
                                        <div>
                                            <img
                                                style={{
                                                    height: "80px",
                                                    width: "80px",
                                                    objectFit: "cover",
                                                    borderRadius: "20px"
                                                }}
                                                src={ach.imageUrl}
                                                alt={ach.achievementName}
                                            />
                                        </div>
                                        <div>
                                            <h3 style={{margin: 0}}>{ach.achievementName}</h3>
                                            <p>{ach.achievementDescription}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

