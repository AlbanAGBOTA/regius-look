import Navbar from "../../../shared/layout/Navbar";
import ShopTop from "../components/ShopTop";
import Filters from "../components/Filters";
import ProductTabs from "../components/ProductTabs";
import ProductGrid from "../components/ProductGrid";
import "../styles/boutique.css";
import { useState } from "react";

const BoutiquePage = () => {
    const [activeTab, setActiveTab] = useState("all");

    return (
        <div className="shop-page">
            <Navbar />
            <ShopTop />

            <div className="shop-container">
                <Filters />

                <div className="products-section">
                    <ProductTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                    <ProductGrid activeTab={activeTab} />
                </div>
            </div>
        </div>
    );
}; export default BoutiquePage;