# SPEC KỸ THUẬT — Website Catalog Ấn Phẩm

**Phiên bản:** 1.0
**Loại tài liệu:** Technical Specification + User Stories + Acceptance Criteria
**Mục đích:** Làm tài liệu đầu vào để phát triển (có thể đưa trực tiếp cho Claude Code theo từng giai đoạn)

---

## 1. Tổng quan dự án

Website giới thiệu và quản lý danh mục các sản phẩm in ấn (ấn phẩm) của doanh nghiệp gia đình. Mỗi loại ấn phẩm (danh thiếp, catalogue, tờ rơi...) có bộ thông số kỹ thuật và bố cục giới thiệu riêng. Website tối ưu SEO song ngữ (Việt/Anh), có trang quản trị phân quyền, và cho phép khách liên hệ nhanh qua Zalo.

### Mục tiêu kinh doanh

- Trưng bày đầy đủ, chuyên nghiệp các loại ấn phẩm doanh nghiệp cung cấp
- Thu hút khách hàng mới qua tìm kiếm Google (SEO song ngữ)
- Cho phép đội ngũ (2 người) tự cập nhật nội dung mà không cần biết code
- Chi phí vận hành tối thiểu, không cần quản trị hạ tầng server

### Ràng buộc đã chốt

| Hạng mục                | Quyết định                                                                |
| ----------------------- | ------------------------------------------------------------------------- |
| Ngôn ngữ                | Việt + Anh                                                                |
| SEO                     | Bắt buộc tối ưu (SSR/SSG, sitemap, meta, hreflang, structured data)       |
| Domain                  | Đã có sẵn, tự gắn vào hosting                                             |
| Nội dung mô tả sản phẩm | Page builder kéo-thả tự do (không phải text thuần)                        |
| Thông số kỹ thuật       | Bảng cố định, khác nhau theo từng loại ấn phẩm                            |
| Trang chi tiết sản phẩm | Gallery ảnh, sản phẩm liên quan, nút liên hệ báo giá                      |
| Liên hệ báo giá         | Redirect sang Zalo kèm QR số điện thoại (không lưu form, không cần email) |
| Quản trị                | 2 người dùng — SUPER_ADMIN và ADMIN, phân quyền RBAC                      |
| Mẫu bố cục              | Có template bố cục mặc định theo từng loại ấn phẩm                        |
| Lưu trữ ảnh             | Cloudflare R2 (đã chốt)                                                   |

---

## 2. Kiến trúc kỹ thuật

| Thành phần               | Công nghệ                     | Vai trò                                                                                           |
| ------------------------ | ----------------------------- | ------------------------------------------------------------------------------------------------- |
| Frontend + Backend logic | **Next.js** (App Router)      | Giao diện, SSR/SSG cho SEO, API routes                                                            |
| Database + Auth          | **Supabase** (Postgres)       | Dữ liệu sản phẩm/blog/đối tác, đăng nhập admin, RBAC qua Row Level Security                       |
| Lưu trữ file/ảnh         | **Cloudflare R2**             | Ảnh sản phẩm, gallery, cover blog, logo đối tác — gắn custom domain riêng (vd `cdn.tencongty.vn`) |
| Page builder             | **Puck** (open-source)        | Soạn nội dung giới thiệu chi tiết dạng kéo-thả block, lưu JSON, render server-side                |
| Blog editor              | **Tiptap** (WYSIWYG đơn giản) | Soạn bài blog/tin tức                                                                             |
| Hosting frontend         | **Vercel** (free tier)        | Deploy, custom domain, SSL tự động                                                                |
| Liên hệ                  | Link/QR Zalo                  | Không cần backend riêng, xử lý ở frontend                                                         |

**Chi phí vận hành dự kiến:** ~$0/tháng ở quy mô hiện tại (free tier Supabase + Vercel + R2 đều đủ dùng).

---

## 3. Data Model

> **Lưu ý thiết kế:** "Danh mục" và "loại ấn phẩm" được gộp làm một khái niệm duy nhất — bảng `product_types` — vì mỗi loại ấn phẩm vừa dùng để phân danh mục, vừa quyết định bộ thông số kỹ thuật và bố cục mặc định riêng.

