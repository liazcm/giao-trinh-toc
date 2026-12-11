# AGENTS.md — Quy tắc biên soạn Giáo trình Nghề Tóc Cơ Bản (Local Web)

Tài liệu này là chuẩn mực bắt buộc cho mọi lượt biên soạn nội dung, thêm bài học mới, vẽ sơ đồ kỹ thuật SVG và nâng cấp giao diện trong dự án **Giáo trình Nghề Tóc Cơ Bản (Chuẩn thực hành salon tại Việt Nam)**.

---

## 1. Mục tiêu & Đối tượng người học

- **Đối tượng:** Người mới bắt đầu hoàn toàn (chưa có nền tảng nghề tóc hoặc đang là học viên/thợ phụ mới làm quen môi trường salon).
- **Mục tiêu cốt lõi:** Đơn giản, dễ hiểu, logic chặt chẽ, kiến thức chính xác về mặt kỹ thuật và sát thực tế vận hành salon tại Việt Nam.
- **Nguyên tắc biên soạn:**
  - Luôn đi từ **bản chất / nguyên lý (tại sao làm vậy)** đến **thao tác thực tế (làm như thế nào)**.
  - Không viết lý thuyết suông, không dùng câu chữ hàn lâm sáo rỗng, không đánh đố người mới.
  - Mọi hướng dẫn thao tác phải cụ thể (tư thế, vị trí, tỷ lệ, thời gian, dấu hiệu nhận biết bằng mắt và tay).

---

## 2. Cấu trúc thư mục dự án

```text
d:\GIAO-TRINH\
├── index.html                  # Giao diện chính Local Web (chạy trực tiếp file:// hoặc local server)
├── AGENTS.md                   # Quy tắc biên soạn & tiêu chuẩn kỹ thuật (file này)
├── styles/
│   ├── main.css                # Giao diện Sáng/Tối, bố cục responsive, typography đọc lâu
│   └── print.css               # Kiểu định dạng riêng cho @media print & Chế độ xem xuất PDF
├── js/
│   └── app.js                  # Logic điều hướng, tìm kiếm, tiến độ, ghi chú localStorage, chế độ in
├── data/
│   ├── curriculum.js           # Cây mục lục chuẩn 10 Phần → 10 Chương → 39 Bài (nguồn chân lý duy nhất)
│   └── lessons/
│       ├── bai-01.js           # Nội dung chi tiết Bài 1
│       ├── bai-02.js           # ...
│       └── ...                 # Đến bai-39.js
└── assets/
    └── diagrams/
        ├── bai-01-lo-trinh-nghe-toc.svg
        ├── bai-01-van-hoa-salon.svg
        └── ...                 # Quy ước: bai-XX-<ten-khong-dau>.svg
```

### Quy tắc tương thích `file://` và Local Server
- Ứng dụng **không sử dụng ES Modules (`import/export`) hoặc `fetch()` đọc file nội bộ** để đảm bảo người dùng có thể mở thẳng `index.html` trên trình duyệt mà không gặp lỗi CORS.
- Mỗi file bài học trong `data/lessons/bai-XX.js` đăng ký dữ liệu qua hàm chuẩn `window.registerLesson({ ... })`.
- Khi thêm bài mới `data/lessons/bai-XX.js`, chỉ cần khai báo thêm đúng 1 dòng `<script src="data/lessons/bai-XX.js"></script>` trong `index.html` (ngay trước `js/app.js`). Hệ thống tự động nhận diện bài đã hoàn thiện thay vì trạng thái *Sắp biên soạn*.

---

## 3. Quy tắc thuật ngữ & văn phong

1. **Ưu tiên tiếng Việt phổ thông, chuẩn nghề tại Việt Nam:**
   - Dùng cách gọi sát thực tế salon Việt Nam: *thợ phụ, thợ chính, chia tép, bắt lớp, mềm hóa, khử kiềm, vào thuốc, nâng tông, triệt sắc, cụp chân, mái bay...*
2. **Xử lý thuật ngữ quốc tế (Bắt buộc):**
   - Khi xuất hiện thuật ngữ chuyên ngành quốc tế (ví dụ: *one-length*, *graduation*, *layer*, *elevation*, *cutting angle*, *disulfide*, *hydro*, *level*, *tone*, *ergonomics*, *point cutting*, *setting*...), **luôn giải thích rõ nghĩa tiếng Việt ngay tại chỗ** trong lần xuất hiện đầu tiên của bài.
   - Ví dụ đúng: `góc nâng (Elevation — góc nâng tép tóc so với bề mặt da đầu hoặc phương ngang)` hoặc `liên kết Disulfide (liên kết cầu nối lưu huỳnh bền vững quyết định độ thẳng/xoăn tự nhiên của sợi tóc)`.
   - Khai báo đầy đủ các thuật ngữ đó vào mảng `terms` trong file bài học để **Thanh tìm kiếm nhanh** tìm được bằng cả tiếng Việt lẫn từ khóa tiếng Anh.
