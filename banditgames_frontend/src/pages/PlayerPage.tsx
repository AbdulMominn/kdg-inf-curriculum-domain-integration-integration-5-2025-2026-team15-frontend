import styles from "../styles/navbar.module.css";
import {BsPersonVcardFill} from "react-icons/bs";
import {IoMdCloudDone} from "react-icons/io";
import cardStyle from "../styles/glass-effect.module.css"
import ProfileStyle from "../styles/player-profile.module.css"
import SliderStyle from "../styles/first-login-modal-style.module.css"
import {FaArrowDownShortWide, FaArrowUpShortWide} from "react-icons/fa6";
import {MdGames} from "react-icons/md";
import {PlayerProfileProgress} from "../components/PlayerProgress.tsx";
import {FaArrowLeft, FaEquals} from "react-icons/fa";
import {useContext, useEffect, useState} from "react";
import SecurityContext from "../context/SecurityContext.ts";
import {useNavigate} from "react-router";
import {useCurrentPlayer} from "../hooks/useCurrentPlayer.ts";
import {useFavoriteGames} from "../hooks/useFavoriteGames.ts";
import {FavouriteGameCard} from "../components/FavouriteGameCard.tsx";
import gameDetailStyle from "../styles/game-detail-page.module.css";
import AchievementCard from "../components/AchievementCard.tsx";