### `product_types` — Loại ấn phẩm

| Field                   | Kiểu      | Ghi chú                                                                  |
| ----------------------- | --------- | ------------------------------------------------------------------------ |
| id                      | uuid      | PK                                                                       |
| slug                    | text      | dùng cho URL, unique                                                     |
| name_vi / name_en       | text      | Tên hiển thị                                                             |
| spec_schema             | jsonb     | Định nghĩa các trường thông số riêng (vd: khổ giấy, chất liệu, số trang) |
| default_layout_template | jsonb     | Bố cục Puck mặc định khi tạo sản phẩm mới thuộc loại này                 |
| created_at              | timestamp |                                                                          |

### `products` — Sản phẩm

| Field                     | Kiểu                | Ghi chú                                           |
| ------------------------- | ------------------- | ------------------------------------------------- |
| id                        | uuid                | PK                                                |
| product_type_id           | uuid                | FK → product_types                                |
| name_vi / name_en         | text                |                                                   |
| short_description_vi / en | text                | Mô tả ngắn cho listing/SEO meta                   |
| specs                     | jsonb               | Giá trị thông số, khớp với `spec_schema` của loại |
| content_blocks_vi / en    | jsonb               | Nội dung Puck (bố cục tự do)                      |
| status                    | enum                | draft / published                                 |
| deleted_at                | timestamp, nullable | Soft delete                                       |
| created_by / updated_by   | uuid                | FK → admin_users, phục vụ audit                   |
| created_at / updated_at   | timestamp           |                                                   |

### `product_images` — Ảnh sản phẩm (gallery)

| Field            | Kiểu | Ghi chú                       |
| ---------------- | ---- | ----------------------------- |
| id               | uuid | PK                            |
| product_id       | uuid | FK → products                 |
| url              | text | URL trên Cloudflare R2        |
| alt_text_vi / en | text | Cho SEO ảnh                   |
| sort_order       | int  | Thứ tự hiển thị trong gallery |

### `posts` — Blog/tin tức

| Field                                    | Kiểu                | Ghi chú             |
| ---------------------------------------- | ------------------- | ------------------- |
| id                                       | uuid                | PK                  |
| slug_vi / en                             | text                |                     |
| title_vi / en                            | text                |                     |
| cover_image_url                          | text                | R2                  |
| content_vi / en                          | text/jsonb          | Nội dung Tiptap     |
| meta_title_vi/en, meta_description_vi/en | text                | SEO                 |
| published_at                             | timestamp, nullable | null = chưa publish |
| created_by                               | uuid                | FK → admin_users    |

### `partners` — Đối tác / dự án đã in

| Field               | Kiểu | Ghi chú |
| ------------------- | ---- | ------- |
| id                  | uuid | PK      |
| name                | text |         |
| logo_url            | text | R2      |
| description_vi / en | text |         |
| sort_order          | int  |         |

### `site_content` — Nội dung trang Giới thiệu

| Field           | Kiểu | Ghi chú                     |
| --------------- | ---- | --------------------------- |
| id              | uuid | PK (singleton — chỉ 1 dòng) |
| story_vi / en   | text | Câu chuyện công ty          |
| mission_vi / en | text |                             |
| hero_image_url  | text | R2                          |
| updated_by      | uuid | FK → admin_users            |

### `admin_users` — Tài khoản quản trị

| Field      | Kiểu      | Ghi chú                             |
| ---------- | --------- | ----------------------------------- |
| id         | uuid      | PK, liên kết với Supabase Auth user |
| full_name  | text      |                                     |
| role       | enum      | `SUPER_ADMIN` \| `ADMIN`            |
| created_at | timestamp |                                     |

---

## 4. Phân quyền (RBAC)

Thực thi bằng **Row Level Security (RLS)** ở tầng Postgres — không chỉ chặn ở frontend.

