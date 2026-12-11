# Prompt thiết kế giao diện cho Google Stitch – Massage Khiếm Thị An Yên

> Cách dùng: Stitch cho kết quả tốt nhất khi làm **từng màn hình một**.
> 1. Dán **PROMPT CHUNG** trước để Stitch tạo trang chủ và hiểu phong cách.
> 2. Sau đó dán lần lượt từng **PROMPT TRANG** (2 → 7), mỗi lần một prompt, trong cùng project để giữ đồng bộ style.
> 3. Cuối cùng dán các **PROMPT CMS** (A → F) để thiết kế trang quản trị.
> Prompt viết bằng tiếng Anh để Stitch hiểu chính xác hơn, còn mọi chữ hiển thị trên giao diện là tiếng Việt.

---

## 1. PROMPT CHUNG + TRANG CHỦ (dán đầu tiên)

```
Design a mobile-first, responsive website (show both mobile 390px and desktop 1440px) for "Massage Khiếm Thị An Yên" – a small, warm, trustworthy massage & wellness spa in Phú Nhuận, Ho Chi Minh City, Vietnam, where all massage therapists are visually impaired (blind) people. ALL visible UI text must be in Vietnamese with correct diacritics.

BRAND & MOOD
- Name meaning: "An Yên" = peace, calm, serenity. The site should feel calm, clean, warm, natural, honest and human – NOT luxury-flashy, NOT neon, NOT sexy/sensual imagery.
- Core message: "Đôi tay nhạy bén – Xua tan đau mỏi sau ngày dài". Secondary: "Nơi chạm đến sự thư giãn bằng đôi tay tận tâm".
- Social mission: creating stable jobs for visually impaired therapists. Show respect and dignity, never pity.

VISUAL STYLE
- Color palette: sage green primary (#6B8F71), deep forest green for text/headers (#2F4A3A), warm cream background (#FAF6EF), soft beige surfaces (#EFE6D8), warm wood/terracotta accent for CTAs (#B9773E), white cards. Zalo blue (#0068FF) only for the Zalo button.
- Typography (must support Vietnamese): headings in "Lora" or "Playfair Display" (serif, elegant), body in "Be Vietnam Pro" (sans-serif). Body text at least 17px on mobile, line-height 1.6.
- Shapes: rounded corners 16–24px, soft shadows, generous white space, subtle organic leaf/stone line illustrations as decoration.
- Imagery: real-looking photos of hands massaging shoulders/back, hot stones, cupping (giác hơi) cups, herbal ingredients, a quiet clean treatment room with soft light, towels, plants. Use image placeholders where appropriate.
- Accessibility is a key value: high contrast (WCAG AA), large tap targets (min 48px), clear focus states, icons always paired with text labels.

GLOBAL ELEMENTS
- Header: logo (leaf + hands icon + text "An Yên"), menu: Trang chủ, Dịch vụ, Bảng giá, Đội ngũ KTV, Thư viện, Blog, Liên hệ. Right side: phone "0399 260 637" and a primary button "Đặt lịch qua Zalo". On mobile: hamburger menu.
- Floating action buttons (bottom-right, always visible on mobile): round Zalo button, round "Gọi ngay" phone button, Messenger button.
- Footer (dark forest green): logo + short mission sentence, address "111C Hoa Lan, phường Cầu Kiệu, TP.HCM (Phú Nhuận cũ)", hotline/Zalo 0399 260 637, email massagekhiemthii@gmail.com, opening hours placeholder "Mở cửa: 9:00 – 22:00 (cả tuần)", quick links, Facebook icon, small embedded map thumbnail, copyright "© 2026 Massage Khiếm Thị An Yên".

IMPORTANT: There is NO online booking form. Every "Đặt lịch" CTA opens Zalo chat (zalo.me/0399260637). Make the Zalo CTA the most prominent action on every screen.

HOMEPAGE SECTIONS (top to bottom)
1. Hero: full-width calm photo of hands massaging shoulders with a cream/green overlay. Small label "Massage Khiếm Thị An Yên – Phú Nhuận". Big headline "Đôi tay nhạy bén – Xua tan đau mỏi sau ngày dài". Sub text "Kỹ thuật viên khiếm thị được đào tạo bài bản, cảm nhận chính xác điểm căng cơ và điều chỉnh lực tay theo phản hồi của bạn." Two buttons: "Đặt lịch qua Zalo" (primary) and "Xem bảng giá" (outline). Small trust row under buttons: "⭐ Khách hàng tin chọn · 1.300+ người theo dõi · Giá rõ ràng".
2. "Vì sao chọn An Yên?" – 4 feature cards with line icons: "Đôi tay nhạy bén" (xúc giác tinh tế, bấm đúng huyệt), "Kỹ thuật viên được đào tạo" (bài bản, giàu kinh nghiệm, tận tâm), "Không gian yên tĩnh" (sạch sẽ, riêng tư, thư giãn), "Giá cả rõ ràng" (niêm yết công khai, không phát sinh).
3. "Dịch vụ nổi bật" – 6 service cards in a grid (2 columns mobile, 3 desktop), each with photo, name, one-line benefit, duration chip and "Xem chi tiết" link:
   - Massage Body thư giãn – Thả lỏng toàn thân, ngủ ngon hơn
   - Massage Cổ – Vai – Gáy – Giảm đau mỏi cho dân văn phòng
   - Massage Chân – Lưu thông khí huyết, hết mỏi chân
   - Đá nóng trị liệu – Làm ấm cơ, giảm căng cứng sâu
   - Giác hơi – Đả thông kinh lạc, giảm nhức mỏi
   - Cạo gió – Thảo dược – Giải cảm, thư thái cơ thể
4. "Bảng giá" teaser: a framed card showing a price-list IMAGE placeholder (the spa uploads a designed price-list image) with button "Xem bảng giá đầy đủ".
5. "Sứ mệnh của chúng tôi" – split layout: left warm photo of therapist; right text "An Yên ra đời với sứ mệnh mang lại sự thư giãn, thoải mái cho khách hàng và tạo công việc ổn định, tự tin cho người khiếm thị." plus 3 small stats placeholders (số KTV, năm kinh nghiệm, lượt khách phục vụ). Button "Tìm hiểu thêm".
6. "Đội ngũ kỹ thuật viên" – horizontal scroll of 4 therapist cards: photo, name, years of experience, specialties tags, short quote. Button "Xem tất cả KTV".
7. "Quy trình trải nghiệm" – 4 numbered steps: 1. Nhắn Zalo đặt lịch → 2. Đến spa, tư vấn tình trạng → 3. Thư giãn cùng KTV → 4. Thưởng trà, nghỉ ngơi.
8. "Khách hàng nói gì" – 3 testimonial cards with star rating, quote, name.
9. "Video & khoảnh khắc" – grid of 4 vertical video (Reels) thumbnails with play icon + photo strip. Button "Xem thư viện".
10. "Kiến thức sức khỏe" – 3 latest blog cards (image, category tag, title, date).
11. Final CTA band (sage green): "Cơ thể bạn xứng đáng được nghỉ ngơi" + "Nhắn Zalo ngay để được tư vấn và giữ chỗ" + big Zalo button + phone number.
12. Contact block: Google Map embed placeholder on one side, address, hours, hotline on the other.
13. Footer.
```

