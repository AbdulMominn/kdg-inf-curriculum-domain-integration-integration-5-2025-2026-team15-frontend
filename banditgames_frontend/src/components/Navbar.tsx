import styles from "../styles/navbar.module.css";
import Nicon from "../assets/notificationIcon.png";
import {useCallback, useContext, useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {keycloak} from "../context/SecurityContextProvider.tsx";
import {usePlayerNotifications} from "../hooks/usePlayerNotifications";
import cardStyle from "../styles/glass-effect.module.css"
import {useDismissNotification} from "../hooks/useDismissNotification.ts";
import {useMarkNotificationAsRead} from "../hooks/useMarkNotificationAsRead.ts";
import {useNavigate} from "react-router";
import SecurityContext from "../context/SecurityContext.ts";
import {useGames} from "../hooks/useGames.ts";
import {useCurrentPlayer} from "../hooks/useCurrentPlayer.ts";
import {useJoinLobby} from "../hooks/useJoinLobby.ts";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const {isInitialised} = useContext(SecurityContext);
    const {data: player} = useCurrentPlayer();
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const markReadMutation = useMarkNotificationAsRead();
    const {data: notifications = []} = usePlayerNotifications();
    const {data: games} = useGames();
    const dismissMutation = useDismissNotification();
    const joinLobbyMutation = useJoinLobby();


    const filteredGames = searchTerm.trim()
        ? games?.filter(game =>
            game.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : [];


    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = useCallback(() => {
        if (keycloak) {
            keycloak.logout({redirectUri: window.location.origin});
        }
    }, []);

    const deliveredNotifications = notifications.filter(n => n.status === "DELIVERED");

    const handleNotificationClick = useCallback(async (n: any) => {

        //handling Friend Requests
        if (n.type === "FRIEND_REQUEST") {
            markReadMutation.mutate(n.id);
            navigate("/user/friends");
            setIsDropdownOpen(false);
            return;
        }

        // Lobby invite
        if (n.type === "LOBBY_INVITE") {
            try {
                await joinLobbyMutation.mutateAsync(n.metadata.lobbyId);

                markReadMutation.mutate(n.id);
                navigate(`/user/home?lobbyId=${n.metadata.lobbyId}`);
            } catch (e) {
                console.error("Failed to join lobby", e);
            } finally {
                setIsDropdownOpen(false);
            }
            return;
        }

    }, [markReadMutation, joinLobbyMutation, navigate]);

    const handleBellClick = useCallback(() => {
        setIsDropdownOpen(prev => !prev);
    }, []);

    const handleDismiss = useCallback((id: string) => {
        dismissMutation.mutate(id);
    }, [dismissMutation]);

    if (!isInitialised) return <div>Loading auth...</div>;
    if (!player) return <div>Loading player...</div>;

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
            {/* Search */}
            <div className={styles.searchContainer}>
                <img src="/banditGamesLogo.png" alt="BanditGamesLogo" className={styles.logo}/>
                <input
                    type="text"
                    placeholder="Search games..."
                    className={styles.searchInput}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {/*search results dropdown */}
                {searchTerm && filteredGames.length > 0 && (
                    <div className={styles.searchDropdown}>
                        {filteredGames.map(game => (
                            <div
                                key={game.id}
                                className={styles.searchResultItem}
                                onClick={() => {
                                    navigate(`/user/game/${game.id}`);
                                    setSearchTerm("");
                                }}
                            >
                                <img
                                    src={game.thumbnailUrl}
                                    alt={game.name}
                                    className={styles.searchResultImage}
                                />
                                <div>
                                    <h3>{game.name}</h3>
                                    <p>{game.genre}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}


            </div>

            {/* Nav links */}
            <div className={styles.navItems}>
                <a href="/user/home">Home</a>
                <a href="/user/games">Games</a>
                <a href="/user/friends">Friends</a>
                <a href="/user/addGame">Add games</a>
            </div>

            {/* Right section */}
            <div className={styles.right}>
                {/* Notification Bell */}
                <div className={styles.bellWrapper} onClick={handleBellClick}>
                    <img src={Nicon} alt="Notification Icon" className={styles.bell}/>
                    {deliveredNotifications.length > 0 && <span className={styles.bellBadge}></span>}

                    {isDropdownOpen && (
                        <div className={styles.notificationDropdown}>

                            {deliveredNotifications.length === 0 ? (
                                <p className={styles.noNotifications}>No notifications</p>
                            ) : (
                                deliveredNotifications.map(n => (
                                    <div
                                        key={n.id}
                                        className={`${cardStyle.simpleBlurCard} ${styles.notificationItem} ${
                                            n.status === "DELIVERED"
                                                ? styles.notificationUnread
                                                : styles.notificationRead
                                        }`}
                                        onClick={() => handleNotificationClick(n)}
                                    >
                                        <div>
                                            <strong>{n.title}</strong>
                                            <p>{n.message}</p>
                                        </div>

                                        <button
                                            className={styles.dismissBtn}
                                            onClick={e => {
                                                e.stopPropagation();
                                                handleDismiss(n.id);
                                            }}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))
                            )}

                        </div>
                    )}

                </div>

                {/* Logout */}
                <button className={styles.logoutButton} onClick={handleLogout}>
                    Logout
                </button>

                <Link to="/user/profile">
                    <img src={player?.avatarUrl} alt="profile photo"
                         className={styles.profile + " " + cardStyle.simpleBlurCard}/>
                </Link>
            </div>

        </nav>
    );
}
