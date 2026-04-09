import {
    LayoutGrid,
    Shirt,
    Sparkles,
    Layers,
    ShoppingBag
} from "lucide-react";

const ProductTabs = ({ activeTab, setActiveTab }) => {
    return (
        <>
            <div className="product-tabs">

                <button
                    className={activeTab === "all" ? "active" : ""}
                    onClick={() => setActiveTab("all")}>
                    <LayoutGrid size={16} />
                    TOUT
                </button>

                <button
                    className={activeTab === "blouson" ? "active" : ""}
                    onClick={() => setActiveTab("blouson")}>
                    <ShoppingBag size={16} />
                    BLOUSON
                </button>

                <button
                    className={activeTab === "chemise" ? "active" : ""}
                    onClick={() => setActiveTab("chemise")}>
                    <Shirt size={16} />
                    CHEMISE
                </button>

                <button
                    className={activeTab === "pull" ? "active" : ""}
                    onClick={() => setActiveTab("pull")}>
                    <Layers size={16} />
                    PULL
                </button>

                <button
                    className={activeTab === "tshirt" ? "active" : ""}
                    onClick={() => setActiveTab("tshirt")}>
                    <Sparkles size={16} />
                    T-SHIRT
                </button>

            </div>

            <p className="count"> 138 articles</p>
        </>
    );
};
export default ProductTabs;