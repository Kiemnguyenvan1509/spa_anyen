-- Dữ liệu ban đầu cho Massage Khiếm Thị An Yên (chạy SAU các file migration).
-- Thông tin liên hệ & dịch vụ lấy từ fanpage. Giờ mở cửa 9:00–22:00 là TẠM, cần xác nhận với spa.
-- Không seed KTV / đánh giá / bài viết: nhập nội dung thật qua CMS.

begin;

update massage_anyen.site_settings set
  spa_name = 'Massage Khiếm Thị An Yên',
  slogan = 'Nơi chạm đến sự thư giãn bằng đôi tay tận tâm',
  phone = '0399260637', zalo_phone = '0399260637',
  email = 'massagekhiemthii@gmail.com',
  facebook_url = 'https://www.facebook.com/massagekhiemthianyen',
  messenger_url = 'https://m.me/massagekhiemthianyen',
  address = '111C Hoa Lan, phường Cầu Kiệu, TP.HCM (Phú Nhuận cũ)',
  google_maps_url = 'https://maps.google.com/?q=111C+Hoa+Lan+Phu+Nhuan+Ho+Chi+Minh',
  opening_hours = '[{"day": 1, "open": "09:00", "close": "22:00", "closed": false}, {"day": 2, "open": "09:00", "close": "22:00", "closed": false}, {"day": 3, "open": "09:00", "close": "22:00", "closed": false}, {"day": 4, "open": "09:00", "close": "22:00", "closed": false}, {"day": 5, "open": "09:00", "close": "22:00", "closed": false}, {"day": 6, "open": "09:00", "close": "22:00", "closed": false}, {"day": 7, "open": "09:00", "close": "22:00", "closed": false}]'::jsonb,
  hero_title = 'Đôi tay nhạy bén – Xua tan đau mỏi sau ngày dài',
  hero_subtitle = 'Kỹ thuật viên khiếm thị được đào tạo bài bản, cảm nhận chính xác điểm căng cơ và điều chỉnh lực tay theo phản hồi của bạn.',
  hero_primary_cta = 'Đặt lịch qua Zalo', hero_secondary_cta = 'Xem bảng giá',
  hero_trust_line = 'Khách hàng tin chọn · 1.300+ người theo dõi · Giá rõ ràng',
  mission_text = 'An Yên ra đời với sứ mệnh mang lại sự thư giãn, thoải mái cho khách hàng và tạo công việc ổn định, tự tin cho người khiếm thị.',
  stats = '[]'::jsonb,
  seo_title = 'Massage Khiếm Thị An Yên – Phú Nhuận, TP.HCM',
  seo_description = 'Massage khiếm thị An Yên tại 111C Hoa Lan, Phú Nhuận. Massage body, cổ vai gáy, chân, đá nóng, giác hơi, cạo gió. Đặt lịch qua Zalo 0399 260 637.'
where id = 1;

insert into massage_anyen.service_categories (name, slug, sort_order) values
  ('Massage', 'massage', 1), ('Trị liệu', 'tri-lieu', 2), ('Dân gian', 'dan-gian', 3)
on conflict (slug) do nothing;

insert into massage_anyen.post_categories (name, slug, sort_order) values
  ('Massage', 'massage', 1), ('Trị liệu', 'tri-lieu', 2), ('Sống khỏe', 'song-khoe', 3), ('Tin tức An Yên', 'tin-tuc', 4)
on conflict (slug) do nothing;

insert into massage_anyen.services (category_id, name, slug, short_description, benefits, suitable_for, process, durations, contraindications, faqs, is_featured, sort_order)
select id, 'Massage Body thư giãn', 'massage-body-thu-gian', 'Liệu trình xoa bóp và bấm huyệt toàn thân nhẹ nhàng, giúp giải tỏa mệt mỏi tích tụ và đưa cơ thể về trạng thái cân bằng.', array['Thả lỏng toàn bộ nhóm cơ lưng, vai, chân','Cải thiện tuần hoàn máu và giấc ngủ sâu']::text[], array['Người làm việc căng thẳng, cần thư giãn toàn thân','Người khó ngủ, ngủ không sâu giấc']::text[], '[{"title": "Thăm hỏi vùng đau mỏi & mức lực", "description": "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn."}, {"title": "Làm ấm cơ", "description": "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu."}, {"title": "Trị liệu chuyên sâu", "description": "Day ấn chính xác các huyệt đạo và vùng cơ căng cứng theo liệu trình."}, {"title": "Thả lỏng & thưởng trà ấm", "description": "Kéo giãn nhẹ nhàng, kết thúc bằng tách trà thảo mộc ấm."}]'::jsonb, array[60,90,120], 'Vui lòng báo trước cho KTV nếu bạn đang bị chấn thương, thoát vị đĩa đệm nặng, sốt cao, đang mang thai hoặc mới phẫu thuật.', '[{"question": "Lực tay có bị đau quá không?", "answer": "KTV luôn hỏi thăm phản hồi của bạn trong suốt buổi làm để tăng hoặc giảm lực tay ngay lập tức cho thật dễ chịu."}, {"question": "Có cần đặt lịch trước khi đến không?", "answer": "Bạn nên nhắn Zalo 0399 260 637 trước khoảng 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ lâu."}]'::jsonb, true, 1
from massage_anyen.service_categories where slug = 'massage'
on conflict (slug) do nothing;

