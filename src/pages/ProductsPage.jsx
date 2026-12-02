import { useState } from "react";
import { products } from "../data.js";
import ProductCard from "../components/ProductCard.jsx";

const brands = [...new Set(products.map((product) => product.brand))];
const scales = [...new Set(products.map((product) => product.scale))];

function ProductsPage() {
    const [keyword, setKeyword] = useState("");
    const [brand, setBrand] = useState("all");
    const [scale, setScale] = useState("all");
    const [sortOption, setSortOption] = useState("default");

    const search = keyword.trim().toLowerCase();

    const result = products.filter((product) => {
        const matchKeyword =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search);
        const matchBrand = brand === "all" || product.brand === brand;
        const matchScale = scale === "all" || product.scale === scale;
        return matchKeyword && matchBrand && matchScale;
    });

    if (sortOption === "price-asc") {
        result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
        result.sort((a, b) => b.price - a.price);
    }

    return (
        <>
            <h2>Tất cả sản phẩm</h2>

            <div className="toolbar">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Tìm kiếm sản phẩm ..."
                    value={keyword}
                    onChange={(event) => setKeyword(event.target.value)}
                />

                <div className="filter-group">
                    <label htmlFor="brand-filter">Hãng:</label>
                    <select
                        id="brand-filter"
                        value={brand}
                        onChange={(event) => setBrand(event.target.value)}
                    >
                        <option value="all">Tất cả</option>
                        {brands.map((item) => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="sort-select">Sắp xếp:</label>
                    <select
                        id="sort-select"
                        value={sortOption}
                        onChange={(event) => setSortOption(event.target.value)}
                    >
                        <option value="default">Mặc định</option>
                        <option value="price-asc">Giá thấp đến cao</option>
                        <option value="price-desc">Giá cao đến thấp</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="scale-filter">Tỉ lệ:</label>
                    <select
                        id="scale-filter"
                        value={scale}
                        onChange={(event) => setScale(event.target.value)}
                    >
                        <option value="all">Tất cả</option>
                        {scales.map((item) => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>
                </div>
            </div>

            <p className="search-count-result">Tìm thấy {result.length} sản phẩm</p>

            <div className="product-grid">
                {result.length === 0 ? (
                    <p className="empty-message">Không tìm thấy sản phẩm phù hợp.</p>
                ) : (
                    result.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                )}
            </div>
        </>
    );
}

export default ProductsPage;