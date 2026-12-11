// Dữ liệu mẫu dùng khi CHƯA cấu hình Supabase (chạy thử / xem giao diện).
// - Thông tin liên hệ, dịch vụ: lấy từ fanpage của spa.
// - KTV, đánh giá, bài viết, số liệu: CHỈ LÀ MẪU từ thiết kế Stitch, phải thay bằng nội dung thật qua CMS.
import { PLACEHOLDER } from "@/lib/placeholders";
import type {
  Category,
  Faq,
  GalleryImage,
  GalleryVideo,
  Post,
  PriceList,
  ProcessStep,
  Service,
  SiteSettings,
  Testimonial,
  Therapist,
} from "@/lib/types";

export const demoSettings: SiteSettings = {
  spa_name: "Massage Khiếm Thị An Yên",
  slogan: "Nơi chạm đến sự thư giãn bằng đôi tay tận tâm",
  logo_path: null,
  phone: "0399260637",
  zalo_phone: "0399260637",
  email: "massagekhiemthii@gmail.com",
  facebook_url: "https://www.facebook.com/massagekhiemthianyen",
  messenger_url: "https://m.me/massagekhiemthianyen",
  address: "111C Hoa Lan, phường Cầu Kiệu, TP.HCM (Phú Nhuận cũ)",
  google_maps_url: "https://maps.google.com/?q=111C+Hoa+Lan+Phu+Nhuan+Ho+Chi+Minh",
  map_embed_url: null,
  opening_hours: [1, 2, 3, 4, 5, 6, 7].map((day) => ({ day, open: "09:00", close: "22:00", closed: false })),
  hero_image_path: PLACEHOLDER.hero,
  hero_title: "Đôi tay nhạy bén – Xua tan đau mỏi sau ngày dài",
  hero_subtitle:
    "Kỹ thuật viên khiếm thị được đào tạo bài bản, cảm nhận chính xác điểm căng cơ và điều chỉnh lực tay theo phản hồi của bạn.",
  hero_primary_cta: "Đặt lịch qua Zalo",
  hero_secondary_cta: "Xem bảng giá",
  hero_trust_line: "Khách hàng tin chọn · 1.300+ người theo dõi · Giá rõ ràng",
  mission_text:
    "An Yên ra đời với sứ mệnh mang lại sự thư giãn, thoải mái cho khách hàng và tạo công việc ổn định, tự tin cho người khiếm thị.",
  mission_image_path: PLACEHOLDER.mission,
  stats: [
    { label: "KTV tận tâm", value: "12+" },
    { label: "Kinh nghiệm", value: "8+ năm" },
    { label: "Lượt khách phục vụ", value: "15.000+" },
  ],
  seo_title: "Massage Khiếm Thị An Yên – Phú Nhuận, TP.HCM",
  seo_description:
    "Massage khiếm thị An Yên tại 111C Hoa Lan, Phú Nhuận. Massage body, cổ vai gáy, chân, đá nóng, giác hơi, cạo gió. Đặt lịch qua Zalo 0399 260 637.",
  og_image_path: null,
};

export const demoServiceCategories: Category[] = [
  { id: "cat-massage", name: "Massage", slug: "massage", sort_order: 1 },
  { id: "cat-tri-lieu", name: "Trị liệu", slug: "tri-lieu", sort_order: 2 },
  { id: "cat-dan-gian", name: "Dân gian", slug: "dan-gian", sort_order: 3 },
];

const commonProcess: ProcessStep[] = [
  { title: "Thăm hỏi vùng đau mỏi & mức lực", description: "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn." },
  { title: "Làm ấm cơ", description: "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu." },
  { title: "Trị liệu chuyên sâu", description: "Day ấn chính xác các huyệt đạo và vùng cơ căng cứng theo liệu trình." },
  { title: "Thả lỏng & thưởng trà ấm", description: "Kéo giãn nhẹ nhàng, kết thúc bằng tách trà thảo mộc ấm." },
];

const commonFaqs: Faq[] = [
  {
    question: "Lực tay có bị đau quá không?",
    answer: "KTV luôn hỏi thăm phản hồi của bạn trong suốt buổi làm để tăng hoặc giảm lực tay ngay lập tức cho thật dễ chịu.",
  },
  {
    question: "Có cần đặt lịch trước khi đến không?",
    answer: "Bạn nên nhắn Zalo 0399 260 637 trước khoảng 30–60 phút để spa giữ phòng và sắp xếp KTV phù hợp, tránh phải chờ lâu.",
  },
];

