import "./layout.css";
const Footer = () => {
    return (
        <footer className="footer">

            {/* TOP LINKS */}
            <div className="footer-top">
                <div>SERVICE +</div>
                <div>COMMANDE +</div>
                <div>REGIUS LOOK +</div>
                <div>MENTIONS LEGALES +</div>
            </div>

            <hr />

            {/* CONTENT */}
            <div className="footer-content">

                {/* SERVICE CLIENT */}
                <div className="footer-col">
                    <h4>SERVICE CLIENT</h4>
                    <p>Whatsapp : +229 01 XX XX XX XX</p>
                    <p>Du Lundi au Samedi de 09 H à 18 H 30</p>
                    <p>
                        Pour les demandes d'information au Siège,
                        contactez notre Standard général du lundi au vendredi 8h30 – 18h :
                        +229 01 XX XX XX XX
                    </p>
                    <p className="email">Envoyer un e-mail</p>
                </div>

                {/* NEWSLETTER */}
                <div className="footer-col center">
                    <h4>NEWSLATTER</h4>
                    <p>
                        Découvrez notre histoire et restez informé des nouveautés,
                        des offres exclusives et de nos inspirations mode.
                    </p>

                    <button className="subscribe-btn">
                        S’ABONNER
                    </button>
                </div>

                {/* SOCIAL */}
                <div className="footer-col right">
                    <h4>SUIVEZ NOUS</h4>
                    <p>Facebook</p>
                    <p>Twitter</p>
                    <p>Instagram</p>
                </div>

            </div>

            {/* BOTTOM */}
            <div className="footer-bottom">
                Copyright © 2020 REGIUS LOOK. Tous droits réservés
            </div>

        </footer>
    );
};

export default Footer;