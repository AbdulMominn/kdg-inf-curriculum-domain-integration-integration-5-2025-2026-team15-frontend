import {Link} from "react-router-dom";
import cardStyle from "../styles/glass-effect.module.css";
import gamePageStyles from "../styles/games-page.module.css";
import {useState} from "react";

interface GameCardProps {
    id: string;
    name: string;
    creator?: string;
    thumbnailUrl: string;
}

export default function GameCard({id, name, creator, thumbnailUrl}: GameCardProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className={cardStyle.glassCard}
            style={{
                transform: hovered ? "scale(1.05)" : "scale(1)",
                transition: "transform 0.3s ease",
                width: "250px",
                padding: "1rem",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <Link to={`/user/game/${id}`} style={{textDecoration: "none", color: "inherit"}}>
                <img className={gamePageStyles.row1Img} src={thumbnailUrl} alt={`${name} picture`}/>
                <h2>{name}</h2>
                <p>By {creator || "Unknown Creator"}</p>
            </Link>
        </div>
    );
}
