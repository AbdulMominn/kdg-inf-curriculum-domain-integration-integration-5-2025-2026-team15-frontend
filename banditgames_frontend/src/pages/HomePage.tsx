import Navbar from "../components/Navbar";
import styles from "../styles/backgrounds.module.css";
import cardStyle from "../styles/glass-effect.module.css"
import homestyles from "../styles/home-page.module.css"
import chessgamePic from "../assets/chessgameImg.jpg"
import FirstLoginModal from "../components/FirstLoginModal.tsx";
import {useCurrentPlayer} from "../hooks/useCurrentPlayer.ts";
import {useNavigate, useSearchParams} from "react-router";
import {useLobbyById} from "../hooks/useLobbyById.ts";
import InviteModal from "../components/InviteModal.tsx";
import {useGames} from "../hooks/useGames";
import {useFavoriteGames} from "../hooks/useFavoriteGames";
import Chat from "../components/Chatbot.tsx";


export default function HomePage() {
    const {data: player, isLoading} = useCurrentPlayer();
    const [searchParams] = useSearchParams();
    const lobbyIdFromUrl = searchParams.get("lobbyId") ?? undefined;
    const {data: lobby} = useLobbyById(lobbyIdFromUrl);

    const {data: games = [], isLoading: isLoadingGames} = useGames();
    const {games: favoriteGames = [], isLoading: isLoadingFavs} = useFavoriteGames();
    const navigate = useNavigate();

    if (isLoading) return <p>Loading your profile...</p>;

    const isFirstLogin = !player


    return (

        <div className={styles.homeBg}>
            <Navbar/>
            <Chat/>


            {isFirstLogin && (<FirstLoginModal/>)}

            {/* If lobby exists (URL had lobbyId), show the invite modal */}
            {lobby && (
                <InviteModal
                    lobbyId={lobby.id}
                    maxPlayers={lobby.maxPlayers}
                    onClose={() => {
                        // remove lobbyId from URL when modal closes
                        searchParams.delete("lobbyId");
                        window.history.replaceState({}, "", `/user/home`);
                    }}
                    onOpponentJoined={(opponentName) => {
                        // optional: do something when someone joins
                        console.log(opponentName);
                    }}
                />
            )}

            <div className={homestyles.introHeader}>

                <h1 style={{marginBottom: "0px"}}>Welcome {player?.username}!</h1>
                <p>Here you can find all the games you've played <br/> and the information about other games</p>

            </div>

            <div className={homestyles.headings}>

                <h3 style={{fontWeight: 900}}>Suggested Games</h3>
                <h3 style={{fontWeight: 900}}>Games played</h3>

            </div>

            <div style={{
                textAlign: "left",
                display: "flex",
                gap: "2rem",
                minHeight: "60vh",
                paddingLeft: "2rem",
                paddingRight: "2rem"
            }}>

                {/*{LEFT CONTAINER (SUGGESTED GAMES)}*/}
                <div className={homestyles.suggestedGamesColumn} style={{flex: 1, maxWidth: "600px"}}>

                    {isLoadingGames ? (
                        <p>Loading games...</p>
                    ) : games.length === 0 ? (
                        <p>No games available yet.</p>
                    ) : (
                        games.slice(0, 4).map((game: any) => (
                            <div key={game.id} className={cardStyle.glassCard} style={{
                                padding: "1rem",
                                display: "flex",
                                gap: "1rem",
                                cursor: "pointer"
                            }} onClick={() => navigate(`/user/game/${game.id}`)}>

                                <div style={{flexShrink: 0}}>
                                    <img className={homestyles.sgcImage} src={game.thumbnailUrl || chessgamePic}
                                         alt={game.name} style={{width: "150px", height: "150px", objectFit: "cover"}}/>
                                </div>

                                <div className={homestyles.sgcContent} style={{flex: 1}}>
                                    <h2 style={{marginTop: 0}}>{game.name}</h2>
                                    <p className={homestyles.sgcContentDescription}>{game.description || game.genre || 'No description'}</p>

                                    <div className={homestyles.sgcTags}>
                                        {game.tags?.slice(0, 2)?.map((t: string) => (
                                            <p key={t} className={homestyles.sgcTag}>{t}</p>
                                        ))}
                                    </div>

                                </div>

                            </div>
                        ))
                    )}

                </div>

                {/*{RIGHT CONTAINER (GAMES PLAYED)}*/}
                <div style={{flex: 1, padding: "1rem"}} className={cardStyle.glassCard}>
                    <h2>Your games</h2>

                    {isLoadingFavs ? (
                        <p>Loading your games...</p>
                    ) : favoriteGames.length === 0 ? (
                        <p>You haven't added any favorite games yet.</p>
                    ) : (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '1rem'
                        }}>
                            {favoriteGames.map((g: any) => (
                                <div key={g.id} className={cardStyle.simpleBlurCard} style={{
                                    padding: '1rem',
                                    textAlign: 'center',
                                    cursor: 'pointer'
                                }} onClick={() => navigate(`/user/game/${g.id}`)}>
                                    <img src={g.thumbnailUrl} alt={g.name} style={{
                                        width: '100%',
                                        height: '200px',
                                        objectFit: 'cover',
                                        borderRadius: '8px'
                                    }}/>
                                    <h4 style={{margin: '0.5rem 0'}}>{g.name}</h4>
                                    <p style={{margin: 0, opacity: 0.8}}>{g.genre}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>


        </div>


    );
}

