-- NỘI DUNG MẪU (đợt 2): bài giới thiệu dịch vụ, hồ sơ KTV mẫu, thêm ảnh thư viện, thêm bài blog.
-- Ảnh từ Unsplash (giấy phép miễn phí). Khách hàng thay/sửa/xoá trong trang quản trị.
-- KTV mẫu có chữ "(mẫu)" trong tên để không bị nhầm là người thật nếu quên thay.
-- Chạy lại nhiều lần không bị trùng.
begin;

-- ===== Dịch vụ: bài giới thiệu chi tiết (chỉ điền khi đang trống) =====
update massage_anyen.services set content_html = '<p>Massage Body thư giãn là liệu trình toàn thân giúp bạn trút bỏ mệt mỏi sau những ngày làm việc căng thẳng. Kỹ thuật viên kết hợp xoa bóp, miết dọc cơ và bấm huyệt, cảm nhận từng vùng cơ đang co cứng để điều chỉnh lực tay cho phù hợp.</p>
<img src="https://images.unsplash.com/photo-1639162906614-0603b0ae95fd?auto=format&fit=crop&w=1200&q=80" alt="Massage lưng thư giãn">
<h2>Trải nghiệm tại An Yên</h2>
<p>Bạn được thay đồ trong không gian riêng tư, nằm trên giường đã trải khăn sạch. Trong suốt buổi, bạn có thể báo kỹ thuật viên tăng hoặc giảm lực bất cứ lúc nào. Kết thúc liệu trình, bạn được mời một tách trà ấm để nghỉ ngơi trước khi ra về.</p>
<h2>Nên chọn 60 hay 90 phút?</h2>
<p>Gói 60 phút phù hợp khi bạn muốn thư giãn nhanh trong giờ nghỉ. Gói 90 phút cho thời gian chăm sóc kỹ hơn ở vùng lưng, vai và chân – lựa chọn lý tưởng cho cuối tuần.</p>'
where slug = 'massage-body-thu-gian' and content_html is null;

update massage_anyen.services set content_html = '<p>Ngồi máy tính nhiều giờ, cúi điện thoại thường xuyên hay căng thẳng kéo dài khiến vùng cổ, vai, gáy luôn trong trạng thái gồng cứng. Liệu trình Massage Cổ – Vai – Gáy tập trung vào đúng những điểm bó cơ này.</p>
<img src="https://images.unsplash.com/photo-1741522509407-41cfe73b0b75?auto=format&fit=crop&w=1200&q=80" alt="Massage vùng vai gáy">
<h2>Kỹ thuật viên làm gì trong buổi trị liệu?</h2>
<p>Kỹ thuật viên dò tìm các điểm căng dọc hai bên cột sống cổ và bả vai, dùng ngón cái ấn giữ, day nhẹ rồi miết dọc thớ cơ để giải phóng. Lực tay tăng dần theo phản hồi của bạn, không gây đau quá mức.</p>
<h2>Sau buổi massage</h2>
<p>Bạn sẽ cảm thấy cổ xoay nhẹ nhàng hơn, đầu bớt nặng. Hãy uống đủ nước và duy trì vài động tác giãn cơ đơn giản tại bàn làm việc để giữ hiệu quả lâu hơn.</p>'
where slug = 'massage-co-vai-gay' and content_html is null;

update massage_anyen.services set content_html = '<p>Đôi chân là bộ phận phải làm việc nhiều nhất trong ngày. Massage Chân tại An Yên bắt đầu bằng ngâm chân nước thảo mộc ấm, sau đó kỹ thuật viên ấn huyệt lòng bàn chân, xoa bóp cổ chân và bắp chân.</p>
<img src="https://images.unsplash.com/photo-1728497872645-d364fdb780e4?auto=format&fit=crop&w=1200&q=80" alt="Massage chân">
<h2>Vì sao nên thử?</h2>
<ul><li>Đôi chân nhẹ nhõm sau khi đứng hoặc đi lại nhiều.</li><li>Cảm giác ấm áp, dễ chịu giúp ngủ ngon hơn.</li><li>Có thể kết hợp với massage cổ vai gáy trong cùng một buổi.</li></ul>
<p>Nếu bạn bị giãn tĩnh mạch, có vết thương hở hoặc đang mang thai, vui lòng báo trước để kỹ thuật viên điều chỉnh phù hợp.</p>'
where slug = 'massage-chan' and content_html is null;

