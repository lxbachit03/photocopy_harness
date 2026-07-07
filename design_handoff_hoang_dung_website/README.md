# Handoff: Website catalog in ấn "Photocopy Hoàng Dung"

> **PROMPT CHO CLAUDE CODE** — đọc toàn bộ file này trước khi viết code. File
> `Thiết kế UI — Hoàng Dung.dc.html` trong thư mục là **bản thiết kế tham chiếu
> viết bằng HTML** (mockup tĩnh, ảnh dùng placeholder sọc chéo) — KHÔNG phải code
> production. Nhiệm vụ: **tái tạo pixel-perfect các thiết kế này bằng Next.js
> (App Router) + Tailwind CSS**, theo đúng token và spec bên dưới.

## Overview

Website catalog ấn phẩm in ấn (danh thiếp, catalogue, tờ rơi, hộp giấy, túi giấy,
tem nhãn) cho doanh nghiệp gia đình tại Việt Nam, 20 năm kinh nghiệm.

- **Song ngữ VI/EN** (i18n route hoặc next-intl; nội dung EN sẽ bổ sung sau —
  dựng sẵn cấu trúc song ngữ, fallback về VI khi thiếu bản dịch).
- **SEO**: SSR/SSG, metadata per-page, semantic HTML, sitemap.
- **Mobile-first**: khách chủ yếu dùng điện thoại; kênh liên hệ chính là **nút
  mở Zalo** (deep link `https://zalo.me/<số điện thoại>`).
- **Admin** cho 2 nhân viên không rành thiết kế: CRUD sản phẩm/blog/đối tác,
  page builder với **6 block kiểu dáng khóa cứng** (không cho chọn màu/font).

## Fidelity

**High-fidelity.** Màu, chữ, spacing, bo góc, copy trong mockup là bản chốt —
tái tạo chính xác. Ảnh sọc chéo = placeholder, thay bằng `next/image` với ảnh
thật do admin upload.

## Cách đọc file thiết kế

Mở `Thiết kế UI — Hoàng Dung.dc.html` trong browser. Trang là một canvas gồm
các "lượt" (mới nhất trên cùng), mỗi màn hình có mã neo (badge):

- Turn 3: `3a` Blog list mobile · `3b` Giới thiệu mobile · `3c` Đối tác mobile ·
  `3d` Lightbox mobile · `3e` Lightbox desktop
- Turn 2 (bộ chính): `2a` Chi tiết SP desktop · `2b` Danh sách SP desktop ·
  `2c` Danh sách SP mobile + skeleton + empty state · `2d`/`2e` Trang chủ
  desktop/mobile · `2f` Blog list desktop · `2g` Blog detail mobile ·
  `2h` Giới thiệu desktop · `2i` Đối tác desktop · `2j` Admin dashboard ·
  `2k` Admin form SP + page builder · `2l` Admin danh sách + empty state ·
  `2m` Style guide
- Turn 1: các phương án thăm dò ban đầu — **bỏ qua**, chỉ tham khảo `1b`
  (phương án đã chốt, bản mobile chi tiết SP) và `1d`.

Mobile mock = 390px, desktop mock = 1200px (container max-width ~1200, padding
ngang 36px desktop / 16–20px mobile).

## Design tokens (tailwind.config — theme.extend)

```js
colors: {
  ink:    '#1C1B1A',   // chữ chính, footer bg, sidebar admin
  body:   '#4A4741',   // chữ đoạn văn
  muted:  '#6E6A63',   // chữ phụ (đạt ~4.5:1 trên paper)
  faint:  '#9B968D',   // meta, label mờ
  navy:   { DEFAULT: '#24406B', tint: '#EDF1F7' },  // nhấn thương hiệu duy nhất
  zalo:   '#0068FF',   // CHỈ dùng cho CTA Zalo
  paper:  '#FBFAF7',   // nền web public
  admin:  '#F4F3F0',   // nền admin
  line:   '#E7E4DE',   // viền card; viền input: '#D8D4CC'
  success:'#1E7A46', warning:'#8A6D1E', danger:'#B4552D',
  // nền badge: success '#E7F3EC', warning '#F6EFDC'
}
fontFamily: {
  sans:  ['Be Vietnam Pro', 'system-ui', 'sans-serif'],  // UI + nội dung
  serif: ['Lora', 'serif'],                              // tiêu đề trang public
}
```