insert into massage_anyen.services (category_id, name, slug, short_description, benefits, suitable_for, process, durations, contraindications, faqs, is_featured, sort_order)
select id, 'Massage Cổ – Vai – Gáy', 'massage-co-vai-gay', 'Tập trung giải phóng các điểm bó cơ vùng cổ, bả vai và gáy do ngồi làm việc máy tính hoặc căng thẳng kéo dài.', array['Giải phóng bó cơ sâu dọc hai bên cổ và bả vai','Tăng tuần hoàn máu, giảm cảm giác nặng đầu','Thư giãn hệ thần kinh, ngủ ngon và sâu hơn','Xoay cổ, nhấc vai linh hoạt nhẹ nhàng hơn']::text[], array['Dân văn phòng ngồi máy tính 6–8 tiếng/ngày','Người thường xuyên căng cứng bả vai, tê mỏi cánh tay','Người căng thẳng, khó vào giấc']::text[], '[{"title": "Thăm hỏi vùng đau mỏi & mức lực", "description": "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn."}, {"title": "Làm ấm cơ", "description": "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu."}, {"title": "Trị liệu chuyên sâu", "description": "Day ấn chính xác các huyệt đạo và vùng cơ căng cứng theo liệu trình."}, {"title": "Thả lỏng & thưởng trà ấm", "description": "Kéo giãn nhẹ nhàng, kết thúc bằng tách trà thảo mộc ấm."}]'::jsonb, array[45,60,90], 'Vui lòng báo trước cho KTV nếu bạn đang bị chấn thương, thoát vị đĩa đệm nặng, sốt cao, đang mang thai hoặc mới phẫu thuật.', '[{"question": "Lực tay có bị đau quá không?", "answer": "KTV luôn hỏi thăm phản hồi của bạn trong suốt buổi làm để tăng hoặc giảm lực tay ngay lập tức cho thật dễ chịu."}, {"question": "Có cần đặt lịch trước khi đến không?", "answer": "Bạn nên nhắn Zalo 0399 260 637 trước khoảng 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ lâu."}]'::jsonb, true, 2
from massage_anyen.service_categories where slug = 'massage'
on conflict (slug) do nothing;

insert into massage_anyen.services (category_id, name, slug, short_description, benefits, suitable_for, process, durations, contraindications, faqs, is_featured, sort_order)
select id, 'Massage Chân', 'massage-chan', 'Ngâm chân thảo mộc ấm kết hợp ấn huyệt lòng bàn chân và bắp chân, giúp đôi chân nhẹ nhàng sau khi đi lại nhiều.', array['Lưu thông khí huyết, giảm tê bì chân','Thư giãn sâu, hỗ trợ ngủ ngon']::text[], array['Người đứng hoặc đi lại nhiều','Người hay mỏi, tê bì chân']::text[], '[{"title": "Thăm hỏi vùng đau mỏi & mức lực", "description": "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn."}, {"title": "Làm ấm cơ", "description": "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu."}, {"title": "Trị liệu chuyên sâu", "description": "Day ấn chính xác các huyệt đạo và vùng cơ căng cứng theo liệu trình."}, {"title": "Thả lỏng & thưởng trà ấm", "description": "Kéo giãn nhẹ nhàng, kết thúc bằng tách trà thảo mộc ấm."}]'::jsonb, array[45,60], 'Vui lòng báo trước cho KTV nếu bạn đang bị chấn thương, thoát vị đĩa đệm nặng, sốt cao, đang mang thai hoặc mới phẫu thuật.', '[{"question": "Lực tay có bị đau quá không?", "answer": "KTV luôn hỏi thăm phản hồi của bạn trong suốt buổi làm để tăng hoặc giảm lực tay ngay lập tức cho thật dễ chịu."}, {"question": "Có cần đặt lịch trước khi đến không?", "answer": "Bạn nên nhắn Zalo 0399 260 637 trước khoảng 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ lâu."}]'::jsonb, true, 3
from massage_anyen.service_categories where slug = 'massage'
on conflict (slug) do nothing;

