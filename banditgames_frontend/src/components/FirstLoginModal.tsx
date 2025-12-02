import {useContext, useState} from "react";
import SecurityContext from "../context/SecurityContext";
import style from "../components/FirstLoginModalstyle.module.css"


export default function FirstLoginModal() {

    const {createPlayer, loggedInUser} = useContext(SecurityContext);

    const [displayName, setDisplayName] = useState("");
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);
    const [friendRequestsEnabled, setFriendRequestsEnabled] = useState(false);

    const handleSubmit = async () => {
        await createPlayer({
            displayName,
            notificationSettings: {
                notificationsEnabled,
                friendRequestsEnabled
            }
        });

        window.location.reload();
    };

    return (
        <div className={style.modalOverlay}>
            <div className={style.modal}>
                <h2>Complete Your Profile</h2>

                <label>Display Name</label>
                <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                />

                <div className={style.toggleContainer}>
                    <span>Enable Notifications</span>
                    <label className={style.toggle}>
                        <input
                            type="checkbox"
                            checked={notificationsEnabled}
                            onChange={(e) => setNotificationsEnabled(e.target.checked)}
                        />
                        <span className={style.slider}></span>
                    </label>
                </div>

                <div className={style.toggleContainer}>
                    <span>Allow Friend Requests</span>
                    <label className={style.toggle}>
                        <input
                            type="checkbox"
                            checked={friendRequestsEnabled}
                            onChange={(e) => setFriendRequestsEnabled(e.target.checked)}
                        />
                        <span className={style.slider}></span>
                    </label>
                </div>

                <button onClick={handleSubmit}>Save and Continue</button>
            </div>
        </div>
    );
}


