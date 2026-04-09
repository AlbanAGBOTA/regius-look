import "../styles/NewArrivals.css";

const products = [
    { id: 1, name: "Robe wax sirène", img: "/im4.png" },
    { id: 2, name: "Robe wax sirène", img: "/im5.png" },
    { id: 3, name: "Robe wax sirène", img: "/im6.png" },
    { id: 4, name: "Robe wax sirène", img: "/im6.png" },
];

const NewArrivals = () => {
    return (
        <section className="arrivals">
            <div className="arrivals-header">
                <h2>NOUVEL ARRIVAGE</h2>
                <span>Voir tout</span>
            </div>

            <div className="cards">
                {products.map((p) => (
                    <div className="card" key={p.id}>
                        <div className="card-img">
                            <img src={p.img} />
                        </div>
                        <p>{p.name}</p>
                        <a href="\boutique">
                            Explorer
                            <span>→</span>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default NewArrivals;