3. **Văn phong rõ ràng, hành động cụ thể:**
   - Câu ngắn gọn, một đoạn chỉ truyền đạt một ý trọng tâm.
   - Dùng danh sách đánh số cho quy trình có thứ tự, dùng gạch đầu dòng cho tiêu chí/nguyên tắc, dùng bảng khi so sánh các mức độ hoặc thông số.

---

## 4. Cấu trúc bắt buộc của mỗi bài học (7 mục cố định)

Mọi bài học từ Bài 1 đến Bài 39 **phải đầy đủ 7 phần sau** theo đúng trình tự:

1. **Mục tiêu bài học** (`objectives`)
   - 3–5 gạch đầu dòng bắt đầu bằng động từ hành động cụ thể (*Hiểu rõ..., Phân biệt được..., Thực hiện đúng..., Tránh được...*).
2. **Kiến thức & nguyên lý cốt lõi** (`coreConcepts`)
   - Giải thích bản chất kỹ thuật: *Tại sao phải làm như vậy? Cơ chế gì xảy ra nếu làm sai?*
   - Chia thành các tiểu mục rõ ràng, có thể kèm bảng so sánh hoặc hộp ghi nhớ nguyên tắc vàng.
3. **Dụng cụ & chuẩn bị** (`preparation`)
   - Liệt kê dụng cụ, vật tư, không gian hoặc tâm thế/tác phong cần chuẩn bị trước khi vào thao tác.
   - Với các bài nền tảng tư duy (như Bài 1), ghi rõ chuẩn bị về tác phong, sổ tay học nghề và kỷ luật cá nhân tại salon.
4. **Các bước thực hiện / triển khai chi tiết** (`steps`)
   - Trình bày theo trình tự thời gian/thao tác thực tế (Bước 1, Bước 2, ...).
   - Mỗi bước nêu rõ: **Tên bước**, **Thao tác cụ thể**, và **Điểm kiểm soát chất lượng (Check-point)** để người mới tự kiểm tra mình đã làm đúng chưa.
5. **Sơ đồ kỹ thuật minh họa (`.svg`)** (`diagrams`)
   - Tối thiểu **1 sơ đồ `.svg`** riêng cho mỗi bài (khuyến khích 1–2 sơ đồ với bài nhiều kỹ thuật).
   - File đặt tại `assets/diagrams/bai-XX-<ten-khong-dau>.svg`.
   - Phải có tiêu đề sơ đồ (`title`), chú thích cách đọc hình (`caption`), và mô tả văn bản thay thế (`alt`).
6. **Lỗi thường gặp & cách xử lý thực tế** (`commonMistakes`)
   - Trình bày 3–5 lỗi phổ biến nhất mà người mới hay mắc tại salon Việt Nam.
   - Mỗi lỗi bắt buộc có 3 ý: **Biểu hiện lỗi**, **Nguyên nhân gốc rễ**, và **Cách khắc phục thực tế**.
7. **Ghi chú cá nhân** *(tự động hiển thị bởi ứng dụng Web)*
   - Khu vực riêng dưới cuối mỗi bài để học viên ghi chép kinh nghiệm thực hành, lưu tự động qua `localStorage`.
   - **Không** đưa mục này vào bản in / xuất PDF.

---

## 5. Chuẩn cấu trúc dữ liệu bài học (`data/lessons/bai-XX.js`)

Mỗi file bài học sử dụng đúng schema dưới đây:

