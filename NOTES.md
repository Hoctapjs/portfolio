# Portfolio — Ghi chú dự án

## Đã thực hiện

### Cấu trúc file
```
d:/Portfolio/
├── index.html          # Toàn bộ nội dung, song ngữ EN/VI
├── css/style.css       # Tất cả styling (không chia file)
├── js/main.js          # Logic tương tác (không dependency)
├── assets/             # Thư mục ảnh cá nhân & dự án
│   └── README.txt      # Hướng dẫn thêm ảnh
├── README.md           # Hướng dẫn chạy & deploy
└── NOTES.md            # File này
```

### Sections đã build (theo thứ tự)
| # | Section | Tương ứng slide gốc |
|---|---|---|
| 1 | **Nav** | Fixed top, tự ẩn/hiện khi cuộn, nút EN/VI |
| 2 | **Hero** | Slide 1 — gradient rừng xanh, orb phát sáng, hạt bay, chữ PORTFOLIO lớn |
| 3 | **About** | Slide 2 — ảnh trái, Hello + Học vấn giữa, Skills + Experience phải, contact bar dưới |
| 4 | **Divider + Feature Card** | Slide 3 — tiêu đề PROJECTS lớn trái + card nổi bật (HRM) phải |
| 5 | **Projects Grid** | Slide 4 — lưới 2 cột: Keycap, Book, Food, Tech Stack |
| 6 | **Thank You / Contact** | Slide 8 — chữ THANK YOU lớn giữa, contact góc dưới trái |

### Tính năng đã tích hợp
- **Song ngữ EN/VI**: Mọi text dùng `data-en` / `data-vi` attribute trên HTML element. Nút toggle góc phải nav. Lưu lựa chọn vào `localStorage`.
- **Nav responsive**: Desktop = inline links; Mobile (≤760px) = slide-in menu từ phải.
- **Scroll effects**: Nav chuyển màu từ trong suốt → trắng mờ khi cuộn xuống.
- **Reveal animation**: Các block xuất hiện mượt khi cuộn vào viewport (IntersectionObserver, không dùng GSAP).
- **Active link**: Link nav highlight theo section đang xem.
- **Particles**: Hạt sáng bay lên ở Hero (CSS animation + JS random).
- **`prefers-reduced-motion`**: Tắt toàn bộ animation nếu user bật chế độ này trong OS.

---

## Lưu ý khi chỉnh source

### 1. Thêm/sửa nội dung text
Mọi element có text song ngữ đều có dạng:
```html
<p data-en="English text" data-vi="Nội dung tiếng Việt">English text</p>
```
**Quan trọng**: Giá trị hiển thị ban đầu (bên trong tag) phải khớp với `data-en`. JavaScript sẽ đọc attribute để swap.

### 2. Thay đổi màu sắc
Toàn bộ palette nằm trong các CSS variable ở đầu `css/style.css`:
```css
:root {
  --green-deep:   #0a2417;   /* nền hero tối */
  --green-mid:    #14532d;   /* gradient hero */
  --green-bright: #4ade80;   /* highlight chính */
  --accent:       #65a30d;   /* màu nhấn tags, link hover */
  --ink:          #1f2933;   /* màu chữ chính */
  --ink-soft:     #4b5563;   /* màu chữ phụ */
  ...
}
```
Chỉ cần đổi ở đây là toàn bộ site thay đổi.

### 3. Thêm project mới
Copy một `<article class="proj-card">` trong `index.html`, dán vào bên trong `.proj-grid`, rồi:
- Đổi `thumb-*` class (hoặc inline style background) cho màu thumbnail.
- Điền `data-en` / `data-vi` vào các element.
- Thêm thumbnail gradient mới vào `css/style.css`:
  ```css
  .thumb-myproject { background: linear-gradient(135deg, #màu1, #màu2); }
  ```

### 4. Thêm ảnh chân dung (About)
1. Bỏ ảnh vào `assets/photo.jpg` (portrait 3:4, ~900×1200px).
2. Trong `index.html`, tìm block `<div class="photo-placeholder">` và thay bằng:
   ```html
   <img src="assets/photo.jpg" alt="Huynh Thanh Son">
   ```

### 5. Thêm ảnh screenshot project
1. Bỏ ảnh vào `assets/` (ví dụ `hrm.jpg`, landscape ~1200×700px).
2. Tìm `<div class="proj-card__thumb thumb-hrm">` rồi đổi thành:
   ```html
   <div class="proj-card__thumb" style="background: url('assets/hrm.jpg') center/cover; no-repeat"></div>
   ```

### 6. Font và typography
- **Heading**: `Poppins` (Google Fonts, weight 400–900)
- **Body**: `Inter` (Google Fonts, weight 400–600)
- Đổi font ở `css/style.css`:
  ```css
  --font-head: "Poppins", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  ```
  Và cập nhật link Google Fonts ở `<head>` của `index.html`.

### 7. Deploy lên IIS / Plesk
- Copy nguyên thư mục `Portfolio/` vào `wwwroot` (hoặc site root).
- Set `index.html` làm **Default Document** trong IIS.
- Không cần cấu hình gì thêm — site hoàn toàn static.

### 8. Các điểm cần chú ý nếu thêm tính năng
- **Thêm link mạng xã hội** (LinkedIn, Facebook...): Tìm `.about__contacts` và `.thanks__footer` trong `index.html`, copy một `<a class="contact-pill">` rồi điền href.
- **Đổi icon contact**: Hiện dùng SVG mask-image inline trong CSS cho `ic-phone`, `ic-mail`, `ic-git`. Thêm icon mới thì thêm class `.ic-xxx::before { -webkit-mask-image: url(...) }`.
- **Ảnh background Hero thật** (thay gradient): Thêm vào `.hero__bg` trong CSS:
  ```css
  background-image: url('../assets/hero-bg.jpg');
  background-size: cover;
  background-position: center;
  ```
  (đặt trước các `radial-gradient` để layer đúng thứ tự).

---

## Thông tin cá nhân trong source
| Thông tin | Vị trí |
|---|---|
| Tên | `index.html` — nhiều chỗ, tìm `Huynh Thanh Son` |
| SĐT | `href="tel:0812727532"` và text `0812 727 532` |
| Email | `href="mailto:thanhson92tanduc@gmail.com"` |
| GitHub | `href="https://github.com/Hoctapjs"` |
| Live demo links | Mỗi `.proj-card` → `.links` → `<a href="...">` |

---

*Cập nhật lần cuối: 31/05/2026*
