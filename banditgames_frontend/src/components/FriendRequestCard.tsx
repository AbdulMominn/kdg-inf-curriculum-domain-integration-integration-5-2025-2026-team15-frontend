import CardStyle from "../styles/glass-effect.module.css";
import friendPageStyle from "../styles/friends-page.module.css";
import profilePic from "../assets/profile picture default.png";
import {usePlayerById} from "../hooks/usePlayerById.ts";


interface FriendRequestCardProps {
    notification: any;
    onAccept: (id: string) => void;
    onReject: (id: string) => void;
}

export default function FriendRequestCard({notification, onAccept, onReject}: FriendRequestCardProps) {
    const {data: actor, isLoading} = usePlayerById(notification.actorId);

    return (
        <div className={CardStyle.simpleBlurCard}
             style={{marginBottom: "10px", display: "flex", flexDirection: "column", gap: "1rem"}}>

            <div style={{display: "flex", alignItems: "center"}}>
                <img
                    src={profilePic}
                    alt="actor avatar"
                    style={{width: "50px"}}
                />
                <div style={{flex: 1}}>
                    <strong>{notification.title}</strong>
                    <p style={{margin: 0, fontSize: "0.9rem", fontWeight: 600}}>{notification.message}</p>
                    {isLoading ? (
                        <p style={{margin: 0, fontSize: "0.9rem"}}>Loading...</p>
                    ) : (
                        <p style={{margin: 0, fontSize: "0.8rem"}}>
                            From: @{actor?.username}
                        </p>
                    )}
                </div>
            </div>

            <div style={{display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "12px"}}>
                <button className={friendPageStyle.sendRequestBtn} onClick={() => onAccept(notification.id)}>
                    Accept
                </button>
                <button className={friendPageStyle.rejectRequestBtn} onClick={() => onReject(notification.id)}>
                    Reject
                </button>
            </div>

        </div>
    );
}