export default function PlayerPage() {
    const {isInitialised} = useContext(SecurityContext);
    const {data: player} = useCurrentPlayer();
    const {games, isLoading} = useFavoriteGames();
    const navigate = useNavigate();
    const [friendRequestsEnabled, setFriendRequestsEnabled] = useState(false);
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);


    useEffect(() => {
        if (player?.settings) {
            setFriendRequestsEnabled(player.settings.friendRequestsEnabled);
            setNotificationsEnabled(player.settings.notificationsEnabled);
        }
    }, [player]);


    if (!isInitialised) return <div>Loading auth...</div>;
    if (!player) return <div>Loading player...</div>;

    const achievements = player?.achievements ?? [];

    return (
        <div style={{background: "linear-gradient(rgba(0, 0, 0, 0.46), rgb(0, 0, 0))", padding: "2rem"}}>

            <div style={{
                padding: "1rem",
                display: "flex",
                gap: "2rem",
                flexWrap: "wrap",
                justifyContent: "space-between",
            }}>

                {/*Left SIDE*/}
                <div style={{

                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                }}>

                    <div style={{display: "flex", justifyContent: "center"}}>

                        <h2
                            onClick={() => navigate("/user/home")}
                            style={{position: "absolute", left: "20px"}}
                        ><FaArrowLeft/></h2>


                        <img
                            src={player?.avatarUrl}
                            alt="profile photo"
                            className={styles.profile + " " + cardStyle.simpleBlurCard}
                            style={{height: "80px", width: "80px"}}
                        />
                    </div>


                    <div>
                        <h3 style={{margin: "0px"}}>{player?.displayName}</h3>
                        <p>@{player?.username}</p>
                    </div>


                    <div style={{
                        display: "flex", flexDirection: "column", paddingLeft: "1rem",
                        alignItems: "flex-start"
                    }}>

                        <h1>{player?.bio}</h1>

                        <div style={{
                            display: "flex", gap: "2rem", marginTop: "15px", justifyContent: "center",
                            width: "100%"
                        }}>

                            <p>
                                <span><BsPersonVcardFill/>&nbsp;</span>
                                Member
                                Since: {player?.createdAt ? new Date(player.createdAt).toLocaleDateString('en-UK', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            }) : "N/A"}
                            </p>
                            <p>
                                <span><IoMdCloudDone/>&nbsp;</span>
                                Last Seen: {player?.lastSeen ? (
                                new Date(player.lastSeen).toLocaleDateString('en-UK', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                }) + " " + new Date(player.lastSeen).toLocaleTimeString('en-UK', {
                                    hour: 'numeric',
                                    minute: '2-digit',
                                    hour12: true
                                })
                            ) : "N/A"}
                            </p>

                        </div>

                    </div>

                    <div>
                        {player && <PlayerProfileProgress player={player}/>}
                    </div>


                </div>


                {/*Right SIDE*/}
                <div style={{
                    display: "flex",

                    flexDirection: "column",
                    gap: "1rem",
                    flex: "0 0 34%",
                    minWidth: "320px",
                    maxWidth: "100%"
                }}>

                    <div style={{padding: "1rem"}}
                         className={cardStyle.simpleBlurCard}>
                        <div style={{display: "flex", color: "#d18755"}}>
                            <h1>{player?.stats.gamesPlayed}</h1>
                            <h1 style={{position: "absolute", right: "20px"}}><MdGames/></h1>
                        </div>

                        <h4 style={{marginTop: "0px"}}>Total Games Played</h4>

                    </div>

                    <div style={{display: "flex", gap: "1rem", width: "100%"}}>
                        <div style={{padding: "1rem", width: "50%"}}
                             className={cardStyle.simpleBlurCard}>
                            <div style={{display: "flex", gap: "2rem", color: "green"}}>
                                <h1>{player?.stats?.wins}</h1>
                                <h1 style={{position: "absolute", right: "20px"}}><FaArrowUpShortWide/></h1>
                            </div>

                            <h4 style={{marginTop: "0px"}}>Total Wins</h4>
                        </div>

                        <div style={{padding: "1rem", width: "50%"}}
                             className={cardStyle.simpleBlurCard}>
                            <div style={{display: "flex", gap: "2rem", color: "red"}}>
                                <h1>{player?.stats.losses}</h1>
                                <h1 style={{position: "absolute", right: "20px"}}><FaArrowDownShortWide/></h1>
                            </div>

                            <h4 style={{marginTop: "0px"}}>Total Loses</h4>
                        </div>
                    </div>

                    <div style={{padding: "1rem"}}
                         className={cardStyle.simpleBlurCard}>
                        <div style={{display: "flex", color: "#9c999c"}}>
                            <h1>{player?.stats?.draws}</h1>
                            <h1 style={{position: "absolute", right: "20px"}}><FaEquals/></h1>
                        </div>

                        <h4 style={{marginTop: "0px"}}>Total Draws</h4>

                    </div>


                </div>

            </div>

            <div style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "1rem",
                flexWrap: "wrap"
            }}>

                {/*Left Container*/}
                <div className={ProfileStyle.favGamesContainer}>
                    <h1>Favourite Games</h1>
                    <div style={{display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center"}}>
                        {isLoading && <p>Loading favourite games...</p>}
                        {!isLoading && games.length === 0 && (
                            <p>No favourite games yet.</p>
                        )}

                        {games.map((game) => (
                            <FavouriteGameCard
                                key={game.id}
                                game={{
                                    id: game.id,
                                    title: game.name,
                                    imageUrl: game.thumbnailUrl,
                                    description: game.description,
                                    genre: game.genre,
                                    minPlayers: game.configuration?.minPlayers ?? 1,
                                    maxPlayers: game.configuration?.maxPlayers ?? 4,
                                }}
                            />
                        ))}

                    </div>
                </div>


                {/*Right Container*/}
                <div className={ProfileStyle.rightContainer}>
                    {/*Notification panel*/}
                    <div className={ProfileStyle.notificationContainer}>
                        <h2>Notification Settings</h2>
                        <div className={ProfileStyle.notificationPanel}>

                            <div className={ProfileStyle.notificationPanelFriend}>
                                <span>Enable Notifications</span>
                                <label className={SliderStyle.toggle}>
                                    <input
                                        type="checkbox"
                                        checked={notificationsEnabled}
                                        onChange={alert}
                                    />
                                    <span className={SliderStyle.slider}></span>
                                </label>
                            </div>

                            <div className={ProfileStyle.notificationPanelNotif}>
                                <span>Allow Friend Requests</span>
                                <label className={SliderStyle.toggle}>
                                    <input
                                        type="checkbox"
                                        checked={friendRequestsEnabled}
                                        onChange={alert}
                                    />
                                    <span className={SliderStyle.slider}></span>
                                </label>
                            </div>


                        </div>
                    </div>


                    <div className={ProfileStyle.AchievementContainer}>
                        <h1>Achievements</h1>

                        {achievements.length === 0 && (
                            <p>No achievements yet.</p>
                        )}

                        <div className={gameDetailStyle.achievementsGrid}>
                            {achievements.map((ach: any) => (
                                <AchievementCard key={ach.id} achievement={ach}/>
                            ))}
                        </div>

                    </div>


                </div>

            </div>


        </div>
    );
}

