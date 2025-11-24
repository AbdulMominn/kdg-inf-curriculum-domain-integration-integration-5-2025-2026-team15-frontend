import styles from "../components/GlassEffect.module.css"
import setup from "../components/backgrounds.module.css"
import {useNavigate} from "react-router";

export default function LoginPage() {
    const navigate = useNavigate()
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            alignItems: "center",
            justifyContent: "center",
            gap: "3rem"


        }} className={setup.loginPageBg}>

            {/* Up: Text Container */}
            <div style={{color: "rgb(255,255,255)", fontWeight: 900}}>

                <h1>Welcome to BanditGames</h1>
                <p>
                    Log in to access the BanditGames platform and start playing your favorite <br/>
                    digital board games.
                    Enjoy
                    smooth gameplay, <br/>
                    smart AI opponents,
                    and a social experience <br/>
                    built for fun.
                </p>
            </div>

            {/* Down: Login Button */}
            <div className={styles.glassCard} style={{padding: "2rem", width: "50%"}}>
                <h2 style={{
                    background: "linear-gradient(90deg, #ffffff, #ff69fd)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    fontWeight: 900,
                    marginTop: "0px"
                }}>Login / Sign Up</h2>
                <p>Please Click on this button to create an account or to login your account
                    this is SSO (Single Sign-On) so you don't need to login again once logged in.</p>


                <button
                    onClick={() => navigate("/user/home")}
                    style={{
                        padding: "0.7rem 2rem",
                        margin: "20px",
                        fontSize: "1.2rem",
                        cursor: "pointer",
                        borderRadius: "30px",
                        background: "transparent",
                        border: "1px solid rgba(255, 255, 255, 0.3)",

                    }}>
                    Log In / Sign Up
                </button>
            </div>


        </div>
    );
}
