# Mecha Hangar (React)

Website thương mại điện tử bán mô hình lắp ráp (model kit) mecha, xây dựng bằng **React**. Đây là phiên bản viết lại từ [bản HTML, CSS và JavaScript thuần](https://github.com/TueLinh1910/mecha-shop) của cùng dự án.

**Demo:** https://tuelinh1910.github.io/mecha-shop-react/

![Trang chủ Mecha Hangar](screenshots/home.webp)

## Giới thiệu

Mecha Hangar là cửa hàng trực tuyến giúp người chơi tại Việt Nam tiếp cận dễ dàng hơn với các mẫu model kit mecha mới nhất, từ Gundam đến các dòng Mecha Tiên Hiệp, Mecha cơ khí của các hãng Trung Quốc.

Em xây dựng phiên bản đầu tiên bằng JavaScript thuần để nắm chắc nền tảng, sau đó viết lại bằng React để hiểu rõ những vấn đề mà React giải quyết.

## Tính năng

- **Danh sách sản phẩm** với tìm kiếm theo tên và hãng, lọc theo hãng và tỉ lệ, sắp xếp theo giá
- **Bộ lọc tự động** lấy danh sách hãng và tỉ lệ từ dữ liệu sản phẩm
- **Trang chi tiết** cho từng sản phẩm qua đường dẫn động (`/san-pham/1`), có thư viện ảnh
- **Giỏ hàng** dùng chung cho mọi trang, lưu bằng `localStorage`, giới hạn 10 hộp mỗi sản phẩm
- **Thanh toán** với form kiểm tra dữ liệu, lỗi hiển thị ngay dưới từng ô và tự biến mất khi sửa
- **Chuyển trang không tải lại** (Single Page Application)
- **Responsive**, hiển thị tốt trên máy tính, máy tính bảng và điện thoại

## Hình ảnh

| Danh sách sản phẩm | Chi tiết sản phẩm |
|---|---|
| ![Trang sản phẩm](screenshots/products.webp) | ![Trang chi tiết](screenshots/detail.webp) |

| Giỏ hàng | Thanh toán |
|---|---|
| ![Giỏ hàng](screenshots/cart.webp) | ![Thanh toán](screenshots/checkout.webp) |

**Giao diện điện thoại**

![Giao diện điện thoại](screenshots/mobile.webp)

## Công nghệ sử dụng

- **React 19**: component, props, hook `useState`, `useEffect`, Context API
- **React Router**: định tuyến phía client với `HashRouter`, đường dẫn động
- **Vite**: công cụ phát triển và đóng gói
- **CSS3**: Flexbox, Grid, media query
- **Git, GitHub Pages, gh-pages**: quản lý phiên bản và triển khai

## Cấu trúc thư mục

```
mecha-shop-react/
├── public/
│   └── images/             # Ảnh sản phẩm, banner, logo
├── src/
│   ├── components/         # Các khối giao diện dùng chung
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx      # Khung chung: Header + nội dung trang + Footer
│   │   └── ProductCard.jsx
│   ├── pages/              # Các trang
│   │   ├── HomePage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── DetailPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── CartContext.jsx     # Trạng thái giỏ hàng dùng chung
│   ├── data.js             # Dữ liệu sản phẩm và hàm tiện ích
│   ├── App.jsx             # Khai báo các đường dẫn
│   ├── main.jsx            # Điểm khởi đầu ứng dụng
│   └── index.css
└── screenshots/            # Ảnh minh hoạ cho README
```

## So sánh với bản JavaScript thuần

| Vấn đề | Bản JavaScript thuần | Bản React |
|---|---|---|
| Header, footer | Lặp lại ở 5 file HTML | Viết một lần thành component |
| Cập nhật giao diện | Tự gọi hàm vẽ lại sau mỗi thay đổi | Đổi state, React tự vẽ lại |
| Số lượng giỏ hàng trên menu | Tự gọi hàm cập nhật ở mọi nơi | Context tự báo cho Header |
| Lưu giỏ hàng | Gọi hàm lưu sau mỗi thao tác | `useEffect` tự lưu khi giỏ thay đổi |
| Danh sách hãng trong bộ lọc | Viết tay trong HTML | Tự tạo từ dữ liệu |
| Chống XSS | Phải nhớ dùng `textContent` | JSX tự động an toàn |

## Điểm kỹ thuật đáng chú ý

- **Context API cho giỏ hàng:** mọi component lấy giỏ hàng từ một nơi duy nhất, thay đổi ở đâu thì mọi nơi đang dùng đều tự cập nhật.
- **Cập nhật state bất biến:** giỏ hàng luôn được cập nhật bằng mảng và object mới (spread, `map`, `filter`) thay vì sửa trực tiếp.
- **Giỏ hàng chỉ lưu id và số lượng:** giá và tên luôn được tra từ dữ liệu gốc, nên luôn chính xác.
- **Giá trị tính ra thay vì lưu thêm:** tổng tiền, tổng số lượng, ảnh đang xem đều được tính từ state có sẵn, tránh dữ liệu không đồng bộ.
- **`HashRouter` cho GitHub Pages:** tải lại trang ở bất kỳ đường dẫn nào cũng không bị lỗi 404.

## Chạy project trên máy

Yêu cầu: đã cài [Node.js](https://nodejs.org).

```
git clone https://github.com/TueLinh1910/mecha-shop-react.git
cd mecha-shop-react
npm install
npm run dev
```

Triển khai lên GitHub Pages: `npm run deploy`

## Ghi chú

Đây là dự án học tập, phi thương mại. Hình ảnh sản phẩm thuộc bản quyền của các chủ sở hữu.
