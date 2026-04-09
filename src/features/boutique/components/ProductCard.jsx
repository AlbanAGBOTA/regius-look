const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="img-wrapper">
                <img src={product.img} />

                <span className="badge">-20%</span>
                <span className="heart">♡</span>
            </div>

            <p className="category">Coton T Shirt</p>

            <p className="title">
                {product.title}
            </p>

            <p className="price">
                {product.price}
            </p>
        </div>
    );
};

export default ProductCard;