const contraindications =
  "Vui lòng báo trước cho KTV nếu bạn đang bị chấn thương, thoát vị đĩa đệm nặng, sốt cao, đang mang thai hoặc mới phẫu thuật.";

function service(
  i: number,
  data: Pick<Service, "name" | "slug" | "category_id" | "short_description" | "benefits" | "durations" | "thumbnail_path"> &
    Partial<Service>,
): Service {
  return {
    id: `svc-${i}`,
    content_html: null,
    suitable_for: [],
    process: commonProcess,
    contraindications,
    faqs: commonFaqs,
    is_featured: true,
    is_published: true,
    sort_order: i,
    seo_title: null,
    seo_description: null,
    ...data,
  };
}

export const demoServices: Service[] = [
  service(1, {
    name: "Massage Body thư giãn",
    slug: "massage-body-thu-gian",
    category_id: "cat-massage",
    thumbnail_path: PLACEHOLDER.svcBody,
    short_description:
      "Liệu trình xoa bóp và bấm huyệt toàn thân nhẹ nhàng, giúp giải tỏa mệt mỏi tích tụ và đưa cơ thể về trạng thái cân bằng.",
    benefits: ["Thả lỏng toàn bộ nhóm cơ lưng, vai, chân", "Cải thiện tuần hoàn máu và giấc ngủ sâu"],
    suitable_for: ["Người làm việc căng thẳng, cần thư giãn toàn thân", "Người khó ngủ, ngủ không sâu giấc"],
    durations: [60, 90, 120],
  }),
  service(2, {
    name: "Massage Cổ – Vai – Gáy",
    slug: "massage-co-vai-gay",
    category_id: "cat-massage",
    thumbnail_path: PLACEHOLDER.svcNeck,
    short_description:
      "Tập trung giải phóng các điểm bó cơ vùng cổ, bả vai và gáy do ngồi làm việc máy tính hoặc căng thẳng kéo dài.",
    benefits: [
      "Giải phóng bó cơ sâu dọc hai bên cổ và bả vai",
      "Tăng tuần hoàn máu, giảm cảm giác nặng đầu",
      "Thư giãn hệ thần kinh, ngủ ngon và sâu hơn",
      "Xoay cổ, nhấc vai linh hoạt nhẹ nhàng hơn",
    ],
    suitable_for: [
      "Dân văn phòng ngồi máy tính 6–8 tiếng/ngày",
      "Người thường xuyên căng cứng bả vai, tê mỏi cánh tay",
      "Người căng thẳng, khó vào giấc",
    ],
    durations: [45, 60, 90],
    process: [
      { title: "Thăm hỏi vùng đau mỏi & mức lực", description: "KTV trao đổi trực tiếp để xác định điểm đau và lực tay phù hợp với bạn." },
      { title: "Làm ấm cơ vai gáy", description: "Xoa bóp nhẹ nhàng bằng tinh dầu ấm giúp cơ bắp quen dần trước khi đi lực sâu." },
      { title: "Bấm huyệt chuyên sâu Cổ – Vai – Gáy", description: "Day ấn chính xác các huyệt đạo quanh gáy, vùng bả vai và dọc sống lưng trên." },
      { title: "Kéo giãn nhẹ & thưởng trà ấm", description: "Thả lỏng vùng cổ vai, kết thúc bằng tách trà thảo mộc ấm." },
    ],
  }),
  service(3, {
    name: "Massage Chân",
    slug: "massage-chan",
    category_id: "cat-massage",
    thumbnail_path: PLACEHOLDER.svcFoot,
    short_description:
      "Ngâm chân thảo mộc ấm kết hợp ấn huyệt lòng bàn chân và bắp chân, giúp đôi chân nhẹ nhàng sau khi đi lại nhiều.",
    benefits: ["Lưu thông khí huyết, giảm tê bì chân", "Thư giãn sâu, hỗ trợ ngủ ngon"],
    suitable_for: ["Người đứng hoặc đi lại nhiều", "Người hay mỏi, tê bì chân"],
    durations: [45, 60],
  }),
  service(4, {
    name: "Đá nóng trị liệu",
    slug: "da-nong-tri-lieu",
    category_id: "cat-tri-lieu",
    thumbnail_path: PLACEHOLDER.svcStone,
    short_description:
      "Sử dụng đá bazan tự nhiên giữ nhiệt ấm áp kết hợp bấm huyệt giúp hơi ấm thấm sâu vào thớ cơ đang co cứng.",
    benefits: ["Làm ấm cơ sâu, giảm căng cứng nhanh", "Xoa dịu cảm giác lạnh tay chân"],
    suitable_for: ["Người cơ bắp co cứng lâu ngày", "Người hay lạnh tay chân"],
    durations: [75, 90, 120],
  }),
  service(5, {
    name: "Giác hơi",
    slug: "giac-hoi",
    category_id: "cat-dan-gian",
    thumbnail_path: PLACEHOLDER.svcCupping,
    short_description:
      "Phương pháp truyền thống giúp đả thông kinh lạc vùng lưng và vai, thích hợp khi cơ thể nặng nề, nhức mỏi.",
    benefits: ["Đả thông kinh lạc, giảm đau nhức lưng", "Dụng cụ được vệ sinh tiệt trùng kỹ lưỡng"],
    suitable_for: ["Người hay nhức mỏi lưng, vai", "Người cảm thấy cơ thể nặng nề"],
    durations: [30, 60],
  }),
  service(6, {
    name: "Cạo gió – Thảo dược",
    slug: "cao-gio-thao-duoc",
    category_id: "cat-dan-gian",
    thumbnail_path: PLACEHOLDER.svcGuasha,
    short_description:
      "Kết hợp tinh dầu sả gừng ấm và kỹ thuật cạo gió nhẹ tay giúp giải cảm, làm ấm cơ thể khi thay đổi thời tiết.",
    benefits: ["Giải cảm, nhẹ đầu và ấm người", "Dùng thảo dược tự nhiên lành tính"],
    suitable_for: ["Người bị cảm nhẹ khi trở trời", "Người muốn làm ấm cơ thể"],
    durations: [30, 45],
  }),
];

