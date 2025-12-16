import {useEffect, useState} from "react";
import type {Player} from "../model/Player.ts";

type SkillLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";

const LEVEL_ORDER: SkillLevel[] = ["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT"];

interface PlayerProfileProgressProps {
    player: Player;
}

const ACHIEVEMENT_WEIGHT = 2;
const WIN_WEIGHT = 0.05;
const POINTS_PER_LEVEL = 100;

export function PlayerProfileProgress({player}: PlayerProfileProgressProps) {
    const [level, setLevel] = useState<SkillLevel>(player?.settings?.preferredSkillLevel || "BEGINNER");
    const [progress, setProgress] = useState(0);

    const calculateScore = () => {
        const wins = player.stats?.wins || 0;
        const achievementPoints = 0;
        return achievementPoints * ACHIEVEMENT_WEIGHT + wins * WIN_WEIGHT;
    };

    const updateProgress = () => {
        let score = calculateScore();
        let currentIndex = LEVEL_ORDER.indexOf(level);
        let newLevel: SkillLevel = level;

        while (score >= POINTS_PER_LEVEL && currentIndex < LEVEL_ORDER.length - 1) {
            score -= POINTS_PER_LEVEL;
            currentIndex++;
            newLevel = LEVEL_ORDER[currentIndex];
            setLevel(newLevel);
            console.log("LEVEL UP →", newLevel);
        }

        setProgress((score / POINTS_PER_LEVEL) * 100);
    };

    useEffect(() => {
        if (player) updateProgress();
    }, [player]);

    return (
        <div style={{marginTop: "30px", display: "flex", flexDirection: "column"}}>
            <div style={{display: "flex", justifyContent: "space-between", marginTop: "2rem"}}>
                <p style={{color: "#e9a4fd", fontWeight: 500}}>
                    <strong style={{marginRight: "20px", color: "white"}}>Level:</strong>
                    {level}
                </p>
                <p><strong>Achievement Points:</strong> 0 </p>
            </div>

            <div style={{display: "flex", gap: "2rem"}}>
                <div
                    style={{
                        height: "18px",
                        background: "#ddd",
                        borderRadius: "12px",
                        overflow: "hidden",
                        marginTop: 10,
                        width: "95%",
                    }}
                >
                    <div
                        style={{
                            height: "100%",
                            width: `${progress}%`,
                            background: "linear-gradient(to right, #4f2f58, #562f5b )",
                            transition: "width 0.4s ease",
                        }}
                    />
                </div>

                <div>
                    <h2>{LEVEL_ORDER.indexOf(level) + 1}</h2>
                </div>
            </div>
        </div>
    );
}

{/*<p style={{marginTop: 8}}>Progress: {progress.toFixed(1)}%</p>*/
}