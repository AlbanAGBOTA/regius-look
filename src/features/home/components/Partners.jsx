import "../styles/Partners.css";
const Partners = ({ direction = "left" }) => {
    return (
        <section className="partners-section">
            <div className="partners-slider">
                <div className={`partners-track ${direction}`}>
                    {[...Array(2)].map((_, i) => (
                        <div className="partners-list" key={i}>
                            <img src="/logo1.png" />
                            <img src="/logo2.png" />
                            <img src="/logo3.png" />
                            <img src="/logo4.jfif" />
                            <img src="/logo5.png" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;