| Tài nguyên                    | SUPER_ADMIN                | ADMIN                                        |
| ----------------------------- | -------------------------- | -------------------------------------------- |
| Loại ấn phẩm (product_types)  | CRUD đầy đủ                | Chỉ xem + sửa                                |
| Sản phẩm (products)           | CRUD đầy đủ, xóa vĩnh viễn | Tạo/sửa/soft-delete, **không xóa vĩnh viễn** |
| Blog (posts)                  | CRUD đầy đủ                | CRUD đầy đủ                                  |
| Đối tác (partners)            | CRUD đầy đủ                | CRUD đầy đủ                                  |
| Nội dung Giới thiệu           | CRUD đầy đủ                | Chỉ sửa                                      |
| Tài khoản admin (admin_users) | CRUD đầy đủ                | Không có quyền truy cập                      |

---

## 5. Sitemap (danh sách trang)

**Frontend (public, có bản `/vi` và `/en`):**

- Trang chủ
- Danh sách sản phẩm theo loại (có tìm kiếm)
- Chi tiết sản phẩm
- Blog (danh sách + chi tiết bài viết)
- Giới thiệu
- Đối tác

**Admin (protected, `/admin/...`):**

- Đăng nhập
- Dashboard
- Quản lý Loại ấn phẩm
- Quản lý Sản phẩm (kèm Puck editor + form thông số động)
- Quản lý Blog
- Quản lý Đối tác
- Sửa nội dung Giới thiệu
- Quản lý tài khoản admin (chỉ SUPER_ADMIN thấy mục này)

---

## 6. Lộ trình triển khai theo giai đoạn

### Giai đoạn 0 — Khởi tạo hạ tầng

**US-0.1:** Là chủ dự án, tôi muốn hạ tầng kỹ thuật được dựng sẵn để bắt đầu code tính năng.

**Acceptance Criteria:**

- [ ] Repo Next.js (App Router) khởi tạo, deploy thành công lên Vercel
- [ ] Project Supabase được tạo, kết nối thành công với Next.js
- [ ] Bucket Cloudflare R2 được tạo, bật public access, gắn custom domain phụ (vd `cdn.tencongty.vn`)
- [ ] Domain chính của khách hàng được gắn vào Vercel, HTTPS hoạt động
- [ ] Cấu trúc i18n routing (`/vi`, `/en`) hoạt động, mặc định redirect về `/vi`

---

### Giai đoạn 1 — Danh mục sản phẩm cơ bản (MVP hiển thị)

**US-1.1:** Là khách truy cập, tôi muốn xem danh sách sản phẩm theo từng loại ấn phẩm, để dễ tìm loại mình cần.

**Acceptance Criteria:**

- [ ] Trang liệt kê hiển thị đúng sản phẩm đã publish, lọc theo `product_type`
- [ ] Có ô tìm kiếm theo tên sản phẩm (tiếng Việt và tiếng Anh)
- [ ] Trang render server-side (SSR/SSG), xem được source HTML đầy đủ nội dung (không phải render bằng JS phía client)
- [ ] Responsive tốt trên mobile

**US-1.2:** Là khách truy cập, tôi muốn xem trang chi tiết 1 sản phẩm, để hiểu rõ về sản phẩm đó.

**Acceptance Criteria:**

- [ ] Hiển thị đúng tên, mô tả ngắn, ảnh đại diện của sản phẩm
- [ ] URL chi tiết sản phẩm là slug thân thiện SEO (vd `/vi/san-pham/danh-thiep-cao-cap`)
- [ ] Chuyển được giữa bản tiếng Việt và tiếng Anh của cùng 1 sản phẩm

**US-1.3:** Là chủ doanh nghiệp, tôi muốn Google index đúng nội dung song ngữ, để không bị tính trùng lặp nội dung.

**Acceptance Criteria:**

- [ ] Có thẻ `hreflang` liên kết đúng cặp trang vi/en
- [ ] Có `sitemap.xml` liệt kê đầy đủ URL cả 2 ngôn ngữ
- [ ] Có `robots.txt` hợp lệ
- [ ] Mỗi trang có `<title>` và `meta description` riêng theo ngôn ngữ

---

### Giai đoạn 2 — Trang quản trị & Phân quyền

**US-2.1:** Là admin, tôi muốn đăng nhập vào trang quản trị bằng tài khoản riêng.

**Acceptance Criteria:**

