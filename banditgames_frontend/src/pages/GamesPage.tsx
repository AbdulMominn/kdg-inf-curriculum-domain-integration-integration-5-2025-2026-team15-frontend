import Navbar from "../components/Navbar.tsx";
import gamePageStyles from "../styles/games-page.module.css"
import friendPageStyles from "../styles/friends-page.module.css"
import {useGames} from "../hooks/useGames.ts";
import GameCard from "../components/GameCard.tsx";
import Chat from "../components/Chatbot.tsx";


export default function GamesPage() {
    const {data: games, isFetched} = useGames();
    if (isFetched)

        return (
            <div>
                <Navbar/>
                <Chat/>

                <div className={friendPageStyles.FriendIntroHeader}>
                    <h1>Browse All Games</h1>
                    <p>Browse and play a game of your choice for free <br/> and you can also
                        invite your friends to play along.</p>
                </div>

                <div className={friendPageStyles.heading}>

                    <h3>Games Available</h3>

                </div>

                {/*Parent Game DIV (CONTAINER) -> ORANGE*/}
                <div>

                    {/*CHILD GAME ROW -> RED*/}
                    <div className={gamePageStyles.gamesRow}>
                        {games.map((game) => (
                            <GameCard
                                key={game.id}
                                id={game.id}
                                name={game.name}
                                creator={game.author}
                                thumbnailUrl={game.thumbnailUrl}
                            />
                        ))}
                    </div>

                </div>


            </div>
        );


}