---

## 2. PROMPT TRANG DỊCH VỤ (danh sách + chi tiết)

```
Using the same design system as the homepage (same colors, fonts, header, footer, floating Zalo/phone buttons), design the "Dịch vụ" page and one service detail page. All text in Vietnamese.

DỊCH VỤ – LIST PAGE
- Page header band with breadcrumb "Trang chủ / Dịch vụ", title "Dịch vụ tại An Yên", subtitle "Liệu trình chăm sóc sức khỏe bằng đôi tay tận tâm".
- Category filter chips: Tất cả, Massage, Trị liệu, Dân gian.
- Service cards (large, horizontal on desktop, stacked on mobile): photo, name, short description, benefits list with check icons, duration options as chips (60 phút / 90 phút / 120 phút), and two buttons "Chi tiết" + "Đặt lịch qua Zalo".
  Services: Massage Body thư giãn, Massage Cổ – Vai – Gáy, Massage Chân, Đá nóng trị liệu, Giác hơi, Cạo gió – Thảo dược.
- Note box: "Lưu ý: Không phục vụ dịch vụ không lành mạnh. Vui lòng báo KTV nếu bạn có bệnh lý, đang mang thai hoặc mới phẫu thuật."

SERVICE DETAIL PAGE (example: "Massage Cổ – Vai – Gáy")
- Hero image + title + short intro + "Đặt lịch qua Zalo" button.
- Sections: "Công dụng" (icon list), "Phù hợp với ai" (dân văn phòng, người hay đau mỏi, mất ngủ), "Quy trình liệu trình" (numbered timeline of steps), "Thời lượng" (chips), "Lưu ý / Chống chỉ định", FAQ accordion (3–4 questions).
- "Dịch vụ khác" carousel at bottom and final Zalo CTA band.
```

