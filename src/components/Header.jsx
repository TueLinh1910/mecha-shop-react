import { Link } from "react-router";
import { useCart } from "../CartContext.jsx";

function Header() {
    const { totalCount } = useCart();

    return (
        <header className="site-header">
            <h1 className="logo">
                <Link to="/">
                    <img src="images/logo.svg" alt="Mecha Hangar" />
                </Link>
            </h1>
            <nav>
                <Link to="/">Trang chủ</Link>
                <Link to="/san-pham">Sản phẩm</Link>
                <Link to="/gio-hang">Giỏ hàng ({totalCount})</Link>
            </nav>
        </header>
    );
}

export default Header;