update massage_anyen.services set content_html = '<p>Đá nóng trị liệu sử dụng những viên đá bazan tự nhiên được làm ấm ở nhiệt độ vừa phải. Đá được đặt dọc lưng hoặc dùng để miết trên cơ, giúp hơi ấm thấm sâu và cơ bắp mềm ra nhanh hơn.</p>
<img src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=80" alt="Đá nóng trị liệu">
<h2>Cảm giác như thế nào?</h2>
<p>Đá chỉ ấm, không nóng rát. Kỹ thuật viên luôn kiểm tra nhiệt độ trước khi đặt lên da và hỏi cảm nhận của bạn trong suốt buổi.</p>
<h2>Phù hợp với ai?</h2>
<p>Người hay lạnh tay chân, căng cứng lưng do làm việc lâu, hoặc muốn một buổi thư giãn thật sâu vào những ngày trời mưa.</p>'
where slug = 'da-nong-tri-lieu' and content_html is null;

update massage_anyen.services set content_html = '<p>Giác hơi là phương pháp dân gian dùng lực hút của cốc giác lên vùng lưng và vai, giúp cảm giác nặng nề, nhức mỏi được giải tỏa. Tại An Yên, giác hơi thường được kết hợp sau phần xoa bóp để cơ đã được làm ấm.</p>
<img src="https://images.unsplash.com/photo-1745327883389-17150e99dcf7?auto=format&fit=crop&w=1200&q=80" alt="Giác hơi lưng">
<h2>An toàn và vệ sinh</h2>
<p>Cốc giác được vệ sinh, tiệt trùng sau mỗi lượt khách. Thời gian giữ cốc được kỹ thuật viên kiểm soát, không để quá lâu.</p>
<h2>Vết giác có sao không?</h2>
<p>Sau khi giác, da có thể xuất hiện các vòng tròn ửng đỏ hoặc thâm, thường tự mờ sau vài ngày. Bạn không nên tắm nước lạnh hoặc ngồi trước quạt ngay sau khi giác.</p>'
where slug = 'giac-hoi' and content_html is null;

update massage_anyen.services set content_html = '<p>Cạo gió là phương pháp quen thuộc của người Việt khi bị cảm lạnh, người mỏi mệt do thay đổi thời tiết. An Yên sử dụng tinh dầu sả gừng ấm và kỹ thuật cạo nhẹ tay, không cạo mạnh gây trầy da.</p>
<img src="https://images.unsplash.com/photo-1775133262667-316bd4d9e5b5?auto=format&fit=crop&w=1200&q=80" alt="Trị liệu thảo dược">
<h2>Quy trình</h2>
<p>Kỹ thuật viên thoa tinh dầu ấm lên lưng và vai, cạo theo chiều cơ từ trên xuống, sau đó xoa bóp nhẹ để làm ấm. Toàn bộ dụng cụ được vệ sinh sau mỗi lần sử dụng.</p>
<h2>Lưu ý</h2>
<p>Không nên cạo gió khi đang sốt cao, da có vết thương hoặc bệnh ngoài da. Nếu triệu chứng cảm kéo dài, bạn nên đi khám bác sĩ.</p>'
where slug = 'cao-gio-thao-duoc' and content_html is null;

