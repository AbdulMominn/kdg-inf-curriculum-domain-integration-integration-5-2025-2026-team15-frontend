import {useState} from "react";
import styles from "../styles/carousel.module.css";

interface CarouselProps {
    images: string[];
}

export function Carousel({images}: CarouselProps) {
    const [index, setIndex] = useState(0);

    const goNext = () => setIndex((prev) => (prev + 1) % images.length);
    const goPrev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <div className={styles.carousel}>
            <button className={styles.arrow} onClick={goPrev}>❮</button>

            <div className={styles.imageWrapper}>
                <img src={images[index]} className={styles.image}/>
            </div>

            <button className={styles.arrow} onClick={goNext}>❯</button>
        </div>
    );
}
