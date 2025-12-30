import Navbar from "../components/Navbar.tsx";
import friendPageStyle from "../styles/friends-page.module.css";
import styles from "../styles/add-game-page-style.module.css";
import cardStyle from "../styles/glass-effect.module.css";
import {useEffect, useRef, useState} from "react";
import {useRegisterGame} from "../hooks/useRegisterGame";
import {useUpdateGame} from "../hooks/useUpdateGame.ts";
import defaultGameImg from "../assets/default_Game.jpg";
import {useGameById} from "../hooks/useGameById.ts";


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
        name: "",
        author: "",
        rules: "",
        description: "",
        estimatedPlaytimeMinutes: 1,
        thumbnailUrl: defaultGameImg,
        genre: "",
    });

    const [imageSrc, setImageSrc] = useState(defaultGameImg);
    const [registeredGameId, setRegisteredGameId] = useState<string | null>(null);
    const {data: existingGame, isLoading: isLoadingExisting} = useGameById(registeredGameId);


    const {mutate: registerGame, isPending: isRegistering} = useRegisterGame({
        onSuccess: (data) => setRegisteredGameId(data.gameId)
    });

    const updateGameMutation = useUpdateGame(registeredGameId);

    useEffect(() => {
        if (existingGame) {
            setUpdateForm({
                name: existingGame.name || "",
                author: existingGame.author || "",
                rules: existingGame.rules || "",
                description: existingGame.description || "",
                estimatedPlaytimeMinutes: existingGame.estimatedPlaytimeMinutes || 1,
                thumbnailUrl: existingGame.thumbnailUrl || defaultGameImg,
                genre: existingGame.genre || "",
            });
            if (existingGame.thumbnailUrl) {
                setImageSrc(existingGame.thumbnailUrl);
            }
        }
    }, [existingGame]);

    // ---------- Handlers ----------
    const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;
        setRegisterForm(prev => ({...prev, [name]: value}));
    };

    const handleUpdateChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const {name, value} = e.target;
        setUpdateForm(prev => ({
            ...prev,
            [name]: name === "estimatedPlaytimeMinutes" ? Number(value) : value,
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

            <div className={friendPageStyle.FriendIntroHeader}>
                <h1>Add Game</h1>
                <p>Here You can add your games just add an image
                    and screenshots of your game <br/> you can also add the game later through api
                    automatically <br/> just register the game in our platform you'll get an id use <br/>
                    that to add you game externally.</p>
            </div>

            {/* ---------- Page Heading ---------- */}
            <div className={friendPageStyle.heading}>
                <h3>Add Game</h3>
            </div>

            <div className={styles.addGamePageRegisterParent}>
                {/* ---------- Simple Register Form ---------- */}
                <div className={styles.registerForm + " " + cardStyle.simpleBlurCard}>
                    <div>
                        <h1>Register Game</h1>
                    </div>
                    <label>Game Name</label>
                    <input
                        type="text"
                        name="name"
                        className={friendPageStyle.searchInput}
                        value={registerForm.name}
                        onChange={handleRegisterChange}
                    />

                    <label>Backend URL</label>
                    <input
                        type="text"
                        name="backendUrl"
                        className={friendPageStyle.searchInput}
                        value={registerForm.backendUrl}
                        onChange={handleRegisterChange}
                    />

                    <label>Genre</label>
                    <select
                        name="genre"
                        value={registerForm.genre}
                        className={friendPageStyle.searchInput}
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
                    {isLoadingExisting ? (
                        <p>Loading game details from database...</p>
                    ) : (

                        <div className={styles.ChildContainer}>

                            <div className={styles.rightSubchild}>
                                <h2>Game Details (ID: {registeredGameId})</h2>

                                {/* CHANGE 3: Connected name, author, and rules to the UpdateForm state */}
                                <div style={{display: "flex", gap: "10px"}}>
                                    <div style={{flex: 2, display: "flex", flexDirection: "column"}}>
                                        <label>Game Name</label>
                                        <input
                                            className={friendPageStyle.searchInput}
                                            type="text"
                                            name="name"
                                            value={updateForm.name}
                                            onChange={handleUpdateChange}
                                        />
                                    </div>
                                    <div style={{flex: 1, display: "flex", flexDirection: "column"}}>
                                        <label>Author</label>
                                        <input
                                            className={friendPageStyle.searchInput}
                                            type="text"
                                            name="author"
                                            value={updateForm.author}
                                            onChange={handleUpdateChange}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <div style={{flex: 1, display: "flex", flexDirection: "column", marginTop: "10px"}}>
                                        <label>Rules</label>
                                        <input
                                            className={friendPageStyle.searchInput}
                                            type="text"
                                            name="rules"
                                            value={updateForm.rules}
                                            onChange={handleUpdateChange}
                                            placeholder="Enter game rules"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <div style={{flex: 1, display: "flex", flexDirection: "column"}}>
                                        <label>Description</label>
                                        <textarea
                                            className={friendPageStyle.searchInput}
                                            rows={4}
                                            name="description"
                                            value={updateForm.description}
                                            onChange={handleUpdateChange}
                                        />
                                    </div>
                                </div>

                                {/* CHANGE 4: Integrated Genre and Playtime with the UpdateForm state */}
                                <div style={{display: "flex", gap: "10px"}}>
                                    <div style={{flex: 1, display: "flex", flexDirection: "column"}}>
                                        <label>Genre</label>
                                        <select
                                            name="genre"
                                            className={friendPageStyle.searchInput}
                                            value={updateForm.genre}
                                            onChange={handleUpdateChange}
                                        >
                                            <option value="">Select genre</option>
                                            <option value="ACTION">ACTION</option>
                                            <option value="ADVENTURE">ADVENTURE</option>
                                            <option value="RPG">RPG</option>
                                            <option value="STRATEGY">STRATEGY</option>
                                            <option value="SIMULATION">SIMULATION</option>
                                            <option value="SPORTS">SPORTS</option>
                                            <option value="PUZZLE">PUZZLE</option>
                                            <option value="RACING">RACING</option>
                                            <option value="FIGHTING">FIGHTING</option>
                                            <option value="PLATFORMER">PLATFORMER</option>
                                            <option value="SHOOTER">SHOOTER</option>
                                            <option value="HORROR">HORROR</option>
                                            <option value="CASUAL">CASUAL</option>
                                            <option value="EDUCATIONAL">EDUCATIONAL</option>
                                            <option value="PARTY">PARTY</option>
                                            <option value="BOARD">BOARD</option>
                                            <option value="CARD">CARD</option>
                                        </select>
                                    </div>
                                    <div style={{flex: 0.5, display: "flex", flexDirection: "column"}}>
                                        <label>Estimated Playtime (Min)</label>
                                        <input
                                            className={friendPageStyle.searchInput}
                                            type="number"
                                            name="estimatedPlaytimeMinutes"
                                            min={1}
                                            value={updateForm.estimatedPlaytimeMinutes}
                                            onChange={handleUpdateChange}
                                        />
                                    </div>
                                </div>

                                {/* CHANGE 5: Final Update Trigger */}
                                <button
                                    onClick={() => updateGameMutation.mutate(updateForm)}
                                    style={{marginTop: "20px"}}
                                >
                                    {updateGameMutation.isPending ? "Updating..." : "Update Game Information"}
                                </button>
                            </div>

                            <div className={styles.leftSubchild}>
                                <img
                                    src={imageSrc}
                                    alt="placeholder"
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
                                <p>OR</p>

                                <label>Add Image Url</label>
                                <input
                                    className={friendPageStyle.searchInput}
                                    type="text"
                                    placeholder="Enter image URL"
                                    onChange={handleUrlChange}
                                />
                            </div>
                        </div>

                    )}
                </div>
            )}
        </div>
    );
}
