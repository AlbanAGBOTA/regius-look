const Filters = () => {
    return (
        <aside className="filters">
            <div className="filter-block">
                <h4>CATEGORIES</h4>
                <label><input type="checkbox" /> Haut</label>
                <label><input type="checkbox" /> Bas</label>
                <label><input type="checkbox" /> Chaussures</label>
                <label><input type="checkbox" /> Accessoires</label>
            </div>

            <div className="filter-block">
                <h4>Marque</h4>
                <div className="sizes">
                    <span>Gucci</span>
                    <span>Kanvô</span>
                    <span>Avô Tchê</span>
                    <span>Boss</span>
                    <span>Adidas</span>
                    <span>Lacoste</span>
                </div>
            </div>
            <div className="filter-block">
                <h4>Prix</h4>
                <div className="sizes">
                    <span>Min</span>
                    <span>Max</span>
                </div>
            </div>
            <div className="filter-block">
                <h4>Taille</h4>
                <div className="sizes">
                    <span>XS</span>
                    <span>S</span>
                    <span>M</span>
                    <span>L</span>
                    <span>XL</span>
                    <span>2X</span>

                </div>
            </div>
            <div className="filter-block">
                <h4>Matiére</h4>
                <div className="sizes">
                    <span>Coton</span>
                    <span>Chanvre</span>
                    <span>Cachemire</span>
                    <span>Crocheter</span>
                    <span>Cuir</span>
                    <span>Dentelle</span>

                </div>
            </div>
            <div className="filter-block">
                <h4>Longueur Manche</h4>
                <div className="sizes">
                    <span>Sans Manches</span>
                    <span>Extra Courtes</span>
                    <span>Courtes</span>
                    <span>Mi Longue</span>
                    <span>Longue</span>

                </div>
            </div>
            <div className="filter-block">
                <h4>Couleur</h4>
                <div className="colors">
                    <span className="black"></span>
                    <span className="white"></span>
                    <span className="red"></span>
                </div>
            </div>
            <div className="filter-block">
                <h4>Col</h4>
                <div className="sizes">

                </div>
            </div>
        </aside>
    );
};
export default Filters;
