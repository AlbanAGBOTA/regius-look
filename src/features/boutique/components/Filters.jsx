// const Filters = () => {
//     return (
//         <aside className="filters">
//             <h3>Catégorie</h3>
//             <p>Haut</p>
//             <p>Bas</p>
//             <p>Chaussures</p>
//             <p>Accessoires</p>

//             <h3>Marque</h3>
//             <h3>Prix</h3>
//             <h3>Taille</h3>
//             <h3>Matière</h3>
//             <h3>Longueur manche</h3>
//             <h3>Couleur</h3>
//             <h3>Col</h3>
//         </aside>
//     );
// };

// export default Filters;
const Filters = () => {
    return (
        <aside className="filters">
            <div className="filter-block">
                <h4>CATEGORIES</h4>
                <label><input type="checkbox" /> Haut</label>
                <label><input type="checkbox" /> Bas</label>
                <label><input type="checkbox" /> Chaussures</label>
            </div>

            <div className="filter-block">
                <h4>Taille</h4>
                <div className="sizes">
                    <span>S</span>
                    <span>M</span>
                    <span>L</span>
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
        </aside>
    );
};
export default Filters;
