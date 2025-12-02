import Navbar from "../components/Navbar.tsx";
import bg from "../components/backgrounds.module.css"
import homestyles from "../components/homepagestyle.module.css";
import gamepagestyles from "../components/gamespagestyle.module.css"
import cardStyle from "../components/GlassEffect.module.css"
// import gameDetails from "../components/gameDetailStyle.module.css"
import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {getAllGames} from "../services/apiBackend.ts";


export default function GamesPage() {
    const [games, setGames] = useState<any>([])
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
        async function fetchGames() {
            try {
                const data = await getAllGames();
                setGames(data);
            } catch (err) {
                console.error("Failed to fetch games:", err);
            }
        }

        fetchGames();
    }, []);

    return (
        <div className={bg.gamePageBg}>
            <Navbar/>

            <div className={homestyles.introHeader}>

                <h1 style={{marginBottom: "0px"}}>Browse All Games</h1>
                <p>Browse and play a game of your choice for free <br/> and you can also
                    invite your friends to play along.</p>

            </div>

            <div className={homestyles.headings}>

                <h3 style={{fontWeight: 900}}>Games Available</h3>

            </div>

            {/*Parent Game DIV (CONTAINER) -> ORANGE*/}
            <div>

                {/*CHILD GAME ROW -> RED*/}
                <div style={{

                    display: "flex",
                    justifyContent: "space-around",
                    height: "50%",
                    textAlign: "left",
                    flexWrap: "wrap",
                    gap: "3rem",


                }}>
                    {games.map((game, index) => (
                        <div
                            key={game.id}
                            className={cardStyle.glassCard}
                            style={{
                                padding: "1rem",
                                transform:
                                    hoveredIndex === index ? "scale(1.05)" : "scale(1)",
                                transition: "transform 0.3s ease",
                                width: "250px",
                            }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <Link
                                to={`/user/game/${game.id}`}
                                style={{textDecoration: "none", color: "inherit"}}
                            >
                                <img
                                    className={gamepagestyles.row1Img}
                                    src={game.thumbnailUrl}
                                    alt={`${game.name} picture`}
                                />
                                <h2>{game.name}</h2>
                                <p> By {game.creator || "Unknown Creator"}</p>
                            </Link>
                        </div>
                    ))}

                </div>

            </div>


        </div>
    );


}