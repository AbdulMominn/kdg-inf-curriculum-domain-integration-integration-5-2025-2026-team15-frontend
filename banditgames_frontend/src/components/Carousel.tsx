import {useState} from "react";
import styles from "../styles/carousel.module.css";

interface CarouselProps {
    images: string[];
}

export function Carousel({images}: CarouselProps) {
    const [index, setIndex] = useState(0);
    const hasImages = images.length > 0;
    const goNext = () => setIndex((prev) => (prev + 1) % images.length);
    const goPrev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <div className={styles.carousel}>
            <button className={styles.arrow} onClick={goPrev}>❮</button>

            <div className={styles.imageWrapper} style={{
                backgroundColor: hasImages ? "transparent" : "rgba(81,81,81,0.53)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
                {hasImages ? (
                    <img src={images[index]} className={styles.image}/>
                ) : (
                    <span style={{fontWeight: "bold"}}>No screenshots</span>
                )}
            </div>

            <button className={styles.arrow} onClick={goNext}>❯</button>
        </div>
    );
}