```js
window.registerLesson({
  id: 'bai-01',                     // Khớp chính xác id trong data/curriculum.js
  readTime: '12 phút đọc',
  level: 'Nền tảng',                // Nền tảng | Cơ bản | Thực hành | Nâng cao
  summary: 'Tóm tắt 1–2 câu ngắn gọn về trọng tâm bài học.',
  keywords: ['tư duy nghề tóc', 'thợ phụ', 'văn hóa salon', 'lộ trình'],
  terms: [
    {
      term: 'Salon (Tiệm tóc chuyên nghiệp)',
      meaning: 'Không gian cung cấp dịch vụ làm đẹp tóc có quy trình chuẩn, phân công vai trò và tiêu chuẩn phục vụ rõ ràng.'
    }
  ],
  objectives: [
    'Mục tiêu cụ thể 1...',
    'Mục tiêu cụ thể 2...'
  ],
  coreConcepts: [
    {
      heading: 'Tiểu mục kiến thức 1',
      paragraphs: ['Đoạn văn giải thích nguyên lý...'],
      bullets: ['Ý chính 1', 'Ý chính 2'],          // Tùy chọn
      note: 'Nguyên tắc vàng cần nhớ...',           // Tùy chọn
      table: {                                      // Tùy chọn
        headers: ['Cột 1', 'Cột 2'],
        rows: [['Giá trị A', 'Giá trị B']]
      }
    }
  ],
  preparation: {
    intro: 'Mô tả ngắn về mục đích khâu chuẩn bị.',
    items: [
      { name: 'Tên dụng cụ / Hạng mục', detail: 'Công dụng hoặc tiêu chuẩn kiểm tra trước khi làm.' }
    ]
  },
  steps: [
    {
      title: 'Tên bước thực hiện',
      detail: 'Mô tả thao tác cụ thể, dễ làm theo.',
      checkpoint: 'Dấu hiệu nhận biết đã làm đúng bước này.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-XX-ten-so-do.svg',
      title: 'Hình X.1: Tên sơ đồ kỹ thuật',
      caption: 'Hướng dẫn ngắn cách đọc sơ đồ và ý nghĩa ký hiệu.',
      alt: 'Mô tả đầy đủ nội dung sơ đồ cho trình đọc màn hình.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Mô tả lỗi thường gặp',
      cause: 'Nguyên nhân dẫn đến lỗi',
      fix: 'Cách xử lý ngay tại salon và phòng tránh lần sau'
    }
  ]
});
```

---

## 6. Quy chuẩn thiết kế Sơ đồ kỹ thuật SVG (`assets/diagrams/*.svg`)

Mọi sơ đồ SVG trong giáo trình phải tuân thủ quy chuẩn kỹ thuật thống nhất để đọc rõ trên màn hình (cả Sáng lẫn Tối) và sắc nét khi xuất PDF:

1. **Khung hình & Tỷ lệ:**
   - Khai báo rõ `viewBox` (khuyến nghị `viewBox="0 0 920 460"` hoặc `viewBox="0 0 920 520"` cho sơ đồ nhiều tầng), luôn có `xmlns="http://www.w3.org/2000/svg"`, `role="img"`, `<title>` và `<desc>`.
   - Luôn có lớp nền sáng sạch (`<rect width="100%" height="100%" rx="12" fill="#FFFFFF"/>`) để đảm bảo độ tương phản tuyệt đối trên cả Dark Mode lẫn bản in PDF.
2. **Hệ màu có mục đích (Không tô màu trang trí tùy tiện):**
   - **Nét cấu trúc / viền chính:** `#1C2321` (đậm, `stroke-width="2"`) và `#64746F` (nét phụ/gióng, `stroke-width="1.25"`).
   - **Điểm nhấn kỹ thuật / Hướng thao tác chính:** `#1F5E55` (xanh ngọc đậm), nền nhấn nhạt `#E8F3F0`.
   - **Đường góc độ / chia khu / đo lường:** `#1D5B8C` (xanh dương kỹ thuật), nền nhạt `#EAF2F8`.
   - **Cảnh báo / Vùng tránh / Lỗi cần lưu ý:** `#B45309` hoặc `#B91C1C`, nền nhạt `#FEF3C7` hoặc `#FEE2E2`.
   - **Mốc hoàn thiện / Kết quả đạt chuẩn:** `#1E6B45`, nền nhạt `#E9F6EF`.
3. **Typography & Chú thích trực tiếp trên hình:**
   - Dùng đồng bộ bộ font không chân gọn gàng, hỗ trợ tối ưu dấu tiếng Việt: `font-family="'Be Vietnam Pro', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"`. Không dùng font có chân (serif).
   - Tiêu đề sơ đồ trong khung: `16px–18px`, `font-weight="700"`.
   - Nhãn chính trong khối: `13px–14px`, `font-weight="600"`.
   - Chú thích chi tiết / mũi tên chỉ dẫn: `11.5px–12.5px`, `font-weight="400"`.
   - **Cấm chồng chữ, cấm tràn khung:** Mọi chữ phải có khoảng thở (padding tối thiểu `10px–14px`), kiểm tra kỹ dấu tiếng Việt ở dòng trên/dưới không bị chạm đường viền.
   - **Chú thích trực tiếp trên hình:** Dùng đường gióng (`leader line`) và mũi tên gọn gàng chỉ thẳng vào vị trí kỹ thuật thay vì để ký hiệu `A, B, C` buộc người đọc phải dò bảng giải thích ở xa.
