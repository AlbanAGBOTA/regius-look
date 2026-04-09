// import "../home.css";
import "../styles/Ecoture.css";

const Ecoture = () => {
    return (
        <section className="ecouture">
            <div className="eco-img">
                <img src="/im7.png" className="img-front" />
                {/* <img src="/im8.png" className="img-back" /> */}
            </div>
            <div className="eco-text">
                <h2>E - COUTURE</h2>
                <p>
                    Chez <b>REGIUS LOOK</b>, commandez des tenues conçues uniquement pour vous.
                </p>

                <p>
                    Choisissez votre modèle, indiquez vos mensurations,
                    et recevez une création taillée à votre image.
                </p>

                <button>Découvrez le service</button>
            </div>
        </section>
    );
};
export default Ecoture;