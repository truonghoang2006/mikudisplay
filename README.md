# Hatsune Miku Fan Site (bài tập Front-end)

Website tĩnh 3 trang giới thiệu nhân vật **Hatsune Miku (初音ミク)**.
Fan site **phi thương mại**, làm cho mục đích học tập.

## Demo
Sau khi bật GitHub Pages, dán link vào đây: `https://<ten-tai-khoan>.github.io/<ten-repo>/`

## Công nghệ
- HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `footer`), `lang="vi"`, UTF-8, có meta viewport + description từng trang.
- CSS3 thuần: biến màu, Grid, Flexbox, mobile-first (mốc 768px và 1280px).
- JavaScript thuần, không framework, không build tool, không backend.
- Google Fonts: Baloo 2 + Be Vietnam Pro, đều có font dự phòng.

## Cấu trúc thư mục

    index.html        Trang chủ: hero, giới thiệu, 3 card nổi bật
    profile.html      Hồ sơ: bảng thông tin, timeline, bài hát tiêu biểu
    gallery.html      Thư viện 6 ảnh + lightbox + ghi chú bản quyền
    style.css         CSS dùng chung 3 trang
    main.js           JS dùng chung 3 trang
    images/           Ảnh (tự thêm, xem bảng dưới)
    README.md

> Bản này để `style.css` và `main.js` ngang hàng file HTML nên chạy ngay khi mở.
> Nếu muốn tách thư mục: chuyển chúng vào `css/` và `js/`, rồi sửa trong **cả 3 file HTML**
> thành `href="css/style.css"` và `src="js/main.js"`. Chỉ chọn một trong hai cách.

## Các trang
| Trang | Nội dung chính |
|---|---|
| `index.html` | Hero + slogan, 2 nút điều hướng, giới thiệu ngắn, 3 card: Giọng hát ảo / Âm nhạc cộng đồng / Hòa nhạc hologram |
| `profile.html` | Bảng 10 thông tin nhân vật, timeline 6 mốc, 5 bài hát tiêu biểu (chỉ tên bài + producer), 4 lý do Miku đặc biệt |
| `gallery.html` | Lưới 6 ảnh CSS Grid, lightbox, ghi chú bản quyền, nguồn tham khảo |

## Tính năng
- Menu hamburger trên mobile bằng JS thuần, có `aria-expanded` / `aria-controls`.
- Fade-in khi cuộn bằng `IntersectionObserver`, tự tắt nếu trình duyệt cũ hoặc người dùng chọn `prefers-reduced-motion`.
- Lightbox: bấm ảnh để phóng to; đóng bằng nút ×, bấm nền tối hoặc `Esc`; chuyển ảnh bằng phím mũi tên trái/phải; giữ focus trong dialog.
- Ảnh chưa có vẫn hiện khung gradient teal-hồng kèm nhãn tên file, không vỡ layout.
- Skip-link, `alt` cho mọi ảnh, `aria-current="page"` cho menu, tương phản chữ/nền đủ đọc.

## Ảnh cần chuẩn bị
Đặt trong `images/`, đúng tên, đuôi `.jpg`:

| File | Kích thước gợi ý | Tỉ lệ |
|---|---|---|
| `miku-hero.jpg` | 1200 x 1500 px | 4:5 |
| `miku-1.jpg` ... `miku-6.jpg` | 900 x 900 px mỗi ảnh | 1:1 |

Nén còn khoảng 150-300 KB/ảnh. Không hotlink ảnh từ internet.
Ưu tiên ảnh tự vẽ, ảnh được tác giả cho phép dùng lại, hoặc ảnh placeholder tự tạo; ghi rõ nguồn từng ảnh.

## Chạy thử local
Mở `index.html` bằng Chrome/Edge. Kiểm tra responsive: F12 -> Toggle device toolbar -> 360 / 768 / 1280 px.

## Đưa lên GitHub Pages
1. Tạo repo mới, upload toàn bộ file và thư mục `images/` (giữ nguyên cấu trúc, `index.html` ở gốc repo).
2. Settings -> Pages -> Source: `Deploy from a branch` -> Branch `main`, folder `/ (root)` -> Save.
3. Đợi 1-2 phút rồi mở link Pages. Mọi đường dẫn đều tương đối nên không cần sửa gì.

Netlify: kéo-thả cả thư mục vào app.netlify.com/drop là chạy.

## Nguồn tham khảo
- Crypton Future Media - trang chính thức của nhà phát triển (mục Hatsune Miku).
- Piapro - nền tảng chia sẻ sáng tác của Crypton.
- Wikipedia - bài "Hatsune Miku", dùng đối chiếu mốc thời gian và thông số.

Nội dung trong trang được tự diễn đạt lại, không sao chép nguyên văn; không đăng lời bài hát.

## Bản quyền
Trang web fan-made, phi thương mại, phục vụ mục đích học tập. Hatsune Miku là nhân vật thuộc bản quyền Crypton Future Media, INC. Hình ảnh thuộc về tác giả gốc.

## Tác giả
Trương Anh Hoàng - Trường ĐH KHXH&NV, ĐHQG-HCM.
