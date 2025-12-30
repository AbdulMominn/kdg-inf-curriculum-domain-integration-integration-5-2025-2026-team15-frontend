import {useEffect, useState} from "react";
import {useCurrentPlayer} from "../hooks/useCurrentPlayer";
import {usePlayerFriends} from "../hooks/usePlayerFriends";
import {inviteToLobby, getLobbyById} from "../services/apiBackend";
import styles from "../styles/invite-modal-lobby-style.module.css";
import {useLeaveLobby} from "../hooks/useLeaveLobby.ts";
import {useToggleReady} from "../hooks/useToggleReady.ts";
import {useStartGame} from "../hooks/useStartGame.ts";

interface InviteModalProps {
    lobbyId: string;
    maxPlayers?: number;
    onClose: () => void;
    onOpponentJoined: (opponentName: string, opponentAvatarUrl?: string) => void;
}

export default function InviteModal({
                                        lobbyId,
                                        maxPlayers = 2,
                                        onClose,
                                        onOpponentJoined
                                    }: InviteModalProps) {
    const {data: player} = useCurrentPlayer();
    const {data: friends} = usePlayerFriends();

    const leaveMutation = useLeaveLobby(lobbyId, onClose);
    const toggleReadyMutation = useToggleReady(lobbyId);
    const startGameMutation = useStartGame();

    const [invitedIds, setInvitedIds] = useState<string[]>([]);
    const [playerStates, setPlayerStates] = useState<{
        id?: string;
        name: string;
        avatarUrl?: string;
        ready: boolean;
    }[]>([]);

    // Change 1: Initialize playerStates with the current player
    useEffect(() => {
        if (player) {
            setPlayerStates([{
                id: player.id,
                name: player.username,
                avatarUrl: player.avatarUrl,
                ready: false
            }]);
        }
    }, [player]);
    
    useEffect(() => {
        const interval = setInterval(async () => {
            const lobby = await getLobbyById(lobbyId);
            setPlayerStates((lobby?.participants ?? []).map(p => ({
                id: p.playerId, 
                name: p.displayName, 
                avatarUrl: null,
                ready: p.isReady
            })));
            
            // Check if game URLs are available and redirect current player
            if (lobby?.playerGameUrls && player?.id && lobby.playerGameUrls[player.id]) {
                const gameUrl = lobby.playerGameUrls[player.id];
                console.log('Game started! Redirecting to:', gameUrl);
                window.location.href = gameUrl;
            }
        }, 1000);
        
        return () => clearInterval(interval);
    }, [lobbyId, player?.id]);

    // Change 2: Handle inviting friends
    const handleInvite = async (friendId: string, friendName: string, friendAvatar?: string) => {
        try {
            await inviteToLobby(lobbyId, friendId);
            setInvitedIds(prev => [...prev, friendId]);
            setPlayerStates(prev => [...prev, {id: friendId, name: friendName, avatarUrl: friendAvatar, ready: false}]);
            onOpponentJoined(friendName, friendAvatar);
        } catch (err) {
            console.error("Failed to invite friend", err);
        }
    };

    // Change 3: Toggle ready state locally when mutation succeeds
    const handleToggleReady = () => {
        toggleReadyMutation.mutate(undefined, {
            onSuccess: () => {
                setPlayerStates(prev =>
                    prev.map(p => p.id === player?.id ? {...p, ready: !p.ready} : p)
                );
            }
        });
    };

    // Change 4: Check if all players are ready
    const allReady = playerStates.length > 1 && playerStates.every(p => p.ready);

    const handleStartGame = () => {
        startGameMutation.mutate(lobbyId, {
            onSuccess: () => {
                console.log('Game started successfully');
                // The polling will handle the redirection when playerGameUrls become available
            },
            onError: (error) => {
                console.error('Failed to start game:', error);
                alert('Failed to start game. Please try again.');
            }
        });
    };

    return (
        <div className={styles.modalBackdrop}>
            <div className={styles.modalContainer}>
                <h1>Invite Player</h1>

                {/* Player slots */}
                <div className={styles.vsSection}>
                    {playerStates.concat(Array(maxPlayers - playerStates.length).fill({
                        name: "Empty",
                        ready: false
                    })).map((p, index) => (
                        <div key={index} className={styles.pfpBox}>
                            {p.avatarUrl ? <img src={p.avatarUrl} alt={p.name} className={styles.pfp}/> :
                                <div className={styles.emptyPfp}></div>}
                            <span className={styles.username}>{p.name ?? "Empty"}</span>

                            {/* Change 5: Ready button for current player */}
                            {p.id && p.id === player?.id && (
                                <button onClick={handleToggleReady}>
                                    {p.ready ? "Cancel Ready" : "Ready"}
                                </button>
                            )}

                            {/* Change 6: Show ready status for others */}
                            {p.id && p.id !== player?.id && (
                                <span>{p.ready ? "✅ Ready" : "❌ Not Ready"}</span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Friends list */}
                <div className={styles.friendsList}>
                    {friends?.map(friend => (
                        <div key={friend.id} className={styles.friendCard}>
                            <img src={friend.avatarUrl} alt={friend.username} className={styles.pfp}/>
                            <span>{friend.username}</span>
                            <button
                                disabled={invitedIds.includes(friend.id)}
                                onClick={() => handleInvite(friend.id, friend.username, friend.avatarUrl)}
                            >
                                {invitedIds.includes(friend.id) ? "Invited" : "Invite"}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Change 7: Show Start Game button if all ready */}
                {allReady && (
                    <button
                        className={styles.startButton}
                        onClick={handleStartGame}
                        disabled={startGameMutation.isPending}
                    >
                        {startGameMutation.isPending ? 'Starting...' : 'Start Game'}
                    </button>
                )}

                {/* Change 8: Exit button */}
                <button className={styles.closeButton} onClick={() => leaveMutation.mutate()}>
                    Exit
                </button>
            </div>
        </div>
    );
}