// Bảng giá là ẢNH do spa thiết kế – chưa có nên để trống, trang Bảng giá sẽ hiện khung chờ.
export const demoPriceLists: PriceList[] = [];

export const demoTherapists: Therapist[] = [
  { name: "Anh Minh Tuấn", years: 9, tags: ["Cổ – Vai – Gáy", "Bấm huyệt"], quote: "Mỗi điểm cơ căng đều có câu chuyện riêng, chỉ cần lắng nghe thật kỹ.", img: PLACEHOLDER.ktv1 },
  { name: "Chị Thu Hà", years: 7, tags: ["Body thư giãn", "Đá nóng"], quote: "Lực tay êm và đều giúp khách hàng thả lỏng hoàn toàn tâm trí.", img: PLACEHOLDER.ktv2 },
  { name: "Anh Hoàng Nam", years: 11, tags: ["Giác hơi", "Cạo gió"], quote: "Tay nghề vững vàng đến từ sự kiên nhẫn mỗi ngày.", img: PLACEHOLDER.ktv3 },
  { name: "Chị Lan Anh", years: 6, tags: ["Massage Chân", "Thảo dược"], quote: "Chăm sóc từng huyệt bàn chân giúp giấc ngủ đêm về sâu hơn.", img: PLACEHOLDER.ktv4 },
].map((t, i) => ({
  id: `ktv-${i + 1}`,
  full_name: t.name,
  avatar_path: t.img,
  years_experience: t.years,
  specialties: t.tags,
  quote: t.quote,
  story_html: null,
  certificate_paths: [],
  is_published: true,
  sort_order: i + 1,
}));

export const demoTestimonials: Testimonial[] = [
  { name: "Chị Thanh Thảo · Q. Phú Nhuận", text: "Mình ngồi máy tính cả ngày nên vai gáy cứng đơ. KTV bấm đúng điểm đau, lực vừa phải, làm xong ngủ một giấc tới sáng." },
  { name: "Anh Quốc Bảo · Q. Bình Thạnh", text: "Không gian sạch sẽ, thơm mùi sả gừng dễ chịu, giá niêm yết rõ ràng nên đưa ba mẹ tới rất yên tâm." },
  { name: "Bạn Minh Anh · Q. 3", text: "Nhắn Zalo đặt lịch rất nhanh. Các anh chị KTV làm việc chuyên nghiệp, nhẹ nhàng và cực kỳ tôn trọng khách." },
].map((t, i) => ({ id: `tm-${i + 1}`, customer_name: t.name, rating: 5, content: t.text, is_published: true, sort_order: i + 1 }));

