// export default Navbar;

// import React from "react";
import "./layout.css";
import { NavLink } from "react-router-dom";


import {
    FiSearch,
    FiHeart,
    FiShoppingCart,
    FiUser
} from "react-icons/fi";

import { IoLocationOutline } from "react-icons/io5";

const Navbar = () => {
    return (
        <nav className="navbar-container">

            {/* TOP */}
            <div className="nav-top">

                {/* SEARCH */}
                <div className="search-container">
                    <FiSearch className="icon" />
                    <input type="text" placeholder="Rechercher" />
                </div>

                {/* LOGO */}
                <div className="logo">
                    <img src="/logo.png" />
                    <h1>REGIUS LOK</h1>
                </div>

                {/* ACTIONS */}
                <div className="nav-actions">
                    <div className="location">
                        <IoLocationOutline className="icon" />
                        <span>Cotonou</span>
                    </div>
                    <button className="icon-btn">
                        <FiHeart />
                    </button>
                    <button className="icon-btn">
                        <FiShoppingCart />
                    </button>

                    <button className="icon-btn">
                        <FiUser />
                    </button>

                </div>
            </div>

            <hr className="nav-divider" />

            {/* BOTTOM */}
            {/* <div className="nav-bottom">
                <ul className="nav-links">
                    <li className="active">Accueil</li>
                    <li>Boutique</li>
                    <li>E-couture</li>
                    <li>Galerie</li>
                </ul>
            </div> */}
            <div className="nav-bottom">
                <ul className="nav-links">

                    <li>
                        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
                            Accueil
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/boutique" className={({ isActive }) => isActive ? "active" : ""}>
                            Boutique
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/ecouture" className={({ isActive }) => isActive ? "active" : ""}>
                            E-couture
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/galerie" className={({ isActive }) => isActive ? "active" : ""}>
                            Galerie
                        </NavLink>
                    </li>

                </ul>
            </div>
        </nav>
    );
};
export default Navbar;






// import { NavLink } from "react-router-dom";
// import "./layout.css";

// const Navbar = () => {
//     return (
//         <nav className="navbar-container">

//             <div className="nav-top">
//                 {/* ... ton code inchangé */}
//             </div>

//             <hr className="nav-divider" />

//             <div className="nav-bottom">
//                 <ul className="nav-links">

//                     <li>
//                         <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
//                             Accueil
//                         </NavLink>
//                     </li>

//                     <li>
//                         <NavLink to="/boutique" className={({ isActive }) => isActive ? "active" : ""}>
//                             Boutique
//                         </NavLink>
//                     </li>

//                     <li>
//                         <NavLink to="/ecouture" className={({ isActive }) => isActive ? "active" : ""}>
//                             E-couture
//                         </NavLink>
//                     </li>

//                     <li>
//                         <NavLink to="/galerie" className={({ isActive }) => isActive ? "active" : ""}>
//                             Galerie
//                         </NavLink>
//                     </li>

//                 </ul>
//             </div>
//         </nav>
//     );
// };

// export default Navbar;