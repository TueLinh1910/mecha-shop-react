import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { findProductById, formatPrice } from "../data.js";
import { useCart } from "../CartContext.jsx";

function DetailPage() {
    const { id } = useParams();
    const product = findProductById(Number(id));

    const [selectedImage, setSelectedImage] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const navigate = useNavigate();
    const { addToCart } = useCart();

    if (product === null) {
        return (
            <>
                <h2>Không tìm thấy sản phẩm</h2>
                <p>Sản phẩm bạn tìm không tồn tại hoặc đã ngừng kinh doanh.</p>
                <Link to="/san-pham" className="back-link">← Quay lại danh sách</Link>
            </>
        );
    }

    const gallery = product.gallery ?? [];
    const mainImage = gallery.includes(selectedImage) ? selectedImage : product.image;

    function getValidQuantity() {
        const value = Number(quantity);
        if (!Number.isInteger(value) || value < 1 || value > 10) {
            alert("Số lượng không hợp lệ. Vui lòng nhập số nguyên từ 1 đến 10.");
            return null;
        }
        return value;
    }

    function handleAddToCart() {
        const value = getValidQuantity();
        if (value === null) {
            return;
        }
        addToCart(product.id, value);
        alert(`Đã thêm ${value} hộp ${product.name} vào giỏ hàng!`);
    }

    function handleBuyNow() {
        const value = getValidQuantity();
        if (value === null) {
            return;
        }
        addToCart(product.id, value);
        navigate("/gio-hang");
    }

    return (
        <>
            <title>{`${product.name} - Mecha Hangar`}</title>

            <Link to="/san-pham" className="back-link">← Quay lại danh sách</Link>

            <div className="product-detail">
                <div className="detail-gallery">
                    <img
                        src={mainImage}
                        alt={`Model kit ${product.brand} ${product.name}`}
                        className="main-image"
                    />
                    {gallery.length > 1 && (
                        <div className="thumbnails">
                            {gallery.map((imagePath) => (
                                <img
                                    key={imagePath}
                                    src={imagePath}
                                    alt={`Ảnh ${product.name}`}
                                    className={imagePath === mainImage ? "active" : ""}
                                    onClick={() => setSelectedImage(imagePath)}
                                />
                            ))}
                        </div>
                    )}
                </div>

                <div className="detail-info">
                    <p className="brand">{product.brand}</p>
                    <h2>{product.name}</h2>
                    <p className="price detail-price">{formatPrice(product.price)}</p>
                    <p>{product.description}</p>

                    <table className="specs">
                        <tbody>
                            <tr>
                                <th>Tỉ lệ</th>
                                <td>{product.scale}</td>
                            </tr>
                            <tr>
                                <th>Hãng sản xuất</th>
                                <td>{product.brand}</td>
                            </tr>
                            <tr>
                                <th>Tình trạng</th>
                                <td className={product.inStock ? "" : "out-of-stock"}>
                                    {product.inStock ? "Còn hàng" : "Hết hàng"}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div className="buy-box">
                        <label htmlFor="quantity">Số lượng:</label>
                        <input
                            type="number"
                            id="quantity"
                            className="quantity-input"
                            min="1"
                            max="10"
                            value={quantity}
                            onChange={(event) => setQuantity(event.target.value)}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                        >
                            Thêm vào giỏ hàng
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={handleBuyNow}
                            disabled={!product.inStock}
                        >
                            Mua ngay
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default DetailPage;