- [ ] Đăng nhập qua Supabase Auth (email/password)
- [ ] Truy cập `/admin` khi chưa đăng nhập sẽ redirect về trang login
- [ ] Sau đăng nhập, hệ thống nhận diện đúng role (SUPER_ADMIN hoặc ADMIN)

**US-2.2:** Là SUPER_ADMIN, tôi muốn tạo/sửa/xóa loại ấn phẩm và định nghĩa bộ thông số kỹ thuật riêng cho từng loại.

**Acceptance Criteria:**

- [ ] Form tạo loại ấn phẩm cho phép định nghĩa danh sách trường thông số (tên trường, kiểu dữ liệu: text/số/lựa chọn)
- [ ] ADMIN chỉ xem được, không có nút sửa/xóa loại ấn phẩm

**US-2.3:** Là admin, tôi muốn CRUD sản phẩm và upload ảnh gallery lên Cloudflare R2.

**Acceptance Criteria:**

- [ ] Form nhập specs tự động sinh field theo `spec_schema` của loại ấn phẩm đã chọn
- [ ] Upload nhiều ảnh, sắp xếp thứ tự, ảnh được lưu vào R2 và URL được lưu vào `product_images`
- [ ] ADMIN xóa sản phẩm → chỉ soft-delete (set `deleted_at`), không xóa khỏi database
- [ ] SUPER_ADMIN có thêm nút "Xóa vĩnh viễn"
- [ ] Sản phẩm đã soft-delete không hiển thị ở frontend công khai

---

### Giai đoạn 3 — Page Builder & Thông số động

**US-3.1:** Là admin, tôi muốn soạn phần giới thiệu chi tiết sản phẩm bằng cách kéo-thả các block nội dung tự do.

**Acceptance Criteria:**

- [ ] Trang admin sản phẩm tích hợp Puck editor, cho phép thêm/sắp xếp block: văn bản, ảnh, tiêu đề, chia cột
- [ ] Nội dung lưu dạng JSON vào `content_blocks_vi`/`content_blocks_en`
- [ ] Soạn riêng bản tiếng Việt và tiếng Anh cho cùng 1 sản phẩm
- [ ] Trang chi tiết sản phẩm (frontend) render đúng nội dung đã soạn, **render server-side** (không mất SEO)

**US-3.2:** Là admin, tôi muốn khi tạo sản phẩm mới, hệ thống tự điền sẵn bố cục mẫu theo loại ấn phẩm đã chọn.

**Acceptance Criteria:**

- [ ] Khi chọn loại ấn phẩm lúc tạo mới, Puck editor tự load `default_layout_template` của loại đó làm điểm bắt đầu
- [ ] Admin vẫn có thể chỉnh sửa tự do sau khi áp dụng template

**US-3.3:** Là khách truy cập, tôi muốn thấy bảng thông số kỹ thuật rõ ràng của sản phẩm, tách biệt với phần mô tả tự do.

**Acceptance Criteria:**

- [ ] Bảng thông số hiển thị đúng các trường đã định nghĩa trong `spec_schema` kèm giá trị thực tế
- [ ] Bảng thông số hiển thị **tách biệt về mặt bố cục** với phần nội dung Puck bên dưới

---

### Giai đoạn 4 — Nội dung mở rộng (Blog, Giới thiệu, Đối tác)

**US-4.1:** Là admin, tôi muốn viết và đăng bài blog song ngữ để hỗ trợ SEO.

**Acceptance Criteria:**

- [ ] Editor Tiptap hỗ trợ định dạng cơ bản: tiêu đề, in đậm/nghiêng, chèn ảnh, danh sách
- [ ] Mỗi bài có meta title/description riêng cho từng ngôn ngữ
- [ ] Bài chưa publish (`published_at = null`) không hiển thị công khai
- [ ] Trang danh sách blog phân trang, sắp xếp theo ngày đăng mới nhất

**US-4.2:** Là admin, tôi muốn cập nhật nội dung trang Giới thiệu (câu chuyện, sứ mệnh công ty).

**Acceptance Criteria:**

