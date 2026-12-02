import { Link } from "react-router";
import { findProductById, formatPrice } from "../data.js";
import { useCart } from "../CartContext.jsx";

function CartPage() {
    const { cart, changeQuantity, removeFromCart } = useCart();

    const items = cart
        .map((item) => ({ ...item, product: findProductById(item.id) }))
        .filter((item) => item.product !== null);

    const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

    function handleRemove(productId) {
        if (confirm("Bạn có chắc muốn xoá sản phẩm này khỏi giỏ hàng?")) {
            removeFromCart(productId);
        }
    }

    if (items.length === 0) {
        return (
            <>
                <h2>Giỏ hàng của bạn</h2>
                <div className="empty-cart">
                    <p>Giỏ hàng của bạn đang trống.</p>
                    <Link to="/san-pham" className="btn btn-primary">Mua sắm ngay</Link>
                </div>
            </>
        );
    }

    return (
        <>
            <h2>Giỏ hàng của bạn</h2>

            <div className="cart-layout">
                <div className="cart-list">
                    {items.map(({ id, quantity, product }) => (
                        <div className="cart-item" key={id}>
                            <img src={product.image} alt={product.name} className="cart-item-image" />
                            <div className="cart-item-info">
                                <h3><Link to={`/san-pham/${id}`}>{product.name}</Link></h3>
                                <p className="brand">{product.brand}</p>
                                <p className="price">{formatPrice(product.price)}</p>
                            </div>
                            <div className="quantity-control">
                                <button className="qty-btn" onClick={() => changeQuantity(id, -1)}>−</button>
                                <span>{quantity}</span>
                                <button className="qty-btn" onClick={() => changeQuantity(id, 1)}>+</button>
                            </div>
                            <p className="line-total">{formatPrice(product.price * quantity)}</p>
                            <button className="remove-btn" onClick={() => handleRemove(id)}>Xoá</button>
                        </div>
                    ))}
                </div>

                <aside className="cart-summary">
                    <h3>Tóm tắt đơn hàng</h3>
                    <div className="summary-row">
                        <span>Số sản phẩm</span>
                        <span>{totalCount}</span>
                    </div>
                    <div className="summary-row summary-total">
                        <span>Tổng tiền</span>
                        <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <Link to="/thanh-toan" className="btn btn-primary checkout-btn">
                        Tiến hành thanh toán
                    </Link>
                </aside>
            </div>
        </>
    );
}

export default CartPage;