- Fonts từ Google Fonts qua `next/font`, weights: Be Vietnam Pro 400/500/600/700,
  Lora 500/600 (+italic). **Admin không dùng serif.**
- Bo góc: ảnh **2px**, card/input **8–12px**, chip/pill/CTA **999px**.
- Card trắng + viền 1px `line`, **không đổ bóng** — trừ CTA Zalo:
  `shadow: 0 8px 20px rgba(0,104,255,.22)`.
- Spacing bậc 4px. Mọi nút/hit target cao **≥44px**.
- Typography: H1 public serif 24–44px; H2 serif 18–26px; body 13.5–15px,
  line-height ≥1.7; label uppercase 10.5–11px, letter-spacing .14em, màu navy
  hoặc faint.
- Link mặc định màu navy, hover `#0068FF`.

## Component tái sử dụng

- **Header public**: cao 66px desktop / 56px mobile, nền paper, viền dưới `line`.
  Logo chữ serif "Hoàng Dung" + dấu chấm navy. Desktop: nav 5 mục (active = navy
  600 + border-bottom 2px navy), toggle "VI / EN", nút pill Zalo nhỏ (h42).
  Mobile: toggle VI/EN + hamburger (mở menu — tự dựng drawer đơn giản cùng token).
- **Nút Zalo (primary CTA)**: pill `bg-zalo`, chữ trắng 700, icon Zalo trong
  vòng tròn trắng (dùng logo Zalo chính thức hoặc chữ "Z"), h 46–54px.
  **Tối đa 1 CTA Zalo nổi bật mỗi màn hình.**
- **Nút secondary public**: pill viền 1.5px ink, chữ ink 600.
- **Nút admin primary**: `bg-navy`, radius 8px, h44.
- **ProductCard**: ảnh radius 2px → label category uppercase faint 10px → tên
  serif 600 → meta 12px faint ("350gsm · từ 2 hộp").
- **Footer public**: nền ink, 3 cột (logo+mô tả / Liên hệ / Giờ làm việc),
  chữ `#C9C4BB`, label uppercase `#6E6A63`.
- **Badge trạng thái (admin)**: pill 10.5px 600 — "Đã đăng" success, "Bản nháp"
  warning.

## Screens / Views

### 1. Chi tiết sản phẩm (`2a` desktop, `1b` mobile) — quan trọng nhất
- Breadcrumb 12.5px faint.
- **Gallery**: desktop 2 cột (ảnh chính ~4:3 + hàng thumbnail 86×64, thumb active
  outline 2px navy, ô cuối "+N"); mobile full-bleed cao 300px, counter "1 / 5"
  pill đen mờ góc trái dưới, vuốt ngang. Click/chạm mở **lightbox** (xem mục 8).
- **Khối thông tin**: label category uppercase navy → H1 serif → mô tả ngắn muted.
- **Bảng thông số** (cố định 5 trường): lưới 2 cột, ô trắng viền `line` radius
  12px, mỗi ô = label uppercase 9.5px faint + giá trị 14.5px 600; trường cuối
  (SL tối thiểu) span 2 cột. Trường: Khổ giấy, Chất liệu, Định lượng (gsm),
  Cán màng, Số lượng tối thiểu.
- **CTA**: desktop inline — pill Zalo (flex-1, h54) + nút tròn gọi điện 54px
  viền `line`; dòng trust 12px faint căn giữa bên dưới. **Mobile: sticky bottom**
  — gradient paper mờ dần phía trên, pill Zalo h52 + nút tròn gọi 52px.
- **Nội dung mô tả** (render từ JSON page builder): cột giữa max-w 720px.
- **Sản phẩm liên quan**: desktop grid 4 cột dưới heading uppercase có
  border-top; mobile scroll ngang / grid 2 cột.
- Footer.

### 2. Danh sách sản phẩm (`2b`, `2c`)
- H1 serif + đếm số SP; ô tìm kiếm pill trắng viền `line` h46 (desktop 340px
  góc phải; mobile full-width dưới H1).
