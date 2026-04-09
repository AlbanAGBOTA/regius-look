import ProductCard from "./ProductCard";

const products = [

    { id: 1, img: "/b2.png", title: "Chemise noire", price: "30 000 XOF", category: "blouson" },
    { id: 2, img: "/b23.png", title: "Chemise noire", price: "30 000 XOF", category: "tshirt" },
    { id: 3, img: "/b24.png", title: "Chemise noire", price: "30 000 XOF", category: "tshirt" },
    { id: 4, img: "/b1.png", title: "T-shirt beige", price: "30 000 XOF", category: "blouson" },
    { id: 5, img: "/b2.png", title: "Chemise noire", price: "30 000 XOF", category: "blouson" },
    { id: 6, img: "/b3.png", title: "Chemise blanche", price: "30 000 XOF", category: "pull" },
    { id: 7, img: "/b4.png", title: "Pull bleu", price: "30 000 XOF", category: "tshirt" },
    { id: 8, img: "/b5.png", title: "T-shirt oversize", price: "30 000 XOF", category: "chemise" },
    { id: 9, img: "/b6.png", title: "Veste homme", price: "30 000 XOF", category: "blouson" },
    { id: 10, img: "/b7.png", title: "Look street", price: "30 000 XOF", category: "chemise" },
    { id: 11, img: "/b8.png", title: "Pull hiver", price: "30 000 XOF", category: "pull" },
    { id: 12, img: "/b9.png", title: "Chemise noire", price: "30 000 XOF", category: "pull" },
    { id: 13, img: "/b10.png", title: "T-shirt beige", price: "30 000 XOF", category: "pull" },
    { id: 14, img: "/b11.png", title: "Chemise noire", price: "30 000 XOF", category: "chemise" },
    { id: 15, img: "/b12.png", title: "Chemise blanche", price: "30 000 XOF", category: "chemise" },
    { id: 16, img: "/b13.png", title: "Pull bleu", price: "30 000 XOF", category: "chemise" },
    { id: 17, img: "/b14.png", title: "T-shirt oversize", price: "30 000 XOF", category: "chemise" },
    { id: 18, img: "/b15.png", title: "Veste homme", price: "30 000 XOF", category: "chemise" },
    { id: 19, img: "/b16.png", title: "Look street", price: "30 000 XOF", category: "blouson" },
    { id: 20, img: "/b17.png", title: "Pull hiver", price: "30 000 XOF", category: "chemise" },
    { id: 21, img: "/b18.png", title: "T-shirt beige", price: "30 000 XOF", category: "tshirt" },
    { id: 22, img: "/b19.png", title: "Chemise noire", price: "30 000 XOF", category: "chemise" },
    { id: 23, img: "/b20.png", title: "Chemise blanche", price: "30 000 XOF", category: "chemise" },
    { id: 24, img: "/b21.png", title: "Pull bleu", price: "30 000 XOF", category: "chemise" },
    { id: 25, img: "/b22.png", title: "T-shirt oversize", price: "30 000 XOF", category: "tshirt" },
    { id: 26, img: "/b25.png", title: "Veste homme", price: "30 000 XOF", category: "tshirt" },
    { id: 27, img: "/b26.png", title: "Look street", price: "30 000 XOF", category: "tshirt" },

];

const ProductGrid = ({ activeTab }) => {

    const filteredProducts =
        activeTab === "all"
            ? products
            : products.filter((p) => p.category === activeTab);

    return (
        <div className="product-grid">
            {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductGrid;