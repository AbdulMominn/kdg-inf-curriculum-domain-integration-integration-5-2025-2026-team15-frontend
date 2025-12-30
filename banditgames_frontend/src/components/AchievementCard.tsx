import cardStyle from "../styles/glass-effect.module.css";
import gameDetailStyle from "../styles/game-detail-page.module.css"

interface AchievementCardProps {
    achievement: any;
    isOwned?: boolean;
    friendsWithAchievement?: any[];
}

export default function AchievementCard({achievement, isOwned = false, friendsWithAchievement = []}: AchievementCardProps) {
    return (
        <div className={`${cardStyle.simpleBlurCard} ${gameDetailStyle.achievementCard} ${isOwned ? gameDetailStyle.achievementOwned : ''}`}>
            <div>
                <h3>{achievement.achievementName}</h3>
                <p>{achievement.achievementDescription}</p>
                {isOwned && (
                    <div className={gameDetailStyle.achievementStatus}>
                        <span className={gameDetailStyle.ownedBadge}>✓ You have this</span>
                    </div>
                )}
                {friendsWithAchievement.length > 0 && (
                    <div className={gameDetailStyle.friendsSection}>
                        <p className={gameDetailStyle.friendsText}>
                            Friends with this: {friendsWithAchievement.map(f => f.displayName || f.username).join(', ')}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