---

## 3. PROMPT TRANG BẢNG GIÁ

```
Same design system. Design the "Bảng giá" page. All text in Vietnamese.

- Page header: breadcrumb, title "Bảng giá dịch vụ", subtitle "Giá niêm yết rõ ràng – không phát sinh chi phí".
- Main element: a large, centered, zoomable PRICE LIST IMAGE (placeholder poster, portrait ratio 3:4) inside a soft cream frame with shadow. Under it: buttons "Phóng to" and "Tải ảnh bảng giá".
- Support for multiple price images (e.g. "Bảng giá Massage", "Bảng giá Combo", "Ưu đãi tháng") shown as tabs or a thumbnail gallery.
- Small text "Cập nhật lần cuối: 12/2026".
- Promotion highlight card (optional): "Ưu đãi khách mới – giảm 10% lần đầu" with Zalo button.
- Final CTA: "Cần tư vấn liệu trình phù hợp? Nhắn Zalo cho chúng tôi" + Zalo button.
```

---

## 4. PROMPT TRANG VỀ CHÚNG TÔI & ĐỘI NGŨ KTV

```
Same design system. Design the "Đội ngũ KTV" page (also acts as About page). All text in Vietnamese. Tone: respectful, dignified, inspiring – never pity.

- Hero: warm photo of the team, title "Những đôi tay có 'mắt'", subtitle "Đội ngũ kỹ thuật viên khiếm thị được đào tạo bài bản, tận tâm với từng khách hàng."
- "Câu chuyện An Yên": text block + image, telling why the spa was founded (mission: health care for customers + stable jobs for visually impaired people).
- "Giá trị của chúng tôi": 3 cards – Tận tâm, Chuyên nghiệp, Minh bạch.
- Therapist grid: cards with portrait photo, name, "Kinh nghiệm: X năm", specialty tags (e.g. Bấm huyệt, Cổ vai gáy, Đá nóng), a short personal quote, and a small badge "Đã qua đào tạo chuyên môn". Clicking a card opens a modal with longer story and certificate image.
- "Chứng nhận & đào tạo" section: row of certificate image thumbnails.
- CTA band: "Hãy để đôi tay của chúng tôi chăm sóc bạn" + Zalo button.
```

---

## 5. PROMPT TRANG THƯ VIỆN (ảnh & video)

```
Same design system. Design the "Thư viện" page. All text in Vietnamese.

- Header: title "Thư viện hình ảnh & video".
- Tabs: "Hình ảnh" | "Video".
- Images: masonry grid of spa photos (phòng trị liệu, không gian chờ, KTV làm việc, dụng cụ đá nóng, giác hơi). Click opens a lightbox with arrows and caption.
- Videos: grid of vertical 9:16 thumbnails (Facebook Reels) with play icon and view count, clicking opens an embedded video modal.
- "Theo dõi chúng tôi trên Facebook" banner with Facebook button.
```

---

## 6. PROMPT TRANG BLOG (danh sách + bài viết)

