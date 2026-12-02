import { Link } from "react-router";

import { formatPrice } from "../data.js";

function ProductCard({ product }) {
    return (
        <div className="product-card">
            <img src={product.image} alt={`Model kit ${product.name}`} />
            <h3>
                <Link to={`/san-pham/${product.id}`}>
                    [{product.brand}] {product.name}
                </Link>
            </h3>
            <p>Tỉ lệ: {product.scale}</p>
            <p className="price">{formatPrice(product.price)}</p>
            {!product.inStock && <p className="out-of-stock">Hết hàng</p>}
        </div>
    );
}

export default ProductCard;