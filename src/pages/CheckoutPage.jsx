import { useState } from "react";
import { Link } from "react-router";
import { findProductById, formatPrice } from "../data.js";
import { useCart } from "../CartContext.jsx";

const emptyForm = { fullname: "", phone: "", email: "", city: "", address: "", note: "", payment: "cod" };

function validate(form) {
    const errors = {};
    if (form.fullname.trim() === "") {
        errors.fullname = "Vui lòng nhập họ và tên.";
    }
    if (!/^0\d{9}$/.test(form.phone.trim())) {
        errors.phone = "Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        errors.email = "Email không hợp lệ.";
    }
    if (form.city === "") {
        errors.city = "Vui lòng chọn tỉnh / thành phố.";
    }
    if (form.address.trim() === "") {
        errors.address = "Vui lòng nhập địa chỉ chi tiết.";
    }
    return errors;
}

function CheckoutPage() {
    const { cart, clearCart } = useCart();
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [order, setOrder] = useState(null);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
        setErrors({ ...errors, [name]: undefined });
    }

    function handleSubmit(event) {
        event.preventDefault();
        const newErrors = validate(form);
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) {
            return;
        }
        setOrder({
            code: `MH${Date.now()}`,
            name: form.fullname.trim(),
            payment: form.payment === "bank" ? "chuyển khoản ngân hàng" : "thanh toán khi nhận hàng",
        });
        clearCart();
    }

    if (order !== null) {
        return (
            <div className="order-success">
                <h2>Đặt hàng thành công!</h2>
                <p>Cảm ơn <strong>{order.name}</strong> đã mua sắm tại Mecha Hangar.</p>
                <p>Mã đơn hàng của bạn: <strong>{order.code}</strong></p>
                <p>Phương thức thanh toán: {order.payment}.</p>
                <Link to="/san-pham" className="btn btn-primary">Tiếp tục mua sắm</Link>
            </div>
        );
    }

    const items = cart
        .map((item) => ({ ...item, product: findProductById(item.id) }))
        .filter((item) => item.product !== null);

    if (items.length === 0) {
        return (
            <>
                <h2>Thanh toán</h2>
                <div className="empty-cart">
                    <p>Giỏ hàng của bạn đang trống, chưa có gì để thanh toán.</p>
                    <Link to="/san-pham" className="btn btn-primary">Mua sắm ngay</Link>
                </div>
            </>
        );
    }

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    function fieldClass(name) {
        return errors[name] ? "form-control invalid" : "form-control";
    }

    return (
        <>
            <h2>Thanh toán</h2>

            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                    <h3>Thông tin giao hàng</h3>

                    <div className="form-group">
                        <label htmlFor="fullname">Họ và tên</label>
                        <input id="fullname" name="fullname" type="text" className={fieldClass("fullname")}
                            placeholder="Nguyễn Văn A" value={form.fullname} onChange={handleChange} />
                        <p className="error-message">{errors.fullname}</p>
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">Số điện thoại</label>
                        <input id="phone" name="phone" type="tel" className={fieldClass("phone")}
                            placeholder="0912345678" value={form.phone} onChange={handleChange} />
                        <p className="error-message">{errors.phone}</p>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input id="email" name="email" type="email" className={fieldClass("email")}
                            placeholder="email@example.com" value={form.email} onChange={handleChange} />
                        <p className="error-message">{errors.email}</p>
                    </div>

                    <div className="form-group">
                        <label htmlFor="city">Tỉnh / Thành phố</label>
                        <select id="city" name="city" className={fieldClass("city")}
                            value={form.city} onChange={handleChange}>
                            <option value="">-- Chọn tỉnh / thành phố --</option>
                            <option value="Hà Nội">Hà Nội</option>
                            <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                            <option value="Đà Nẵng">Đà Nẵng</option>
                            <option value="Khác">Tỉnh / thành phố khác</option>
                        </select>
                        <p className="error-message">{errors.city}</p>
                    </div>

                    <div className="form-group">
                        <label htmlFor="address">Địa chỉ chi tiết</label>
                        <input id="address" name="address" type="text" className={fieldClass("address")}
                            placeholder="Số nhà, tên đường, phường/xã" value={form.address} onChange={handleChange} />
                        <p className="error-message">{errors.address}</p>
                    </div>

                    <div className="form-group">
                        <label htmlFor="note">Ghi chú (không bắt buộc)</label>
                        <textarea id="note" name="note" className="form-control"
                            placeholder="Ví dụ: giao giờ hành chính" value={form.note} onChange={handleChange} />
                    </div>

                    <h3>Phương thức thanh toán</h3>

                    <div className="form-group">
                        <label className="radio-option">
                            <input type="radio" name="payment" value="cod"
                                checked={form.payment === "cod"} onChange={handleChange} />
                            Thanh toán khi nhận hàng (COD)
                        </label>
                        <label className="radio-option">
                            <input type="radio" name="payment" value="bank"
                                checked={form.payment === "bank"} onChange={handleChange} />
                            Chuyển khoản ngân hàng
                        </label>
                    </div>

                    <button type="submit" className="btn btn-primary">Đặt hàng</button>
                </form>

                <aside className="cart-summary">
                    <h3>Đơn hàng của bạn</h3>
                    {items.map(({ id, quantity, product }) => (
                        <div className="order-item" key={id}>
                            <span>{product.name} × {quantity}</span>
                            <span>{formatPrice(product.price * quantity)}</span>
                        </div>
                    ))}
                    <div className="summary-row summary-total">
                        <span>Tổng tiền</span>
                        <span>{formatPrice(total)}</span>
                    </div>
                </aside>
            </div>
        </>
    );
}

export default CheckoutPage;