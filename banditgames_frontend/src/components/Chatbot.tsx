import {useState} from "react";
import {type ChatResponse, sendChat} from "../services/apiBackend.ts";
import styles from "../styles/chatbot-styles.module.css";
import CardStyle from "../styles/glass-effect.module.css";
import {SiRobotframework} from "react-icons/si";
import {ImCross} from "react-icons/im";

export default function Chat() {
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState<{ user: string; bot: string }[]>([]);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleSend = async () => {
        if (!query) return;

        setMessages(prev => [...prev, {user: query, bot: ""}]);
        setLoading(true);

        try {
            const data: ChatResponse = await sendChat(query);
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].bot = data.answer;
                return newMessages;
            });
        } catch {
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].bot = "Error connecting to chatbot";
                return newMessages;
            });
        } finally {
            setLoading(false);
            setQuery("");
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSend();
    };

    return (
        <>
            {/* Floating AI button */}
            <div
                className={styles.floatingButton}
                onClick={() => setIsOpen(prev => !prev)}
            >
                <SiRobotframework size={40} style={{color: "#5f3166"}}/>
            </div>

            {/* Chat widget */}
            {isOpen && (
                <div className={styles.chatWidget + " " + CardStyle.simpleBlurCard}>
                    <div className={styles.chatHeader}>
                        <h2>Virtual Assistant </h2>
                        <button
                            className={styles.closeButton}
                            onClick={() => setIsOpen(false)}
                        >
                            <ImCross/>
                        </button>
                    </div>

                    <div className={styles.chatMessages}>
                        {messages.map((msg, i) => (
                            <div key={i} className={styles.chatMessage}>
                                <div className={styles.userMessage}>
                                    <span>You:</span>
                                    <p>{msg.user}</p>
                                </div>
                                <div className={styles.botMessage}>
                                    <span>Bot:</span>
                                    <p>{msg.bot || (loading && i === messages.length - 1 ? "Typing..." : "")}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.chatInput}>
                        <input
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            onKeyDown={handleKeyPress}
                            placeholder="Ask me anything..."
                        />
                        <button onClick={handleSend} disabled={loading}>
                            {loading ? "Sending..." : "Send"}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