-- ===== Đội ngũ KTV (hồ sơ mẫu) =====
insert into massage_anyen.therapists (full_name, avatar_path, years_experience, specialties, quote, story_html, sort_order)
select v.n, v.a, v.y, v.s, v.q, v.h, v.o from (values
  ('Anh Tuấn (mẫu)', 'https://images.unsplash.com/photo-1741522509407-41cfe73b0b75?auto=format&fit=crop&w=800&q=80', 8,
   array['Cổ vai gáy','Đá nóng']::text[], 'Mỗi điểm căng cơ đều có câu chuyện của nó.',
   '<p><em>Đây là hồ sơ mẫu – vui lòng thay bằng thông tin thật trong trang quản trị.</em></p><p>Anh Tuấn mất thị lực từ năm 12 tuổi. Sau khóa đào tạo xoa bóp bấm huyệt, anh gắn bó với nghề hơn 8 năm và đặc biệt giỏi xử lý những vùng bó cơ sâu ở cổ vai gáy.</p>', 1),
  ('Chị Hoa (mẫu)', 'https://images.unsplash.com/photo-1745327883508-b6cd32e5dde5?auto=format&fit=crop&w=800&q=80', 6,
   array['Massage body','Massage chân']::text[], 'Tôi lắng nghe cơ thể khách bằng đôi tay.',
   '<p><em>Đây là hồ sơ mẫu – vui lòng thay bằng thông tin thật trong trang quản trị.</em></p><p>Chị Hoa nổi tiếng với lực tay nhẹ nhàng mà chắc chắn. Nhiều khách quen chọn chị cho những buổi massage body 90 phút cuối tuần.</p>', 2),
  ('Anh Phúc (mẫu)', 'https://images.unsplash.com/photo-1728497872660-cc6b16238c3a?auto=format&fit=crop&w=800&q=80', 5,
   array['Giác hơi','Cạo gió']::text[], 'Làm nghề bằng cả sự tận tâm.',
   '<p><em>Đây là hồ sơ mẫu – vui lòng thay bằng thông tin thật trong trang quản trị.</em></p><p>Anh Phúc thành thạo các phương pháp dân gian như giác hơi, cạo gió, luôn chú trọng vệ sinh dụng cụ và hỏi kỹ cảm nhận của khách.</p>', 3),
  ('Chị Lan (mẫu)', 'https://images.unsplash.com/photo-1712638932314-e2b185ca0930?auto=format&fit=crop&w=800&q=80', 4,
   array['Massage chân','Bấm huyệt']::text[], 'Khách ra về nhẹ nhõm là niềm vui của tôi.',
   '<p><em>Đây là hồ sơ mẫu – vui lòng thay bằng thông tin thật trong trang quản trị.</em></p><p>Chị Lan đến với An Yên sau khóa học tại hội người mù. Chị đặc biệt yêu thích liệu trình ngâm chân thảo mộc và ấn huyệt bàn chân.</p>', 4)
) as v(n, a, y, s, q, h, o)
where not exists (select 1 from massage_anyen.therapists t where t.full_name = v.n);

-- ===== Thư viện: thêm ảnh =====
insert into massage_anyen.gallery_images (image_path, caption, sort_order)
select v.p, v.c, v.o from (values
  ('https://images.unsplash.com/photo-1773924093206-9a433a14bb44?auto=format&fit=crop&w=1200&q=80', 'Phòng nghỉ thư giãn sau trị liệu', 9),
  ('https://images.unsplash.com/photo-1706795033849-7ca391f007c5?auto=format&fit=crop&w=1200&q=80', 'Nến thơm và khăn ấm chuẩn bị sẵn', 10),
  ('https://images.unsplash.com/photo-1760722974657-f64bce2f9cc5?auto=format&fit=crop&w=1200&q=80', 'Khăn sạch thay mới cho từng khách', 11),
  ('https://images.unsplash.com/photo-1740689593879-b44e3eeaef31?auto=format&fit=crop&w=1200&q=80', 'Massage lưng cho khách nam', 12),
  ('https://images.unsplash.com/photo-1728497872645-d364fdb780e4?auto=format&fit=crop&w=1200&q=80', 'Ấn huyệt bàn chân', 13),
  ('https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=80', 'Đá nóng và hoa tươi', 14),
  ('https://images.unsplash.com/photo-1778423618436-75f7620ebd10?auto=format&fit=crop&w=1200&q=80', 'Thảo mộc khô dùng ngâm chân', 15),
  ('https://images.unsplash.com/photo-1773394473042-0544a86abe61?auto=format&fit=crop&w=1200&q=80', 'Bộ trà mời khách', 16)
) as v(p, c, o)
where not exists (select 1 from massage_anyen.gallery_images g where g.image_path = v.p);