```
Same design system. Design the "Blog – Kiến thức sức khỏe" list page and one article page. All text in Vietnamese.

BLOG LIST
- Title "Kiến thức sức khỏe", search bar, category chips (Massage, Trị liệu, Sống khỏe, Tin tức An Yên).
- Featured post large card on top, then 3-column (1 on mobile) grid of post cards: cover image, category tag, title, 2-line excerpt, date, read time. Pagination at bottom.
- Sample titles: "Giác hơi có tác dụng gì? Ai không nên giác hơi", "5 cách giảm đau cổ vai gáy cho dân văn phòng", "Đá nóng trị liệu – bí quyết thư giãn sâu".

ARTICLE PAGE
- Comfortable reading width (~720px), large title, date, category, cover image, body text with H2/H3, quote block, inline image, bullet list.
- Sidebar (desktop) / bottom (mobile): "Đặt lịch trải nghiệm" Zalo card, related services, latest posts.
- Share buttons (Facebook, Zalo, copy link). Related articles at the bottom.
```

---

## 7. PROMPT TRANG LIÊN HỆ

```
Same design system. Design the "Liên hệ" page. All text in Vietnamese. No contact form – contact is via Zalo/phone only.

- Title "Liên hệ & Đặt lịch".
- Three large action cards side by side (stacked on mobile): "Nhắn Zalo" (Zalo blue icon, 0399 260 637, button "Mở Zalo"), "Gọi điện" (phone icon, button "Gọi ngay"), "Facebook Messenger" (button "Nhắn tin").
- Info block: address "111C Hoa Lan, phường Cầu Kiệu, TP.HCM (Phú Nhuận cũ)", opening hours table by day, email, parking note "Có chỗ để xe máy".
- Large Google Maps embed placeholder with button "Chỉ đường".
- Small FAQ: "Có cần đặt trước không?", "Spa có phục vụ nữ không?", "Thanh toán bằng hình thức nào?".
```

---

## PROMPT CMS (trang quản trị cho chủ spa)

### A. PROMPT CHUNG CMS + ĐĂNG NHẬP + DASHBOARD

```
Design an admin CMS web app (desktop 1440px first, also usable on tablet/mobile) for the owner of "Massage Khiếm Thị An Yên" spa to manage their website content. The owner is NOT technical: the UI must be extremely simple, with big buttons, clear Vietnamese labels, helpful hints under fields and confirmation dialogs. All text in Vietnamese.

STYLE: same brand colors as the public site (sage green #6B8F71, forest green #2F4A3A, cream #FAF6EF, accent #B9773E) but in a clean admin style: white content area, light cream sidebar, font "Be Vietnam Pro", rounded cards, clear table/list designs.

LAYOUT: left sidebar with logo "An Yên – Quản trị" and menu items with icons: Tổng quan, Dịch vụ, Bảng giá, Đội ngũ KTV, Thư viện, Bài viết, Đánh giá khách hàng, Banner trang chủ, Thông tin liên hệ, Tài khoản. Top bar: page title, button "Xem website" (opens site in new tab), user avatar menu (Đổi mật khẩu, Đăng xuất).

SCREEN 1 – ĐĂNG NHẬP: centered card on cream background, logo, title "Đăng nhập trang quản trị", fields Email and Mật khẩu (show/hide), "Ghi nhớ đăng nhập", button "Đăng nhập", link "Quên mật khẩu?".

SCREEN 2 – TỔNG QUAN (dashboard): welcome "Xin chào, chủ spa 👋"; stat cards (Số dịch vụ, Số KTV, Số bài viết, Ảnh trong thư viện); "Thao tác nhanh" big buttons (Thêm bài viết, Cập nhật bảng giá, Thêm ảnh, Sửa giờ mở cửa); "Cập nhật gần đây" activity list.
```

### B. PROMPT CMS – QUẢN LÝ DỊCH VỤ

