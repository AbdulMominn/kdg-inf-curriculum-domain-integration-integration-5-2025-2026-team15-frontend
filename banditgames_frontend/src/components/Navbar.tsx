import styles from "../styles/navbar.module.css";
import pfp from "../assets/profile picture default.png"
import Nicon from "../assets/notificationIcon.png"
import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {keycloak} from "../context/SecurityContextProvider.tsx";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);


    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = () => {
        if (keycloak) {
            keycloak.logout({
                redirectUri: window.location.origin
            });
        }
    };

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>


            {/* Search Bar */}
            <div className={styles.searchContainer}>
                <img src="/banditGamesLogo.png" alt="BanditGamesLogo" className={styles.logo}/>
                <input
                    type="text"
                    placeholder="Search games..."
                    className={styles.searchInput}
                />
            </div>

            {/* Left Nav Links */}
            <div className={styles.navItems}>
                <a href="/user/home">Home</a>
                <a href="/user/games">Games</a>
                <a href="/user/friends">Friends</a>
                <a href="/user/aboutus">About Us</a>
            </div>

            {/* Right side */}
            <div className={styles.right}>
                <div className={styles.bellWrapper}>
                    <img src={Nicon} alt="Notification Icon" className={styles.bell}/>
                    <span className={styles.bellBadge}></span>
                </div>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className={styles.logoutButton}
                    style={{
                        marginLeft: "15px",
                        cursor: "pointer",
                        backgroundColor: "#7c110a",
                        fontWeight: 900,
                        borderRadius: "20px"
                    }}
                >
                    Logout
                </button>
                <Link to="/user/profile">
                    <img
                        src={pfp}
                        alt="profile photo"
                        className={styles.profile}
                    />
                </Link>
            </div>
        </nav>
    );
}
