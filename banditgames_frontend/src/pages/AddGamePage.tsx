import Navbar from "../components/Navbar.tsx";
import friendPageStyle from "../styles/friends-page.module.css";
import styles from "../styles/add-game-page-style.module.css";
import {useRef, useState} from "react";
import {useRegisterGame} from "../hooks/useRegisterGame";
import {useUpdateGame} from "../hooks/useUpdateGame.ts";
import defaultGameImg from "../assets/default_Game.jpg";

export default function AddGamePage() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    // ---------- Register Form ----------
    const [registerForm, setRegisterForm] = useState({
        name: "",
        backendUrl: "",
        genre: "",
    });

    // ---------- Update Form ----------
    const [updateForm, setUpdateForm] = useState({
        author: "",
        description: "",
        estimatedPlaytimeMinutes: 1,
        thumbnailUrl: defaultGameImg,
    });

    const [imageSrc, setImageSrc] = useState(defaultGameImg);
    const [registeredGameId, setRegisteredGameId] = useState<string | null>(null);

    const {mutate: registerGame, isPending: isRegistering} = useRegisterGame({
        onSuccess: (data) => setRegisteredGameId(data.gameId), // store registered gameId
    });

    const updateGameMutation = useUpdateGame(registeredGameId);

    // ---------- Handlers ----------
    const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;
        setRegisterForm(prev => ({...prev, [name]: value}));
    };

    const handleUpdateChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        setUpdateForm(prev => ({
            ...prev,
            [name]: ["estimatedPlaytimeMinutes"].includes(name) ? Number(value) : value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                setImageSrc(result);
                setUpdateForm(prev => ({...prev, thumbnailUrl: result}));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setImageSrc(e.target.value);
        setUpdateForm(prev => ({...prev, thumbnailUrl: e.target.value}));
    };

    return (
        <div>
            <Navbar/>

            {/* ---------- Page Heading ---------- */}
            <div className={friendPageStyle.heading}>
                <h3>Add Game</h3>
            </div>

            <div style={{marginBottom: "30px"}}>
                {/* ---------- Simple Register Form ---------- */}
                <div>
                    <label>Game Name</label>
                    <input
                        type="text"
                        name="name"
                        value={registerForm.name}
                        onChange={handleRegisterChange}
                    />

                    <label>Backend URL</label>
                    <input
                        type="text"
                        name="backendUrl"
                        value={registerForm.backendUrl}
                        onChange={handleRegisterChange}
                    />

                    <label>Genre</label>
                    <select
                        name="genre"
                        value={registerForm.genre}
                        onChange={handleRegisterChange}
                    >
                        <option value="">Select genre</option>
                        {[
                            "ACTION", "ADVENTURE", "RPG", "STRATEGY", "SIMULATION", "SPORTS", "PUZZLE",
                            "RACING", "FIGHTING", "PLATFORMER", "SHOOTER", "HORROR", "CASUAL", "EDUCATIONAL",
                            "PARTY", "BOARD", "CARD"
                        ].map(g => <option key={g} value={g}>{g}</option>)}
                    </select>

                    <button
                        onClick={() => registerGame(registerForm)}
                        disabled={isRegistering}
                    >
                        {isRegistering ? "Registering..." : "Register Game"}
                    </button>
                </div>
            </div>

            {/* ---------- Update Form: Visible only after registration ---------- */}
            {registeredGameId && (
                <div className={styles.gamePageParentContainer}>
                    <div className={styles.ChildContainer}>
                        {/* Right side: Details */}
                        <div className={styles.rightSubchild}>
                            <h2>Additional Game Details</h2>

                            <label>Author</label>
                            <input
                                className={friendPageStyle.searchInput}
                                type="text"
                                name="author"
                                value={updateForm.author}
                                onChange={handleUpdateChange}
                            />

                            <label>Description</label>
                            <textarea
                                className={friendPageStyle.searchInput}
                                rows={4}
                                name="description"
                                value={updateForm.description}
                                onChange={handleUpdateChange}
                            />

                            <label>Estimated Playtime (minutes)</label>
                            <input
                                className={friendPageStyle.searchInput}
                                type="number"
                                name="estimatedPlaytimeMinutes"
                                min={1}
                                value={updateForm.estimatedPlaytimeMinutes}
                                onChange={handleUpdateChange}
                            />

                            <button
                                style={{marginTop: "20px"}}
                                onClick={() =>
                                    updateGameMutation.mutate({
                                        ...updateForm,
                                        name: registerForm.name, // Change 1: keep registered name
                                        genre: registerForm.genre, // Change 2: keep registered genre
                                    })
                                }
                                disabled={updateGameMutation.isPending}
                            >
                                {updateGameMutation.isPending ? "Saving..." : "Save Game"}
                            </button>
                        </div>

                        {/* Left side: Thumbnail */}
                        <div className={styles.leftSubchild}>
                            <img
                                src={imageSrc}
                                alt="thumbnail"
                                style={{width: "370px", borderRadius: "20px"}}
                            />
                            <input
                                type="file"
                                accept="image/*"
                                style={{display: "none"}}
                                ref={fileInputRef}
                                onChange={handleFileChange}
                            />
                            <button onClick={() => fileInputRef.current?.click()}>Upload Image</button>
                            <label>Add Image URL</label>
                            <input
                                className={friendPageStyle.searchInput}
                                type="text"
                                placeholder="Enter image URL"
                                onChange={handleUrlChange}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
