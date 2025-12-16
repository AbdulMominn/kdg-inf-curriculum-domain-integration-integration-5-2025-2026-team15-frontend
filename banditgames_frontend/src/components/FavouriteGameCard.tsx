import {useState} from "react";
import {useNavigate} from "react-router";
import styles from "../styles/fav-game-card.module.css";

interface GameCardProps {
    game: {
        id: string;
        title: string;
        imageUrl: string;
        description: string;
        genre: string;
        minPlayers: number;
        maxPlayers: number;
    };
}

export function FavouriteGameCard({game}: GameCardProps) {
    const [hovered, setHovered] = useState(false);
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/user/game/${game.id}`);
    };

    return (
        <div
            className={styles.card}
            onClick={handleClick}
            style={{cursor: "pointer"}}
        >
            <div
                className={styles.imageContainer}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <img
                    src={game.imageUrl}
                    alt={game.title}
                    className={styles.image}
                />
                
                <div className={styles.overlay}
                     style={{
                         transform: hovered ? "translateY(0)" : "translateY(100%)",
                         opacity: hovered ? 1 : 0,
                     }}>
                    <p>{game.description}</p>
                    <p>
                        <strong>Genre:</strong> {game.genre}
                    </p>
                    <p>
                        <strong>Players:</strong>{" "}
                        {game.minPlayers} - {game.maxPlayers}
                    </p>
                </div>

            </div>

            <h2 className={styles.title}>{game.title}</h2>
        </div>
    );
}

