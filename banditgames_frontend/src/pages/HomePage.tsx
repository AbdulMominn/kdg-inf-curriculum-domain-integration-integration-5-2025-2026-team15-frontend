import Navbar from "../components/Navbar";
import styles from "../styles/backgrounds.module.css";
import cardStyle from "../styles/glass-effect.module.css"
import homestyles from "../styles/home-page.module.css"
import chessgamePic from "../assets/chessgameImg.jpg"
import unogamePic from "../assets/unoimg.jpg"
import FirstLoginModal from "../components/FirstLoginModal.tsx";
import {useCurrentPlayer} from "../hooks/useCurrentPlayer.ts";
import {useSearchParams} from "react-router";
import {useLobbyById} from "../hooks/useLobbyById.ts";
import InviteModal from "../components/InviteModal.tsx";


export default function HomePage() {
    const {data: player, isLoading} = useCurrentPlayer();
    const [searchParams] = useSearchParams();
    const lobbyIdFromUrl = searchParams.get("lobbyId") ?? undefined;
    const {data: lobby} = useLobbyById(lobbyIdFromUrl);

    console.log(player);


    if (isLoading) return <p>Loading your profile...</p>;

    const isFirstLogin = !player


    return (

        <div className={styles.homeBg}>
            <Navbar/>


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
                height: "100vh",
                paddingLeft: "2rem"
            }}>

                {/*{LEFT CONTAINER (SUGGESTED GAMES)}*/}
                <div className={homestyles.suggestedGamesColumn}>

                    <div style={{
                        flexGrow: 0,
                        height: "30%",
                        padding: "1rem",
                        display: "flex",
                        gap: "2rem",
                        width: "500px"

                    }}
                         className={cardStyle.glassCard}>

                        {/* Left side / Image */}
                        <div>
                            <img className={homestyles.sgcImage} src={chessgamePic} alt="Chess Game Picture"/>
                        </div>

                        {/* Right side / Content */}
                        <div className={homestyles.sgcContent}>
                            <h2>Chess</h2>
                            <p className={homestyles.sgcContentDescription}>A two-player abstract strategy board
                                game
                                played on an 8x8 grid of 64 squares.</p>

                            {/* Tags */}
                            <div className={homestyles.sgcTags}>
                                <p className={homestyles.sgcTag}>AiBots</p>
                                <p className={homestyles.sgcTag}>2v2 Humans</p>
                            </div>

                        </div>


                    </div>

                    <div style={{
                        flexGrow: 0,
                        height: "30%",
                        padding: "1rem",
                        display: "flex",
                        gap: "2rem",
                        width: "500px"
                    }}
                         className={cardStyle.glassCard}>


                        {/* Left side / Image */}
                        <div>
                            <img className={homestyles.sgcImage} src={unogamePic} alt="Picture Game"/>
                        </div>

                        {/* Right side / Content */}
                        <div>
                            <h2>Uno</h2>
                            <p className={homestyles.sgcContentDescription}>First to empty their hands by matching
                                cards
                                to the discard pile by color, number, or symbol. </p>

                            {/* Tags */}
                            <div className={homestyles.sgcTags}>
                                <p className={homestyles.sgcTag}>AiBots</p>
                                <p className={homestyles.sgcTag}>2v2 Humans</p>
                            </div>

                        </div>

                    </div>

                </div>

                {/*{RIGHT CONTAINER (GAMES PLAYED)}*/}
                <div style={{flexGrow: 4, height: "40%", padding: "1rem"}} className={cardStyle.glassCard}>
                    <h1>THIRD CONTAINER</h1>
                </div>

            </div>


        </div>


    );
}

