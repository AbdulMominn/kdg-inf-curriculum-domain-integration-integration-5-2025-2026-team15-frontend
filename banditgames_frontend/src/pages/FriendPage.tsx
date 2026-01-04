import Navbar from "../components/Navbar.tsx";
import friendPageStyle from "../styles/friends-page.module.css"
import friendIcon from "../assets/high-five.png"
import profilePic from "../assets/profile picture default.png"
import CardStyle from "../styles/glass-effect.module.css"
import {useContext, useState} from "react";
import {usePlayers} from "../hooks/usePlayers.ts";
import {usePlayerFriends} from "../hooks/usePlayerFriends.ts";
import {useSendFriendRequest} from "../hooks/useSendFriendRequest.ts";
import {usePlayerNotifications} from "../hooks/usePlayerNotifications.ts";

import FriendRequestCard from "../components/FriendRequestCard.tsx";
import {useRejectNotification} from "../hooks/useRejectNotification.ts";
import {useAcceptNotification} from "../hooks/useAcceptNotification.ts";
import SecurityContext from "../context/SecurityContext.ts";
import {useRemoveFriend} from "../hooks/useRemoveFriend.ts";
import Chat from "../components/Chatbot.tsx";

export default function FriendPage() {
    const {loggedInUser} = useContext(SecurityContext)
    const {data: players} = usePlayers()
    const {data: notifications} = usePlayerNotifications()
    const removeFriend = useRemoveFriend();
    const acceptNotification = useAcceptNotification();
    const rejectNotification = useRejectNotification();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const {data: friends} = usePlayerFriends();
    const [searchTerm, setSearchTerm] = useState("");
    const sendRequest = useSendFriendRequest();
    const friendRequests = notifications?.filter(
        n =>
            n.type === "FRIEND_REQUEST" &&
            (n.status === "DELIVERED" || n.status === "READ" || n.status === "DISMISSED")
    );

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);


    const friendIds = (friends ?? []).map(f => f.id);


    const filteredPlayers = (players ?? [])
        .filter(p => p.id !== loggedInUser?.id) // we have to filter ourselves
        .filter(p => !friendIds.includes(p.id))
        .filter(p => {
            const term = searchTerm.toLowerCase();
            return (
                p.username.toLowerCase().includes(term) ||
                p.displayName.toLowerCase().includes(term)
            );
        });

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };


    return (
        <div>
            <Navbar/>
            <Chat/>

            <div className={friendPageStyle.FriendIntroHeader}>
                <h1>Friends</h1>
                <p>Here are all of your friends and you can also
                    search and send friends requests <br/> to other new gamers you want to play with.
                    You can also <br/> remove a friend that is no longer active.</p>
            </div>

            <div className={friendPageStyle.heading}>

                <h3>Your Friends</h3>

            </div>

            {/*Parent Game DIV (CONTAINER) -> ORANGE*/}
            <div className={friendPageStyle.parentDiv}>

                <div className={friendPageStyle.childDiv}>

                    {/* Left Side*/}
                    <div className={friendPageStyle.childDivLeft}>

                        {/* If no friends */}
                        {(friends ?? []).length === 0 && (
                            <h3 style={{textAlign: "center", opacity: 0.7}}>
                                No friends added yet. Add Player <br/> to see all the accepted friends here.
                            </h3>
                        )}

                        {/*Friends List*/}
                        {(friends ?? []).map(friend => (
                            <div key={friend.id} className={CardStyle.simpleBlurCard}>

                                <div className={friendPageStyle.childDivLeftChildImg}>
                                    <img src={profilePic} alt="friend avatar" style={{width: "60px"}}/>
                                    <button
                                        onClick={() => {
                                            if (!window.confirm(`Remove ${friend.username} from friends?`)) {
                                                return;
                                            }

                                            removeFriend.mutate(friend.id, {
                                                onError: () => {
                                                    alert("Failed to remove friend");
                                                }
                                            });
                                        }}

                                    >Remove Friend
                                    </button>
                                </div>

                                <div style={{textAlign: "left"}}>
                                    <h3 style={{marginTop: "5px", marginBottom: "0px"}}>
                                        {friend.displayName}
                                    </h3>
                                    <p>@{friend.username}</p>
                                </div>

                            </div>
                        ))}


                    </div>


                    {/*Right Side*/}
                    <div className={friendPageStyle.childDivRight}>

                        {/*Add Friends*/}
                        <div className={friendPageStyle.childDivRightFirstContainer}>
                            <img src={friendIcon} alt="Friend logo" style={{width: "150px", height: "auto"}}/>
                            <h1>Add Friends</h1>
                            <p>Click on this button below to add new player/friends</p>
                            <button onClick={handleOpenModal}>Add Friends</button>

                        </div>

                        {/*Friend Requests*/}
                        <div className={friendPageStyle.childDivRightSecondContainer}>
                            <h1>Friend Requests</h1>

                            {friendRequests && friendRequests.length > 0 ? (friendRequests.map(n => (
                                    <FriendRequestCard
                                        key={n.id}
                                        notification={n}
                                        onAccept={(id) => acceptNotification.mutate(id)}
                                        onReject={(id) => rejectNotification.mutate(id)}
                                    />
                                ))
                            ) : (

                                <p>No friend requests yet</p>)}
                        </div>


                    </div>

                </div>


            </div>

            {/* Modal */}
            {isModalOpen && (

                <div className={friendPageStyle.modalOverlay} onClick={handleCloseModal}>
                    <div className={friendPageStyle.modalContent} onClick={e => e.stopPropagation()}>
                        <h2>Search Player's Username</h2>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={handleSearch}
                            placeholder="Type username..."
                            className={friendPageStyle.searchInput}
                        />
                        <div className={friendPageStyle.searchResults}>
                            {filteredPlayers.length > 0 ? (
                                filteredPlayers.map(player => (
                                    <div key={player.id} className={friendPageStyle.searchResultItem}>
                                        <img
                                            src={profilePic}
                                            alt={player.displayName}
                                            className={friendPageStyle.resultAvatar}
                                        />

                                        <span className={friendPageStyle.resultName}>
                                            {player.displayName}<br/>@{player.username}
                                        </span>

                                        <button
                                            className={friendPageStyle.sendRequestBtn}

                                            onClick={() => {
                                                sendRequest.mutate(
                                                    {recipientId: player.id},
                                                    {
                                                        onSuccess: () => {
                                                            alert(`Friend request sent to @${player.username}`);
                                                        },
                                                        onError: () => {
                                                            alert("Failed to send request. Maybe already sent?");
                                                        }
                                                    }
                                                );
                                            }
                                            }
                                        >
                                            Send Request
                                        </button>

                                    </div>
                                ))
                            ) : (
                                <p>No results</p>
                            )}
                        </div>

                        <button onClick={handleCloseModal} className={friendPageStyle.closeModalBtn}>Close</button>
                    </div>
                </div>

            )}


        </div>


    );


}