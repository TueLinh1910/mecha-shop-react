import { Link } from "react-router";

function NotFoundPage() {
    return (
        <div className="empty-cart">
            <h2>Không tìm thấy trang</h2>
            <p>Trang bạn tìm không tồn tại.</p>
            <Link to="/" className="btn btn-primary">Về trang chủ</Link>
        </div>
    );
}

export default NotFoundPage;