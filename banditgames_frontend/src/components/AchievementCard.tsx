import cardStyle from "../styles/glass-effect.module.css";
import gameDetailStyle from "../styles/game-detail-page.module.css"

interface AchievementCardProps {
    achievement: any;
}

export default function AchievementCard({achievement}: AchievementCardProps) {
    return (
        <div className={cardStyle.simpleBlurCard + " " + gameDetailStyle.achievementCard}>
            <div>
                <h3>{achievement.achievementName}</h3>
                <p>{achievement.achievementDescription}</p>
            </div>
        </div>
    );
}