export const demoGalleryImages: GalleryImage[] = [
  { img: PLACEHOLDER.hero, caption: "Trị liệu vai gáy trong không gian yên tĩnh" },
  { img: PLACEHOLDER.mission, caption: "Kỹ thuật viên An Yên" },
  { img: PLACEHOLDER.svcStone, caption: "Đá nóng trị liệu" },
  { img: PLACEHOLDER.svcCupping, caption: "Dụng cụ giác hơi" },
  { img: PLACEHOLDER.svcFoot, caption: "Ngâm chân thảo mộc" },
  { img: PLACEHOLDER.svcGuasha, caption: "Thảo dược sả gừng" },
].map((g, i) => ({ id: `img-${i + 1}`, image_path: g.img, caption: g.caption, is_published: true, sort_order: i + 1 }));

export const demoGalleryVideos: GalleryVideo[] = [
  { img: PLACEHOLDER.reel1, title: "Không gian phòng sạch tĩnh" },
  { img: PLACEHOLDER.reel2, title: "Ấn huyệt cổ vai gáy" },
  { img: PLACEHOLDER.reel3, title: "Làm ấm cơ bằng đá nóng" },
  { img: PLACEHOLDER.reel4, title: "Trà thảo mộc ấm sau buổi làm" },
].map((v, i) => ({
  id: `vid-${i + 1}`,
  video_url: "https://www.facebook.com/massagekhiemthianyen/reels/",
  title: v.title,
  thumbnail_path: v.img,
  is_published: true,
  sort_order: i + 1,
}));

export const demoPostCategories: Category[] = [
  { id: "pc-1", name: "Massage", slug: "massage", sort_order: 1 },
  { id: "pc-2", name: "Trị liệu", slug: "tri-lieu", sort_order: 2 },
  { id: "pc-3", name: "Sống khỏe", slug: "song-khoe", sort_order: 3 },
  { id: "pc-4", name: "Tin tức An Yên", slug: "tin-tuc", sort_order: 4 },
];

export const demoPosts: Post[] = [
  {
    title: "5 động tác giãn cơ cổ vai gáy ngay tại bàn làm việc",
    slug: "5-dong-tac-gian-co-co-vai-gay",
    cat: demoPostCategories[2],
    img: PLACEHOLDER.blog1,
    date: "2026-12-10",
    excerpt: "Vài phút giãn cơ mỗi ngày giúp giảm căng cứng vùng cổ vai gáy cho dân văn phòng.",
  },
  {
    title: "Vì sao nên uống trà ấm sau khi bấm huyệt và giác hơi?",
    slug: "vi-sao-nen-uong-tra-am-sau-bam-huyet",
    cat: demoPostCategories[1],
    img: PLACEHOLDER.blog2,
    date: "2026-12-05",
    excerpt: "Một tách trà thảo mộc ấm giúp cơ thể thư giãn trọn vẹn sau buổi trị liệu.",
  },
  {
    title: "Đá nóng trị liệu – bí quyết thư giãn sâu",
    slug: "da-nong-tri-lieu-bi-quyet-thu-gian-sau",
    cat: demoPostCategories[0],
    img: PLACEHOLDER.blog3,
    date: "2026-11-28",
    excerpt: "Hơi ấm từ đá bazan giúp cơ bắp mềm ra, giảm căng cứng nhanh hơn.",
  },
].map((p, i) => ({
  id: `post-${i + 1}`,
  category_id: p.cat.id,
  title: p.title,
  slug: p.slug,
  excerpt: p.excerpt,
  cover_path: p.img,
  content_html: `<p>${p.excerpt}</p><p><em>Đây là bài viết mẫu. Nội dung thật sẽ được đăng qua trang quản trị.</em></p>`,
  status: "published" as const,
  published_at: `${p.date}T08:00:00+07:00`,
  seo_title: null,
  seo_description: null,
  category: { name: p.cat.name, slug: p.cat.slug },
}));
