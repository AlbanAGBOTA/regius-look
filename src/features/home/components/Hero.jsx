import "../styles/Heros.css";
import { useEffect, useState } from "react";

const images = [
    "/im1.png",
    "/im2.png",
    "/im3.png",
];

const Hero = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 9000); // change toutes les 9s

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="hero-container">
            <div className="hero">

                <div className="hero-text">
                    <h1>
                        <span className="bg-white">DECOUVREZ</span><br />
                        <span className="bg-white">DES VETEMENTS</span><br />
                        <span className="bg-yellow">UNIQUES, PENSEZ</span><br />
                        <span>POUR VOTRE STYLE</span>
                    </h1>

                    <p className="hero-subtitle">
                        Regius look, là où commence votre style.
                    </p>

                    <button className="cta-button">
                        La boutique
                    </button>
                </div>

                {/* IMAGE SLIDER */}
                <div className="hero-img-container">
                    <div className="hero-slash slash-1"></div>
                    <div className="hero-slash slash-2"></div>

                    {images.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            className={`hero-model ${i === index ? "active" : ""}`}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Hero;