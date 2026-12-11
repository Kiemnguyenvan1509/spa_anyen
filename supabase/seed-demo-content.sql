-- NỘI DUNG MẪU để chạy thử & bàn giao (ảnh từ Unsplash, giấy phép miễn phí).
-- Khách hàng thay ảnh thật qua CMS. Không seed KTV/đánh giá: chỉ nhập người & đánh giá thật.
begin;
update massage_anyen.site_settings set hero_image_path = 'https://images.unsplash.com/photo-1790244078248-9f3b38421058?auto=format&fit=crop&w=1600&q=80', mission_image_path = 'https://images.unsplash.com/photo-1757689314932-bec6e9c39e51?auto=format&fit=crop&w=1200&q=80' where id = 1;
update massage_anyen.services set thumbnail_path = 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80' where slug = 'massage-body-thu-gian' and thumbnail_path is null;
update massage_anyen.services set thumbnail_path = 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=1200&q=80' where slug = 'massage-co-vai-gay' and thumbnail_path is null;
update massage_anyen.services set thumbnail_path = 'https://images.unsplash.com/photo-1675159364615-38e1f6b62282?auto=format&fit=crop&w=1200&q=80' where slug = 'massage-chan' and thumbnail_path is null;
update massage_anyen.services set thumbnail_path = 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=80' where slug = 'da-nong-tri-lieu' and thumbnail_path is null;
update massage_anyen.services set thumbnail_path = 'https://images.unsplash.com/photo-1598555748505-ccca0d9b9f7b?auto=format&fit=crop&w=1200&q=80' where slug = 'giac-hoi' and thumbnail_path is null;
update massage_anyen.services set thumbnail_path = 'https://images.unsplash.com/photo-1775133262667-316bd4d9e5b5?auto=format&fit=crop&w=1200&q=80' where slug = 'cao-gio-thao-duoc' and thumbnail_path is null;
insert into massage_anyen.gallery_images (image_path, caption, sort_order) select v.p, v.c, v.o from (values
  ('https://images.unsplash.com/photo-1620733723572-11c53f73a416?auto=format&fit=crop&w=1200&q=80', 'Góc thư giãn với nến thơm và khăn sạch', 1),
  ('https://images.unsplash.com/photo-1696841212541-449ca29397cc?auto=format&fit=crop&w=1200&q=80', 'Đá nóng trị liệu', 2),
  ('https://images.unsplash.com/photo-1611073615830-9f76902c10fe?auto=format&fit=crop&w=1200&q=80', 'Massage tay nhẹ nhàng', 3),
  ('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80', 'Tinh dầu và khăn được chuẩn bị chu đáo', 4),
  ('https://images.unsplash.com/photo-1567922045116-2a00fae2ed03?auto=format&fit=crop&w=1200&q=80', 'Thảo dược tự nhiên', 5),
  ('https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80', 'Massage body thư giãn', 6),
  ('https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80', 'Tinh dầu massage', 7),
  ('https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=1200&q=80', 'Trà thảo mộc ấm sau buổi trị liệu', 8)
) as v(p, c, o) where not exists (select 1 from massage_anyen.gallery_images);
insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at) select id, '5 động tác giãn cơ cổ vai gáy ngay tại bàn làm việc', '5-dong-tac-gian-co-co-vai-gay', 'Ngồi máy tính nhiều giờ khiến cổ vai gáy căng cứng. Dành 5 phút với các động tác đơn giản dưới đây để cơ thể nhẹ nhõm hơn.', 'https://images.unsplash.com/photo-1741522509438-a120c0bb5e88?auto=format&fit=crop&w=1200&q=80', '<p>Ngồi trước máy tính 6–8 tiếng mỗi ngày khiến nhóm cơ cổ, vai và gáy luôn trong trạng thái gồng. Lâu dần, bạn dễ bị mỏi, nặng đầu hoặc khó xoay cổ. Chỉ cần vài phút giãn cơ giữa giờ làm, cơ thể sẽ dễ chịu hơn rất nhiều.</p>
<h2>1. Nghiêng đầu sang hai bên</h2>
<p>Ngồi thẳng lưng, thả lỏng vai. Từ từ nghiêng tai phải về phía vai phải, giữ 15–20 giây, rồi đổi bên. Không nhún vai lên khi nghiêng.</p>
<h2>2. Cúi cằm về phía ngực</h2>
<p>Nhẹ nhàng cúi cằm xuống, cảm nhận phần gáy được kéo giãn. Giữ 15 giây, lặp lại 3 lần.</p>
<h2>3. Xoay vai ra sau</h2>
<p>Đưa hai vai lên cao, kéo ra sau rồi hạ xuống thành một vòng tròn. Thực hiện 10 vòng, sau đó đổi chiều.</p>
<h2>4. Ép bả vai</h2>
<p>Khép hai bả vai lại gần nhau như đang kẹp một cây bút ở giữa lưng. Giữ 5 giây rồi thả lỏng, lặp lại 10 lần.</p>
<h2>5. Duỗi ngực ở khung cửa</h2>
<p>Đặt hai cẳng tay lên khung cửa, bước một chân lên trước để ngực mở rộng. Giữ 20 giây giúp cân bằng tư thế gù lưng khi ngồi lâu.</p>
<blockquote>Mẹo nhỏ: cứ mỗi 45–60 phút, hãy đứng dậy đi lại và uống một ngụm nước.</blockquote>
<p>Nếu cơn đau mỏi kéo dài, một buổi <a href="/dich-vu/massage-co-vai-gay">massage cổ – vai – gáy</a> sẽ giúp giải tỏa những điểm bó cơ sâu mà tự giãn cơ khó chạm tới. Với các trường hợp đau nhiều, tê lan xuống tay hoặc có bệnh lý cột sống, bạn nên thăm khám bác sĩ.</p>', 'published', '2026-12-10T08:00:00+07:00' from massage_anyen.post_categories where slug = 'song-khoe' on conflict (slug) do nothing;
insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at) select id, 'Vì sao nên uống trà ấm sau khi massage, giác hơi?', 'vi-sao-nen-uong-tra-am-sau-massage', 'Một tách trà thảo mộc ấm sau buổi trị liệu giúp cơ thể giữ ấm, bù nước và kéo dài cảm giác thư giãn.', 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=1200&q=80', '<p>Tại An Yên, sau mỗi buổi trị liệu, khách được mời một tách trà thảo mộc ấm. Đây không chỉ là thói quen tiếp khách mà còn giúp bạn tận hưởng trọn vẹn cảm giác thư thái.</p>
<h2>Giữ ấm cơ thể</h2>
<p>Sau khi massage, đá nóng hay giác hơi, lỗ chân lông giãn nở và cơ thể dễ bị lạnh nếu ra gió ngay. Một tách trà ấm giúp làm ấm từ bên trong.</p>
<h2>Bù lại lượng nước</h2>
<p>Trong buổi trị liệu, cơ thể có thể ra mồ hôi nhẹ. Uống nước ấm giúp bù nước và tạo cảm giác dễ chịu.</p>
<h2>Kéo dài sự thư giãn</h2>
<p>Ngồi nghỉ vài phút với tách trà giúp nhịp thở chậm lại, để bạn không phải vội vàng quay lại guồng công việc ngay.</p>
<h3>Một vài lưu ý sau trị liệu</h3>
<ul><li>Không tắm nước lạnh ngay sau khi giác hơi, cạo gió.</li><li>Tránh ngồi trực tiếp trước quạt hoặc máy lạnh.</li><li>Hạn chế rượu bia trong ngày.</li></ul>', 'published', '2026-12-05T08:00:00+07:00' from massage_anyen.post_categories where slug = 'tri-lieu' on conflict (slug) do nothing;
insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at) select id, 'Đá nóng trị liệu – bí quyết thư giãn sâu', 'da-nong-tri-lieu-thu-gian-sau', 'Hơi ấm từ đá bazan tự nhiên giúp cơ bắp mềm ra, để kỹ thuật viên dễ dàng giải tỏa những vùng căng cứng.', 'https://images.unsplash.com/photo-1696841212541-449ca29397cc?auto=format&fit=crop&w=1200&q=80', '<p>Đá nóng trị liệu sử dụng những viên đá bazan nhẵn, được làm ấm ở nhiệt độ vừa phải rồi đặt hoặc lăn trên các vùng cơ. Hơi ấm lan tỏa giúp cơ thể thả lỏng nhanh hơn so với massage thông thường.</p>
<h2>Vì sao hơi ấm giúp thư giãn?</h2>
<p>Khi được làm ấm, cơ bắp mềm hơn, nhờ vậy kỹ thuật viên có thể tác động vào các điểm căng cứng với lực tay nhẹ nhàng mà vẫn hiệu quả.</p>
<h2>Phù hợp với ai?</h2>
<ul><li>Người hay bị căng cứng lưng, vai do làm việc lâu.</li><li>Người thường xuyên lạnh tay chân.</li><li>Người muốn thư giãn sâu, dễ ngủ hơn.</li></ul>
<h2>Khi nào nên hỏi ý kiến bác sĩ?</h2>
<p>Nếu bạn đang mang thai, có bệnh tim mạch, tiểu đường, giãn tĩnh mạch hoặc da nhạy cảm, hãy trao đổi với bác sĩ và báo trước cho kỹ thuật viên.</p>
<p>Tìm hiểu thêm về liệu trình <a href="/dich-vu/da-nong-tri-lieu">Đá nóng trị liệu tại An Yên</a>.</p>', 'published', '2026-11-28T08:00:00+07:00' from massage_anyen.post_categories where slug = 'massage' on conflict (slug) do nothing;
commit;