- [ ] Form sửa nội dung trang Giới thiệu, có preview trước khi lưu
- [ ] Thay đổi cập nhật ngay trên trang public sau khi lưu

**US-4.3:** Là admin, tôi muốn thêm danh sách đối tác/dự án đã in kèm logo.

**Acceptance Criteria:**

- [ ] CRUD đối tác với upload logo lên R2
- [ ] Trang Đối tác hiển thị dạng lưới logo, sắp xếp theo `sort_order`

---

### Giai đoạn 5 — Trải nghiệm khách hàng & Hoàn thiện SEO

**US-5.1:** Là khách truy cập, tôi muốn xem gallery ảnh sản phẩm và phóng to (zoom) để xem chi tiết.

**Acceptance Criteria:**

- [ ] Gallery hiển thị đầy đủ ảnh theo `sort_order`
- [ ] Click vào ảnh mở chế độ zoom/lightbox
- [ ] Ảnh tối ưu qua Next.js Image (tự động resize, WebP/AVIF)

**US-5.2:** Là khách truy cập, tôi muốn xem các sản phẩm liên quan cùng loại để tham khảo thêm.

**Acceptance Criteria:**

- [ ] Hiển thị tối đa N sản phẩm cùng `product_type_id`, loại trừ sản phẩm đang xem
- [ ] Không hiển thị sản phẩm đã soft-delete hoặc chưa publish

**US-5.3:** Là khách truy cập, tôi muốn liên hệ báo giá nhanh qua Zalo ngay tại trang sản phẩm.

**Acceptance Criteria:**

- [ ] Nút "Liên hệ báo giá" mở link Zalo (`https://zalo.me/<số điện thoại>`) trên mobile
- [ ] Trên desktop, hiển thị mã QR Zalo để quét bằng điện thoại
- [ ] Không cần lưu dữ liệu vào database — xử lý hoàn toàn phía frontend

**US-5.4:** Là chủ doanh nghiệp, tôi muốn website đạt chuẩn SEO kỹ thuật đầy đủ trước khi ra mắt chính thức.

**Acceptance Criteria:**

- [ ] Structured data (schema.org `Product`) được nhúng đúng cho từng trang sản phẩm
- [ ] Open Graph tags đầy đủ cho chia sẻ mạng xã hội
- [ ] Domain đã verify trên Google Search Console, đã submit sitemap
- [ ] Kiểm tra Core Web Vitals đạt mức tốt (qua Lighthouse/PageSpeed Insights)

---

## 7. Yêu cầu phi chức năng

| Hạng mục         | Yêu cầu                                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| SEO              | SSR/SSG bắt buộc cho mọi trang public, không dùng client-only rendering cho nội dung chính                        |
| Hiệu năng        | Ảnh tối ưu qua Next.js Image; Core Web Vitals ở mức "Good"                                                        |
| Bảo mật          | RBAC thực thi bằng RLS ở database, không chỉ ở frontend; bucket R2 chỉ public cho ảnh, không public cho quyền ghi |
| Khả năng mở rộng | Schema thông số động (`spec_schema`) cho phép thêm loại ấn phẩm mới không cần sửa code                            |
| Chi phí          | Toàn bộ hạ tầng nằm trong free tier ở giai đoạn ra mắt (~$0/tháng)                                                |

---

## 8. Design system (UI/UX) & Design tokens

Đọc [design_handoff_hoang_dung_website/README.md](design_handoff_hoang_dung_website/README.md) và làm theo đúng hướng dẫn trong đó: dựng website Next.js (App Router) + Tailwind CSS tái tạo pixel-perfect các thiết kế trong file HTML đính kèm. Bắt đầu từ design tokens + component dùng chung, rồi trang chi tiết sản phẩm trước, các trang public còn lại, cuối cùng là admin + page builder.

---

## 9. Ghi chú triển khai

Tài liệu này được chia theo giai đoạn để có thể đưa từng phần cho Claude Code thực hiện tuần tự — nên hoàn thành và kiểm tra Acceptance Criteria của một giai đoạn trước khi chuyển sang giai đoạn kế tiếp, vì các giai đoạn sau phụ thuộc vào data model và hạ tầng của giai đoạn trước.