insert into massage_anyen.services (category_id, name, slug, short_description, benefits, suitable_for, process, durations, contraindications, faqs, is_featured, sort_order)
select id, 'Đá nóng trị liệu', 'da-nong-tri-lieu', 'Sử dụng đá bazan tự nhiên giữ nhiệt ấm áp kết hợp bấm huyệt giúp hơi ấm thấm sâu vào thớ cơ đang co cứng.', array['Làm ấm cơ sâu, giảm căng cứng nhanh','Xoa dịu cảm giác lạnh tay chân']::text[], array['Người cơ bắp co cứng lâu ngày','Người hay lạnh tay chân']::text[], '[{"title": "Thăm hỏi vùng đau mỏi & mức lực", "description": "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn."}, {"title": "Làm ấm cơ", "description": "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu."}, {"title": "Trị liệu chuyên sâu", "description": "Day ấn chính xác các huyệt đạo và vùng cơ căng cứng theo liệu trình."}, {"title": "Thả lỏng & thưởng trà ấm", "description": "Kéo giãn nhẹ nhàng, kết thúc bằng tách trà thảo mộc ấm."}]'::jsonb, array[75,90,120], 'Vui lòng báo trước cho KTV nếu bạn đang bị chấn thương, thoát vị đĩa đệm nặng, sốt cao, đang mang thai hoặc mới phẫu thuật.', '[{"question": "Lực tay có bị đau quá không?", "answer": "KTV luôn hỏi thăm phản hồi của bạn trong suốt buổi làm để tăng hoặc giảm lực tay ngay lập tức cho thật dễ chịu."}, {"question": "Có cần đặt lịch trước khi đến không?", "answer": "Bạn nên nhắn Zalo 0399 260 637 trước khoảng 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ lâu."}]'::jsonb, true, 4
from massage_anyen.service_categories where slug = 'tri-lieu'
on conflict (slug) do nothing;

insert into massage_anyen.services (category_id, name, slug, short_description, benefits, suitable_for, process, durations, contraindications, faqs, is_featured, sort_order)
select id, 'Giác hơi', 'giac-hoi', 'Phương pháp truyền thống giúp đả thông kinh lạc vùng lưng và vai, thích hợp khi cơ thể nặng nề, nhức mỏi.', array['Đả thông kinh lạc, giảm đau nhức lưng','Dụng cụ được vệ sinh tiệt trùng kỹ lưỡng']::text[], array['Người hay nhức mỏi lưng, vai','Người cảm thấy cơ thể nặng nề']::text[], '[{"title": "Thăm hỏi vùng đau mỏi & mức lực", "description": "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn."}, {"title": "Làm ấm cơ", "description": "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu."}, {"title": "Trị liệu chuyên sâu", "description": "Day ấn chính xác các huyệt đạo và vùng cơ căng cứng theo liệu trình."}, {"title": "Thả lỏng & thưởng trà ấm", "description": "Kéo giãn nhẹ nhàng, kết thúc bằng tách trà thảo mộc ấm."}]'::jsonb, array[30,60], 'Vui lòng báo trước cho KTV nếu bạn đang bị chấn thương, thoát vị đĩa đệm nặng, sốt cao, đang mang thai hoặc mới phẫu thuật.', '[{"question": "Lực tay có bị đau quá không?", "answer": "KTV luôn hỏi thăm phản hồi của bạn trong suốt buổi làm để tăng hoặc giảm lực tay ngay lập tức cho thật dễ chịu."}, {"question": "Có cần đặt lịch trước khi đến không?", "answer": "Bạn nên nhắn Zalo 0399 260 637 trước khoảng 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ lâu."}]'::jsonb, true, 5
from massage_anyen.service_categories where slug = 'dan-gian'
on conflict (slug) do nothing;

insert into massage_anyen.services (category_id, name, slug, short_description, benefits, suitable_for, process, durations, contraindications, faqs, is_featured, sort_order)
select id, 'Cạo gió – Thảo dược', 'cao-gio-thao-duoc', 'Kết hợp tinh dầu sả gừng ấm và kỹ thuật cạo gió nhẹ tay giúp giải cảm, làm ấm cơ thể khi thay đổi thời tiết.', array['Giải cảm, nhẹ đầu và ấm người','Dùng thảo dược tự nhiên lành tính']::text[], array['Người bị cảm nhẹ khi trở trời','Người muốn làm ấm cơ thể']::text[], '[{"title": "Thăm hỏi vùng đau mỏi & mức lực", "description": "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn."}, {"title": "Làm ấm cơ", "description": "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu."}, {"title": "Trị liệu chuyên sâu", "description": "Day ấn chính xác các huyệt đạo và vùng cơ căng cứng theo liệu trình."}, {"title": "Thả lỏng & thưởng trà ấm", "description": "Kéo giãn nhẹ nhàng, kết thúc bằng tách trà thảo mộc ấm."}]'::jsonb, array[30,45], 'Vui lòng báo trước cho KTV nếu bạn đang bị chấn thương, thoát vị đĩa đệm nặng, sốt cao, đang mang thai hoặc mới phẫu thuật.', '[{"question": "Lực tay có bị đau quá không?", "answer": "KTV luôn hỏi thăm phản hồi của bạn trong suốt buổi làm để tăng hoặc giảm lực tay ngay lập tức cho thật dễ chịu."}, {"question": "Có cần đặt lịch trước khi đến không?", "answer": "Bạn nên nhắn Zalo 0399 260 637 trước khoảng 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ lâu."}]'::jsonb, true, 6
from massage_anyen.service_categories where slug = 'dan-gian'
on conflict (slug) do nothing;

commit;