- Hàng chip lọc theo loại (pill h38; active = bg navy chữ trắng); mobile scroll
  ngang.
- Grid SP: desktop 4 cột gap 24; mobile 2 cột gap 14.
- Phân trang: nút tròn 40px (desktop). 
- **Skeleton**: đúng tỉ lệ card thật (khối ảnh + 2 dòng), màu `#ECE9E3`/`#F1EFEA`,
  animate-pulse.
- **Empty state**: icon tròn 56px nền `#F1EFEA`, tiêu đề serif "Không tìm thấy
  sản phẩm", mô tả + nút Zalo nhỏ (h44) — copy như mock `2c`.

### 3. Trang chủ (`2d`, `2e`)
- Hero: desktop 2 cột (trái: label uppercase "Photocopy & in ấn · từ 2006", H1
  serif 44px, mô tả, CTA Zalo + secondary "Xem sản phẩm"; phải: ảnh full-bleed
  min-h 420px). Mobile: ảnh full-bleed 230px trước, text sau, 2 nút xếp dọc.
- **Trust band**: 3 ô ngăn bằng border `line` — "20 năm / 200+ / 24h" (số serif
  34px desktop, 20px mobile). *Số 200+ là placeholder — hỏi khách số thật.*
- Sản phẩm nổi bật: 3 cột desktop / 2 cột mobile, link "Tất cả sản phẩm →" navy.
- Danh mục: 6 card trắng nhỏ (desktop 6 cột).
- CTA band: card navy radius 12px — heading serif trắng "Chưa biết chọn chất
  liệu nào?", mô tả `#AEBDD4`, nút Zalo.
- Footer.

### 4. Blog (`2f`, `3a` list; `2g` detail)
- List: bài nổi bật lớn (desktop 2 cột ảnh/text; mobile ảnh trên) + lưới 3 cột
  desktop / hàng ngang mobile (text trái + thumb 96×72 phải, ngăn border-top).
  Chip chuyên mục như trang SP. Nút "Xem thêm bài viết" secondary (mobile).
- Detail: meta "Chuyên mục · ngày · X phút đọc" → H1 serif → ảnh cover
  full-bleed → thân bài (p 14px lh 1.85, H2 serif, quote serif italic căn giữa)
  → card CTA tư vấn (trắng viền `line`, nút Zalo nhỏ h44). Desktop: cột 720px
  căn giữa.

