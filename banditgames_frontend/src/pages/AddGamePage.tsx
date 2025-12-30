import Navbar from "../components/Navbar.tsx";
import friendPageStyle from "../styles/friends-page.module.css";
import styles from "../styles/add-game-page-style.module.css";
import {useRef, useState} from "react";
import {useRegisterGame} from "../hooks/useRegisterGame";
import defaultGameImg from "../assets/default_Game.jpg";


export function AddGamePage() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    // ---------- Register Form ----------
    const [registerForm, setRegisterForm] = useState({
        name: "",
        backendUrl: "",
        genre: "",
        thumbnailUrl: defaultGameImg,
        minPlayers: 1,
        maxPlayers: 4,
        estimatedPlaytimeMinutes: 10,
        rules: "",
        description: "",
    });


    const [imageSrc, setImageSrc] = useState(defaultGameImg);
    const [registeredGameId, setRegisteredGameId] = useState<string | null>(null);


    const {mutate: registerGame, isPending: isRegistering} = useRegisterGame({
        onSuccess: (data) => setRegisteredGameId(data.gameId)
    });


    // ---------- Handlers ----------
    const handleRegisterChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const {name, value} = e.target;

        setRegisterForm(prev => ({
            ...prev,
            [name]: ["minPlayers", "maxPlayers", "estimatedPlaytimeMinutes"].includes(name)
                ? Number(value)
                : value
        }));
    };


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                setImageSrc(result);
                setRegisterForm(prev => ({
                    ...prev,
                    thumbnailUrl: result,
                    images: [result],
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setImageSrc(e.target.value);
        setRegisterForm(prev => ({
            ...prev,
            thumbnailUrl: e.target.value,
            images: [e.target.value], // same here
        }));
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

            <div className={styles.gamePageParentContainer}>
                <div className={styles.ChildContainer}>

                    {/* ---------- RIGHT SIDE ---------- */}
                    <div className={styles.rightSubchild}>
                        <h2>Register Game</h2>

                        <div style={{display: "flex", gap: "10px"}}>
                            <div style={{flex: 2, display: "flex", flexDirection: "column"}}>
                                <label>Game Name</label>
                                <input
                                    className={friendPageStyle.searchInput}
                                    type="text"
                                    name="name"
                                    value={registerForm.name}
                                    onChange={handleRegisterChange}
                                />
                            </div>

                            <div style={{flex: 1, display: "flex", flexDirection: "column"}}>
                                <label>Author</label>
                                <input
                                    className={friendPageStyle.searchInput}
                                    type="text"
                                    value="Auto-filled from account"
                                    disabled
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
                                    value={registerForm.rules}
                                    onChange={handleRegisterChange}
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
                                    value={registerForm.description}
                                    onChange={handleRegisterChange}
                                />
                            </div>
                        </div>

                        <div style={{display: "flex", gap: "10px"}}>
                            <div style={{flex: 1, display: "flex", flexDirection: "column"}}>
                                <label>Genre</label>
                                <select
                                    name="genre"
                                    className={friendPageStyle.searchInput}
                                    value={registerForm.genre}
                                    onChange={handleRegisterChange}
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
                                    value={registerForm.estimatedPlaytimeMinutes}
                                    onChange={handleRegisterChange}
                                />
                            </div>
                        </div>

                        <div style={{display: "flex", gap: "10px", marginTop: "10px"}}>
                            <div style={{flex: 1}}>
                                <label>Min Players</label>
                                <input
                                    className={friendPageStyle.searchInput}
                                    type="number"
                                    min={1}
                                    name="minPlayers"
                                    value={registerForm.minPlayers}
                                    onChange={handleRegisterChange}
                                />
                            </div>

                            <div style={{flex: 1}}>
                                <label>Max Players</label>
                                <input
                                    className={friendPageStyle.searchInput}
                                    type="number"
                                    min={1}
                                    name="maxPlayers"
                                    value={registerForm.maxPlayers}
                                    onChange={handleRegisterChange}
                                />
                            </div>
                        </div>

                        <label style={{marginTop: "10px"}}>Backend URL</label>
                        <input
                            className={friendPageStyle.searchInput}
                            type="text"
                            name="backendUrl"
                            value={registerForm.backendUrl}
                            onChange={handleRegisterChange}
                        />

                        <button
                            style={{marginTop: "20px"}}
                            onClick={() => registerGame(registerForm)}
                            disabled={isRegistering}
                        >
                            {isRegistering ? "Registering..." : "Register Game"}
                        </button>
                    </div>

                    {/* ---------- LEFT SIDE ---------- */}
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

                        <button onClick={() => fileInputRef.current?.click()}>
                            Upload Image
                        </button>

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
            </div>


        </div>
    );
}