4. **Cấm dùng hình rỗng / placeholder:**
   - Mỗi sơ đồ phải thể hiện thật cấu trúc, tỷ lệ, góc độ, quy trình hoặc mối quan hệ kỹ thuật của bài học.

---

## 7. Quy chuẩn Typography, Responsive di động & Xuất bản PDF

### 7.1. Hệ chữ đồng nhất (Web, SVG & PDF)
- Toàn bộ giao diện web (tiêu đề `h1, h2, h3`, nội dung bài học, sidebar mục lục, nút bấm), chú thích trong sơ đồ `.svg` và bản in PDF (`@media print`) đều dùng **một hệ font không chân gọn gàng, tròn nét**:
  ```css
  'Be Vietnam Pro', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif
  ```
- **Không sử dụng font có chân (serif)** ở tiêu đề hay đoạn văn để đảm bảo dấu tiếng Việt rõ nét ở mọi cỡ chữ và đồng bộ hoàn toàn giữa Web và PDF.
- Giữ dự phòng `system-ui, -apple-system, sans-serif` để khi mở offline không có internet vẫn giữ nguyên nét chữ không chân sạch sẽ.

### 7.2. Cỡ chữ & Tối ưu hiển thị điện thoại (`<= 768px`)
- **Màn hình máy tính:** Cỡ chữ nội dung chính tối thiểu `16px–17px` (`1.03rem–1.05rem`), `line-height: 1.75` giúp đọc lâu không mỏi mắt.
- **Màn hình điện thoại (`@media (max-width: 768px)`):**
  - Cỡ chữ nội dung bài học: `17px`, `line-height: 1.75`.
  - Tiêu đề bài `h1`: `1.5rem–1.65rem`; tiêu đề mục `h2`: `1.2rem`.
  - Chữ trong sidebar mục lục tối thiểu `15px`, tự động thu gọn thành menu trượt (drawer) mở từ thanh trên cùng.
  - Giảm padding hai bên vùng đọc bài xuống `16px–18px` để chữ chiếm tối đa chiều ngang màn hình.
  - Vùng chạm các nút tương tác chính (*Bài trước / Bài tiếp theo*, *Đánh dấu đã hoàn thành*, *Sáng / Tối*, nút lưu/xóa ghi chú) đạt tối thiểu `44px` chiều cao để bấm thoải mái bằng một tay.

### 7.3. Quy chuẩn xuất bản PDF (`@media print` & Bản xem xuất sạch)
Khi chỉnh sửa giao diện hoặc bổ sung bài học mới, phải đảm bảo:
- Giữ nguyên font không chân `'Be Vietnam Pro', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` trong `@media print` và chế độ xem xuất PDF.
- **Chỉ nội dung học chính** được in ra theo thứ tự phân cấp **Phần → Chương → Bài** (gồm Mục 1 đến Mục 6 của từng bài).
- **Loại bỏ hoàn toàn khỏi bản in:** Sidebar mục lục, thanh tìm kiếm, nút chuyển bài, nút Sáng/Tối, nút đánh dấu hoàn thành, thanh tiến độ và **khung Ghi chú cá nhân**.
- Không cắt đôi sơ đồ SVG hoặc bảng so sánh qua trang (`break-inside: avoid` / `page-break-inside: avoid`).
- Các tiêu đề Phần/Chương/Bài không bị mồ côi ở cuối trang (`break-after: avoid`).

---

## 8. Checklist nghiệm thu trước khi hoàn tất một bài học mới

- [ ] Đủ 7 mục theo đúng cấu trúc bắt buộc (6 mục nội dung trong file `.js` + mục Ghi chú cá nhân tự hiển thị trên web).
- [ ] Mọi thuật ngữ quốc tế xuất hiện trong bài đều có giải thích tiếng Việt rõ ràng ngay tại chỗ và được đưa vào mảng `terms`.
- [ ] Có tối thiểu 1 file sơ đồ `.svg` hợp lệ trong `assets/diagrams/`, không lỗi chữ/tràn khung, đọc rõ ở cả chế độ Sáng, Tối và In PDF.
- [ ] Đã thêm `<script src="data/lessons/bai-XX.js"></script>` vào `index.html`.
- [ ] Đã kiểm tra hiển thị bài học, tìm kiếm theo từ khóa tiếng Việt/quốc tế, đánh dấu hoàn thành, lưu ghi chú và xem thử bản in PDF.