### 5. Giới thiệu (`2h` desktop, `3b` mobile)
Hero text căn giữa (max-w 760) → 2 ảnh xưởng (desktop 2 cột / mobile 1 ảnh
full-bleed) → trust band 3 số → 3 giá trị ("Tư vấn thật / Giao đúng hẹn / Đồng
hành lâu dài") → mobile thêm card navy CTA giờ làm việc + Zalo.

### 6. Đối tác (`2i` desktop, `3c` mobile)
H1 serif "200+ doanh nghiệp đã tin tưởng" → lưới card (desktop 3 cột / mobile
dọc): logo (placeholder 120×52) + tên serif + mô tả dự án đã in 12.5px. Card
cuối viền dashed `#C9C4BB` + nút Zalo "Bạn muốn thành đối tác tiếp theo?".

### 7. Admin (`2j`, `2k`, `2l`) — route riêng, có auth đơn giản
- Layout: sidebar cố định 220px nền ink (menu: Tổng quan, Sản phẩm, Blog, Đối
  tác; active = bg `#3B3936`; user card dưới cùng), main nền `admin`, không serif.
- **Dashboard `2j`**: 4 stat card (Sản phẩm 24, Bài blog 12, Đối tác 18, "Thiếu
  bản EN" — số danger) + bảng "Chỉnh sửa gần đây" (thumb, tên, meta, badge).
- **Form sản phẩm `2k`**: thanh trên = breadcrumb + H1 + toggle segmented
  "Tiếng Việt | English" + nút "Xem trước" (outline) + "Lưu & đăng" (navy).
  2 cột: trái = Thông tin cơ bản (tên, mô tả ngắn) + **Page builder**;
  phải = Ảnh sản phẩm (grid thumb + ô dashed "+ Thêm ảnh"), Thông số kỹ thuật
  (5 input cố định, "Cán màng" là select), Hiển thị (badge + switch nổi bật).
- **Page builder**: danh sách block xếp dọc, mỗi block = card viền `line` radius
  8px với tay nắm kéo `⠿`, tag loại block (uppercase navy trên nền navy-tint),
  nội dung xem trước, nút ✕. Block đang chọn: viền 2px navy + nền `#F8FAFC`.
  Dưới cùng: "+ Thêm block" — 6 nút: **Tiêu đề, Đoạn văn, Ảnh full-width,
  Ảnh + Text 2 cột (đảo được trái/phải), Trích dẫn, So sánh 2 cột**.
  Kéo-thả sắp xếp (dnd-kit hoặc tương đương). **Không có tùy chọn màu/font.**
  Lưu dạng JSON `[{type, data}, ...]`; public render đúng kiểu ở mock `2a`
  (Tiêu đề = serif H2; Trích dẫn = serif italic căn giữa + nguồn uppercase;
  So sánh = 2 card trắng có tiêu đề uppercase navy).
- **Danh sách `2l`** (blog/đối tác/SP cùng mẫu): search + nút "+ Viết bài mới";
  bảng cột Tiêu đề (thumb + tên + dòng "VI ✓ · EN ✓" — thiếu EN thì màu danger)
  / Chuyên mục / Cập nhật / Trạng thái / Thao tác (sửa, xóa).
  **Empty state** như mock: icon, "Chưa có đối tác nào", nút thêm.

### 8. Lightbox (`3d` mobile, `3e` desktop)
Overlay nền `#131211`. Header: tên SP + "2 / 5", nút đóng tròn 44px nền
`rgba(255,255,255,.12)`. Giữa: ảnh; mobile pinch-zoom + chạm đúp 2× + vuốt
xuống đóng; desktop mũi tên trái/phải 48px, control "Zoom 100%", phím ←/→/Esc.
Dưới: dải thumbnail (active outline trắng, còn lại opacity .5).

## Interactions & Behavior

- Nút Zalo → mở `https://zalo.me/<phone>` (tab mới trên desktop, app trên mobile).
- Sticky CTA mobile chỉ ở trang chi tiết SP; ẩn khi lightbox mở.
- Tìm kiếm: debounce, lọc client hoặc query param `?q=&cat=` (giữ được khi share).
- Chip lọc = single-select theo loại ấn phẩm.
- Skeleton hiện khi fetch; empty state khi rỗng (cả public lẫn admin).
- Hover desktop: link → zalo-blue; card SP → ảnh scale nhẹ (1.02, 200ms ease) —
  tinh tế, không hiệu ứng phức tạp.
- Admin: confirm trước khi xóa; toast khi lưu thành công.

## State & Data (gợi ý schema)

```ts
Product { id, slug, category, name_vi, name_en?, summary_vi, summary_en?,
  images[], specs: { size, material, gsm, lamination, moq },
  blocks: Block[], blocks_en?: Block[], featured, status: 'published'|'draft' }
Block =
  | { type:'heading',  text }
  | { type:'paragraph', text }
  | { type:'image',    src, alt }
  | { type:'imageText', src, alt, text, imageSide:'left'|'right' }
  | { type:'quote',    text, source? }
  | { type:'compare',  leftTitle, leftText, rightTitle, rightText }
Post { id, slug, category, title_vi/en, cover, body(blocks), status, updatedAt }
Partner { id, name, logo, description_vi/en }
```

## Assets

- Mọi ảnh trong mock là placeholder — dùng ảnh thật từ khách (upload qua admin).
- Icon Zalo: dùng logo chính thức từ bộ brand Zalo; mock tạm dùng chữ "Z".
- Icon UI (search, phone, close, arrow): lucide-react hoặc tương đương, nét mảnh.

## Files

- `Thiết kế UI — Hoàng Dung.dc.html` — toàn bộ mockup (mở bằng browser, style
  inline trên từng element = spec chính xác để đối chiếu).
