import bg from "../components/backgrounds.module.css"
// import pfp from "../assets/profile picture default.png";
import styles from "../components/Navbar.module.css";
import {HiMiniPencilSquare} from "react-icons/hi2";
import {BsPersonVcardFill} from "react-icons/bs";
import {IoMdCloudDone} from "react-icons/io";
import cardStyle from "../components/GlassEffect.module.css"
import {FaArrowDownShortWide, FaArrowUpShortWide} from "react-icons/fa6";
import {MdGames} from "react-icons/md";
import PlayerProfileProgress from "../components/PlayerProgress.tsx";
import {FaEquals} from "react-icons/fa";
import {useState} from "react";

export default function PlayerPage() {
    const [avatarUrl, setAvatarUrl] = useState("https://avatar.iran.liara.run/public/1");
    const [showAvatarSelector, setShowAvatarSelector] = useState(false);


    return (
        <div className={bg.PlayerPageBg} style={{height: "100vh", padding: "2rem"}}>

            <div style={{
                padding: "1rem",
                height: "65%",
                display: "flex",
                gap: "2rem",
                flexWrap: "wrap"
            }}>

                {/*Right SIDE*/}
                <div style={{width: "55%", display: "flex", flexDirection: "column", gap: "1rem"}}>

                    <div style={{display: "flex", padding: "1rem", justifyContent: "center"}}>
                        <img
                            src={avatarUrl}
                            alt="profile photo"
                            className={styles.profile}
                            style={{height: "80px", width: "80px"}}
                        />
                        <h2 style={{
                            position: "absolute", left: "33%"
                        }} onClick={() => setShowAvatarSelector(true)}><HiMiniPencilSquare/></h2>


                    </div>


                    <h3 style={{margin: "0px"}}>AbdulMomin007</h3>

                    <div style={{
                        display: "flex", flexDirection: "column", paddingLeft: "1rem",
                        alignItems: "flex-start"
                    }}>

                        <h1>Short description of the player or Bio of the player</h1>

                        <div style={{
                            display: "flex", gap: "2rem", marginTop: "15px", justifyContent: "center",
                            width: "100%"
                        }}>
                            <p><span><BsPersonVcardFill/>&nbsp;</span>Member Since : 30 Nov 25</p>
                            <p><span><IoMdCloudDone/>&nbsp;</span>Last Seen : 30 Nov 25 5:32 pm</p>

                        </div>

                    </div>

                    <div>
                        <PlayerProfileProgress/>
                    </div>


                </div>


                {/*left SIDE*/}
                <div style={{
                    display: "flex",
                    padding: "0 4rem 4rem 5rem",
                    flexDirection: "column",
                    width: "30%",
                    gap: "1rem",
                }}>

                    <div style={{padding: "1rem"}}
                         className={cardStyle.simpleBlurCard}>
                        <div style={{display: "flex", color: "#d18755"}}>
                            <h1>1509</h1>
                            <h1 style={{position: "absolute", right: "20px"}}><MdGames/></h1>
                        </div>

                        <h4 style={{marginTop: "0px"}}>Total Games Played</h4>

                    </div>

                    <div style={{display: "flex", gap: "1rem", width: "100%"}}>
                        <div style={{padding: "1rem", width: "50%"}}
                             className={cardStyle.simpleBlurCard}>
                            <div style={{display: "flex", gap: "2rem", color: "green"}}>
                                <h1>200</h1>
                                <h1 style={{position: "absolute", right: "20px"}}><FaArrowUpShortWide/></h1>
                            </div>

                            <h4 style={{marginTop: "0px"}}>Total Wins</h4>
                        </div>

                        <div style={{padding: "1rem", width: "50%"}}
                             className={cardStyle.simpleBlurCard}>
                            <div style={{display: "flex", gap: "2rem", color: "red"}}>
                                <h1>780</h1>
                                <h1 style={{position: "absolute", right: "20px"}}><FaArrowDownShortWide/></h1>
                            </div>

                            <h4 style={{marginTop: "0px"}}>Total Loses</h4>
                        </div>
                    </div>

                    <div style={{padding: "1rem"}}
                         className={cardStyle.simpleBlurCard}>
                        <div style={{display: "flex", color: "#9c999c"}}>
                            <h1>529</h1>
                            <h1 style={{position: "absolute", right: "20px"}}><FaEquals/></h1>
                        </div>

                        <h4 style={{marginTop: "0px"}}>Total Draws</h4>

                    </div>


                </div>

            </div>

            <div style={{display: "flex", backgroundColor: "blue", justifyContent: "space-between"}}>
                <h1>Favourite Games</h1>

                <div>
                    <div style={{backgroundColor: "red"}}>
                        <h1>Notification panel</h1>
                    </div>

                    <h1>Achievements</h1>

                </div>

            </div>

            {showAvatarSelector && (
                <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.5)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 999
                }}>
                    <div style={{
                        background: "#201e1e",
                        padding: "20px",
                        borderRadius: "10px",
                        width: "350px",
                        maxHeight: "400px",
                        overflowY: "auto"
                    }}>
                        <h2>Select an Avatar</h2>

                        <div style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "10px",
                            marginTop: "15px"
                        }}>
                            {Array.from({length: 20}).map((_, i) => {
                                const url = `https://avatar.iran.liara.run/public/${i + 1}`;
                                return (
                                    <img
                                        key={i}
                                        src={url}
                                        alt=""
                                        onClick={() => {
                                            setAvatarUrl(url);
                                            setShowAvatarSelector(false);
                                        }}
                                        style={{
                                            width: "70px",
                                            height: "70px",
                                            borderRadius: "50%",
                                            cursor: "pointer",
                                            border: "2px solid transparent"
                                        }}
                                    />
                                );
                            })}
                        </div>

                        <button
                            onClick={() => setShowAvatarSelector(false)}
                            style={{
                                marginTop: "20px",
                                padding: "8px 14px",
                                background: "#562f5b",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer"
                            }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}


        </div>
    );
}