```
Same admin design system. Design "Dịch vụ" management screens. All text in Vietnamese.
- List screen: table/cards with thumbnail, tên dịch vụ, danh mục, thời lượng, trạng thái (Hiển thị / Ẩn toggle), drag handle to reorder, actions Sửa / Xóa. Button "+ Thêm dịch vụ". Search box.
- Add/Edit form: Tên dịch vụ, Đường dẫn (slug auto), Danh mục (select), Ảnh đại diện (drag & drop upload with preview), Mô tả ngắn, Nội dung chi tiết (rich text editor), Công dụng (repeatable list), Thời lượng (multi chips 60/90/120 phút), Nổi bật trên trang chủ (toggle), Hiển thị (toggle). Sticky bottom bar: "Hủy" and "Lưu thay đổi". Delete confirmation modal.
```

### C. PROMPT CMS – BẢNG GIÁ (upload ảnh)

```
Same admin design system. Design the "Bảng giá" screen where the owner uploads price-list IMAGES (not a table). All text in Vietnamese.
- Grid of uploaded price images (portrait cards) with title (e.g. "Bảng giá Massage"), ngày cập nhật, toggle Hiển thị, drag to reorder, actions Thay ảnh / Xóa.
- Large drag-and-drop upload zone: "Kéo thả ảnh bảng giá vào đây hoặc bấm để chọn ảnh (JPG, PNG, tối đa 5MB)", with upload progress bar and preview.
- Field "Tiêu đề bảng giá" and "Ghi chú hiển thị" (e.g. "Giá đã bao gồm khăn và trà").
- Success toast "Đã cập nhật bảng giá".
```

### D. PROMPT CMS – ĐỘI NGŨ KTV & ĐÁNH GIÁ

```
Same admin design system. Design two screens. All text in Vietnamese.
1. "Đội ngũ KTV": card grid of therapists (photo, tên, kinh nghiệm, toggle hiển thị) + "+ Thêm KTV". Edit drawer from the right: Ảnh chân dung, Họ tên, Số năm kinh nghiệm, Chuyên môn (tag input), Câu nói ngắn, Câu chuyện (rich text), Ảnh chứng chỉ (multi upload), Thứ tự hiển thị.
2. "Đánh giá khách hàng": list of testimonials (tên khách, số sao, nội dung, toggle hiển thị) + add/edit modal with star picker.
```

### E. PROMPT CMS – THƯ VIỆN & BÀI VIẾT

```
Same admin design system. Design two screens. All text in Vietnamese.
1. "Thư viện": tabs Hình ảnh / Video. Images: grid with multi-select checkboxes, bulk delete, multi-file drag & drop upload, caption edit on click. Video: list of Facebook Reel links with field "Dán link video Facebook" and auto thumbnail preview.
2. "Bài viết": list table (ảnh bìa, tiêu đề, danh mục, trạng thái Nháp/Đã đăng badge, ngày đăng, actions) with filter by status. Editor screen: big title input, rich text editor with toolbar (heading, bold, list, quote, image, link), right panel "Cài đặt bài viết": ảnh bìa upload, danh mục, mô tả ngắn, SEO (tiêu đề SEO, mô tả SEO with Google preview snippet), ngày đăng, buttons "Lưu nháp" and "Đăng bài".
```

### F. PROMPT CMS – BANNER & THÔNG TIN LIÊN HỆ

```
Same admin design system. Design two screens. All text in Vietnamese.
1. "Banner trang chủ": live preview of the homepage hero at top; fields: Ảnh nền (upload), Tiêu đề lớn, Mô tả, Chữ nút chính, Chữ nút phụ, Dòng tin cậy. Button "Lưu & xem trước".
2. "Thông tin liên hệ": form sections with cards – "Thông tin chung" (Tên spa, Slogan, Logo upload), "Liên hệ" (Số điện thoại, Số Zalo, Email, Link Facebook, Link Messenger), "Địa chỉ" (Địa chỉ, Link Google Maps, mã nhúng bản đồ), "Giờ mở cửa" (7 rows Thứ 2 → Chủ nhật, each with open/close time pickers and toggle "Nghỉ"), "SEO chung" (tiêu đề website, mô tả, ảnh chia sẻ Facebook). Sticky "Lưu thay đổi" button.
```
