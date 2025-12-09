import cardStyle from "../styles/glass-effect.module.css";
import gameDetailStyle from "../styles/game-detail-page.module.css"

interface AchievementCardProps {
    achievement: any;
}

export default function AchievementCard({achievement}: AchievementCardProps) {
    return (
        <div className={cardStyle.glassCard + gameDetailStyle.achievementCard}>
            <div>
                <img
                    src={achievement.imageUrl}
                    alt={achievement.achievementName}
                    className={gameDetailStyle.achievementImg}
                />
            </div>
            <div>
                <h3>{achievement.achievementName}</h3>
                <p>{achievement.achievementDescription}</p>
            </div>
        </div>
    );
}