-- ===== Blog: thêm bài =====
insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at)
select id, 'Giác hơi có đau không? Những điều cần biết trước khi giác', 'giac-hoi-co-dau-khong',
'Lần đầu giác hơi, nhiều người lo lắng về cảm giác đau và những vết tròn trên lưng. Bài viết giải đáp các thắc mắc thường gặp.',
'https://images.unsplash.com/photo-1745327883389-17150e99dcf7?auto=format&fit=crop&w=1200&q=80',
'<p>Giác hơi là phương pháp dân gian đã có từ lâu đời. Tuy vậy, với người lần đầu thử, cảm giác cốc hút trên lưng và những vết tròn để lại có thể khiến bạn e ngại.</p>
<h2>Giác hơi có đau không?</h2>
<p>Phần lớn khách chỉ cảm thấy căng kéo nhẹ ở da. Kỹ thuật viên điều chỉnh lực hút phù hợp và có thể giảm ngay khi bạn thấy khó chịu.</p>
<h2>Vết giác bao lâu thì hết?</h2>
<p>Vết ửng đỏ hoặc thâm thường mờ dần sau 3–7 ngày tùy cơ địa. Đây là hiện tượng bình thường sau khi giác.</p>
<h2>Ai không nên giác hơi?</h2>
<ul><li>Phụ nữ mang thai.</li><li>Người có bệnh về máu, đang dùng thuốc chống đông.</li><li>Người có vết thương, bệnh ngoài da ở vùng giác.</li></ul>
<p>Tìm hiểu thêm về dịch vụ <a href="/dich-vu/giac-hoi">Giác hơi tại An Yên</a>.</p>',
'published', '2026-11-22T08:00:00+07:00' from massage_anyen.post_categories where slug = 'tri-lieu' on conflict (slug) do nothing;

insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at)
select id, 'Ngâm chân thảo mộc tại nhà: cách làm đơn giản giúp ngủ ngon', 'ngam-chan-thao-moc-tai-nha',
'Chỉ với gừng, sả và một chậu nước ấm, bạn đã có thể tự chăm sóc đôi chân mỗi tối trước khi ngủ.',
'https://images.unsplash.com/photo-1577117633143-a2437fb9bdda?auto=format&fit=crop&w=1200&q=80',
'<p>Ngâm chân nước ấm là thói quen đơn giản giúp cơ thể thư giãn, đặc biệt sau một ngày đứng hoặc đi lại nhiều.</p>
<h2>Chuẩn bị</h2>
<ul><li>Một chậu nước ấm khoảng 40°C, ngập qua mắt cá chân.</li><li>Vài lát gừng tươi đập dập, 2–3 cây sả.</li><li>Một nhúm muối hạt.</li></ul>
<h2>Cách làm</h2>
<p>Đun sôi gừng, sả với nước khoảng 10 phút, pha thêm nước nguội đến khi ấm vừa. Ngâm chân 15–20 phút, vừa ngâm vừa dùng ngón cái day nhẹ lòng bàn chân.</p>
<blockquote>Không ngâm chân ngay sau khi ăn no, và không dùng nước quá nóng.</blockquote>
<p>Người bị tiểu đường, giãn tĩnh mạch nặng hoặc có vết thương ở chân nên hỏi ý kiến bác sĩ trước. Nếu muốn được chăm sóc kỹ hơn, hãy thử <a href="/dich-vu/massage-chan">Massage chân tại An Yên</a>.</p>',
'published', '2026-11-15T08:00:00+07:00' from massage_anyen.post_categories where slug = 'song-khoe' on conflict (slug) do nothing;

insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at)
select id, 'Vì sao nhiều người tin chọn massage khiếm thị?', 'vi-sao-chon-massage-khiem-thi',
'Xúc giác nhạy bén, sự tập trung và tận tâm là những điều khiến massage khiếm thị được nhiều khách hàng yêu thích.',
'https://images.unsplash.com/photo-1611073615452-4889cb93422e?auto=format&fit=crop&w=1200&q=80',
'<p>Massage khiếm thị không chỉ là một dịch vụ thư giãn mà còn là cách để người khiếm thị có công việc ổn định, tự tin hòa nhập cộng đồng.</p>
<h2>Xúc giác nhạy bén</h2>
<p>Khi không nhìn thấy, người khiếm thị rèn luyện xúc giác rất tinh tế. Đôi tay có thể cảm nhận rõ những điểm cơ co cứng, nhiệt độ và phản ứng của cơ thể khách.</p>
<h2>Tập trung trọn vẹn</h2>
<p>Không bị phân tán bởi hình ảnh xung quanh, kỹ thuật viên dồn toàn bộ sự chú ý vào buổi trị liệu và những phản hồi của bạn.</p>
<h2>Một lựa chọn có ý nghĩa</h2>
<p>Mỗi lần bạn sử dụng dịch vụ là một lần góp phần tạo thu nhập bền vững cho người khiếm thị. Đó cũng là sứ mệnh mà An Yên theo đuổi từ ngày đầu.</p>',
'published', '2026-11-08T08:00:00+07:00' from massage_anyen.post_categories where slug = 'massage' on conflict (slug) do nothing;

insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at)
select id, 'Tinh dầu trong massage: chọn mùi hương nào cho bạn?', 'chon-tinh-dau-massage',
'Sả chanh, gừng, oải hương hay bạc hà – mỗi loại tinh dầu mang lại một cảm giác khác nhau trong buổi massage.',
'https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=1200&q=80',
'<p>Tinh dầu giúp tay kỹ thuật viên lướt êm trên da, đồng thời mùi hương góp phần tạo cảm giác thư thái.</p>
<h2>Một số mùi hương phổ biến</h2>
<ul><li><strong>Sả chanh:</strong> tươi mát, dễ chịu, thích hợp ngày nóng.</li><li><strong>Gừng:</strong> ấm áp, phù hợp khi trời lạnh hoặc người mỏi mệt.</li><li><strong>Oải hương:</strong> dịu nhẹ, giúp thư giãn trước khi ngủ.</li><li><strong>Bạc hà:</strong> mát lạnh, tạo cảm giác sảng khoái.</li></ul>
<h2>Lưu ý khi dùng tinh dầu</h2>
<p>Nếu bạn có làn da nhạy cảm hoặc từng dị ứng với mùi hương nào, hãy báo trước để kỹ thuật viên chọn loại phù hợp hoặc dùng dầu không mùi.</p>',
'published', '2026-11-01T08:00:00+07:00' from massage_anyen.post_categories where slug = 'massage' on conflict (slug) do nothing;

insert into massage_anyen.posts (category_id, title, slug, excerpt, cover_path, content_html, status, published_at)
select id, 'An Yên ra mắt website mới – xem dịch vụ và đặt lịch dễ dàng hơn', 'an-yen-ra-mat-website',
'Từ nay, bạn có thể xem chi tiết từng dịch vụ, bảng giá và nhắn Zalo đặt lịch ngay trên website của An Yên.',
'https://images.unsplash.com/photo-1706795033849-7ca391f007c5?auto=format&fit=crop&w=1200&q=80',
'<p>Massage Khiếm Thị An Yên chính thức ra mắt website để khách hàng dễ dàng tìm hiểu dịch vụ trước khi đến.</p>
<h2>Trên website có gì?</h2>
<ul><li>Thông tin chi tiết các liệu trình: massage body, cổ vai gáy, chân, đá nóng, giác hơi, cạo gió.</li><li>Bảng giá cập nhật.</li><li>Giới thiệu đội ngũ kỹ thuật viên.</li><li>Hình ảnh không gian và các bài viết chăm sóc sức khỏe.</li></ul>
<h2>Đặt lịch thế nào?</h2>
<p>Bạn chỉ cần bấm nút <strong>Đặt lịch qua Zalo</strong> hoặc gọi hotline 0399 260 637. An Yên ở địa chỉ 111C Hoa Lan, phường Cầu Kiệu (Phú Nhuận cũ), TP.HCM.</p>',
'published', now() from massage_anyen.post_categories where slug = 'tin-tuc' on conflict (slug) do nothing;

commit;
