import Navbar from "../components/Navbar.tsx";
import bg from "../components/backgrounds.module.css"
import homestyles from "../components/homepagestyle.module.css";
import chessgamePic from "../assets/chessgameImg.jpg"
import unogamePic from "../assets/unoimg.jpg"
import ludoPic from "../assets/ludoImg.jpg"
import monopolyPic from "../assets/monopolyImg.jpg"
import gamepagestyles from "../components/gamespagestyle.module.css"
import cardStyle from "../components/GlassEffect.module.css"
import {useState} from "react";

export default function GamesPage() {
    const [hovered, setHovered] = useState(false);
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
            <div style={{height: "100vh"}}>

                {/*CHILD GAME ROW -> RED*/}
                <div style={{

                    display: "flex",
                    justifyContent: "space-around",
                    height: "50%",
                    paddingLeft: "2rem",
                    textAlign: "left"

                }}>
                    {/*Row 1*/}

                    {/*Item1*/}
                    <div className={cardStyle.glassCard} style={{
                        padding: "1rem",
                        transform: hovered ? "scale(1.05)" : "scale(1)",
                        transition: "transform 0.3s ease"

                    }}
                         onMouseEnter={() => setHovered(true)}
                         onMouseLeave={() => setHovered(false)}
                    >

                        <img className={gamepagestyles.row1Img} src={chessgamePic} alt="Chess picture"/>
                        <h2>Chess</h2>
                        <p>By Edward Norton</p>

                    </div>

                    {/*Item2*/}
                    <div className={cardStyle.glassCard} style={{
                        padding: "1rem",
                        transform: hovered ? "scale(1.05)" : "scale(1)",
                        transition: "transform 0.3s ease"

                    }}
                         onMouseEnter={() => setHovered(true)}
                         onMouseLeave={() => setHovered(false)}>

                        <img className={gamepagestyles.row1Img} src={unogamePic} alt="uno picture"/>
                        <h2>Uno Cards</h2>
                        <p>By Pikey Blinder</p>

                    </div>

                    {/*Item3*/}
                    <div className={cardStyle.glassCard} style={{
                        padding: "1rem",
                        transform: hovered ? "scale(1.05)" : "scale(1)",
                        transition: "transform 0.3s ease"

                    }}
                         onMouseEnter={() => setHovered(true)}
                         onMouseLeave={() => setHovered(false)}>

                        <img className={gamepagestyles.row1Img} src={ludoPic} alt="ludo picture"/>
                        <h2>Ludo</h2>
                        <p>By Ahmed Ghazi</p>

                    </div>

                    {/*Item4*/}
                    <div className={cardStyle.glassCard} style={{
                        padding: "1rem",
                        transform: hovered ? "scale(1.05)" : "scale(1)",
                        transition: "transform 0.3s ease"

                    }}
                         onMouseEnter={() => setHovered(true)}
                         onMouseLeave={() => setHovered(false)}>

                        <img className={gamepagestyles.row1Img} src={monopolyPic} alt="Monopoly picture"/>
                        <h2>Monopoly</h2>
                        <p>By James Glue</p>

                    </div>

                </div>

            </div>


        </div>
    );


}