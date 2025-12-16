import {useState} from "react";
import style from "../styles/first-login-modal-style.module.css"
import {FaDiceFive} from "react-icons/fa";
import {useCreatePlayer} from "../hooks/useCreatePlayer.ts";


export default function FirstLoginModal() {

    const {mutate: createPlayer, isPending} = useCreatePlayer();
    const [displayName, setDisplayName] = useState("");
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);
    const [friendRequestsEnabled, setFriendRequestsEnabled] = useState(false);
    const [bio, setBio] = useState("");
    const [avatarUrl, setAvatarUrl] = useState(
        `https://api.dicebear.com/9.x/lorelei/svg?seed=default`
    );
    const dicebearAvatar = (seed) =>
        `https://api.dicebear.com/9.x/lorelei/svg?seed=${encodeURIComponent(seed)}`;

    const randomizeAvatar = () => {
        const seed = `user-${Math.floor(Math.random() * 100000)}`;
        setAvatarUrl(dicebearAvatar(seed));
    };

    const handleSubmit = () => {
        createPlayer({
            avatarUrl,
            bio,
            displayName,
            notificationSettings: {
                notificationsEnabled,
                friendRequestsEnabled,
            },
        });
    };

    return (
        <div className={style.modalOverlay}>
            <div className={style.modal}>
                <h2>Complete Your Profile</h2>

                <div className={style.pfpDiv}>
                    <img
                        src={avatarUrl}
                        alt="profile photo"
                    />
                    <h2
                        onClick={randomizeAvatar}
                        title="Randomize Avatar"
                    >
                        <FaDiceFive/>
                    </h2>
                </div>

                <label>Your Bio</label>
                <input
                    type="text"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                />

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

                <button onClick={handleSubmit} disabled={isPending}>
                    {isPending ? "Saving..." : "Save and Continue"}
                </button>
            </div>

        </div>


    );
}


