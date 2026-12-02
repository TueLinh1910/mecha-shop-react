import { products } from "../data.js";
import ProductCard from "../components/ProductCard.jsx";
import { Link } from "react-router";

function HomePage() {
    const featuredProducts = products.filter((product) => product.featured);

    return (
        <>
            <section className="hero">
                <h2 className="hero-title">Lắp ráp giấc mơ của bạn</h2>
                <p className="tagline">
                    Chuyên cung cấp model kit chính hãng cho người mới và dân chơi lâu năm
                </p>
                <Link to="/san-pham" className="btn">Khám phá ngay</Link>
            </section>

            <section>
                <h2>Sản phẩm nổi bật</h2>
                <div className="product-grid">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            <section>
                <h2>Về chúng tôi</h2>
                <p>
                    Shop luôn đem đến cho cộng đồng ưa thích Mecha Model Kit những mẫu sản phẩm mới
                    nhất trên thị trường. Tại đây chúng tôi không chỉ bán sản phẩm mà còn là trải
                    nghiệm và kinh nghiệm
                </p>
            </section>
        </>
    );
}

export default HomePage;