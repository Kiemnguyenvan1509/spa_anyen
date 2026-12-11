---
name: "An Yên — Massage Khiếm Thị"
description: "Hệ thống thiết kế ấm áp, tĩnh tại và dễ tiếp cận cho Massage Khiếm Thị An Yên tại Phú Nhuận, TP.HCM."
---

## Overview

**An Yên** mang tinh thần bình an, chân thành và gần gũi — một không gian trị liệu nơi đôi tay nhạy bén của kỹ thuật viên khiếm thị giúp khách hàng giải tỏa căng thẳng và đau mỏi sau ngày dài. Giao diện ưu tiên sự nhẹ nhàng, rõ ràng và tôn trọng phẩm giá nghề nghiệp, tuyệt đối tránh cảm giác xa hoa hào nhoáng hay thương hại.

Phong cách thiết kế kết hợp **Minimalism ấm áp** (nền kem ngà, bề mặt be dịu, khoảng thở rộng rãi) với **tính tiếp cận chuẩn mực (WCAG AA)**: độ tương phản cao, vùng chạm tối thiểu 48px, trạng thái focus rõ ràng và mọi biểu tượng luôn đi kèm nhãn chữ tiếng Việt.

## Colors

Bảng màu lấy cảm hứng từ thảo mộc, gỗ ấm và ánh sáng tự nhiên trong phòng trị liệu:

- **Sage Green (`#6B8F71`)**: Sắc xanh xô thơm chủ đạo cho các mảng nhấn dịu mắt, dải CTA và chi tiết tự nhiên.
- **Forest Green (`#2F4A3A`)**: Sắc xanh rừng sâu cho tiêu đề, văn bản chính, nút điều hướng chính và phần chân trang.
- **Warm Cream (`#FAF6EF`) & Soft Beige (`#EFE6D8`)**: Nền kem ấm và bề mặt be dịu giúp mắt thư giãn, không gây chói.
- **Warm Terracotta (`#B9773E`)**: Sắc gỗ ấm cho điểm nhấn phụ và thẻ nổi bật.
- **Zalo Blue (`#0068FF`)**: Chỉ sử dụng duy nhất cho nút đặt lịch/nhắn tin qua Zalo — hành động quan trọng nhất trên toàn trang.

```yaml
colors:
  sage-green: "#6B8F71"
  sage-deep: "#44664B"
  sage-tint: "#E8EFE9"
  forest-green: "#2F4A3A"
  warm-cream: "#FAF6EF"
  soft-beige: "#EFE6D8"
  terracotta: "#B9773E"
  terracotta-deep: "#8A501A"
  zalo-blue: "#0068FF"
  zalo-blue-hover: "#0055D4"
  light:
    primary: "#2F4A3A"
    on-primary: "#FFFFFF"
    primary-container: "#E8EFE9"
    on-primary-container: "#15371F"
    secondary: "#8A501A"
    on-secondary: "#FFFFFF"
    secondary-container: "#EFE6D8"
    on-secondary-container: "#2F1500"
    surface: "#FAF6EF"
    on-surface: "#2F4A3A"
    on-surface-variant: "#484742"
    surface-container-low: "#FFFFFF"
    surface-container: "#EFE6D8"
    surface-container-high: "#E6E2DB"
    outline: "#797771"
    outline-variant: "#DDD4C4"
```

## Typography

Hệ thống chữ hỗ trợ đầy đủ dấu tiếng Việt với cặp font Google Fonts:
- **Lora** (serif thanh lịch, ấm áp) cho tiêu đề lớn và câu trích dẫn.
- **Be Vietnam Pro** (sans-serif hiện đại, độ mở chữ thoáng) cho toàn bộ nội dung, nút bấm và nhãn điều hướng. Cỡ chữ nội dung trên di động tối thiểu **17px** với `line-height: 1.6` để mọi đối tượng khách hàng đều đọc thoải mái.

```yaml
typography:
  display-lg:
    fontFamily: "Lora"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Lora"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Lora"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Lora"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Lora"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 29px
    letterSpacing: 0px
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.25px
```

## Layout & Spacing

Bố cục **Mobile-first** sử dụng lưới 4 cột linh hoạt trên di động (`390px`, lề trang `20px`) và lưới 12 cột với vùng chứa tối đa `1240px` trên máy tính (`1440px`). Thang khoảng cách dựa trên bội số `4px` / `8px` để tạo nhịp thở rộng rãi giữa các phần nội dung.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  section-lg: 80px
  page-margin: 20px
```

## Elevation & Depth

Giao diện ưu tiên **phân tầng bề mặt tự nhiên** (nền kem `#FAF6EF` → khối be `#EFE6D8` → thẻ trắng `#FFFFFF`) kết hợp bóng đổ rất mềm (`0 8px 24px -6px rgba(47, 74, 58, 0.08)`) và viền mảnh màu cát `#DDD4C4`. Không sử dụng hiệu ứng kính mờ hay bóng đổ gắt.

## Shapes

Các góc bo tròn mềm mại từ `16px` đến `24px` gợi cảm giác đá cuội và đường nét hữu cơ tự nhiên, kết hợp nút bấm dạng viên thuốc (`9999px`) thân thiện khi chạm.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Chuyển động nhẹ nhàng, chậm rãi và có chừng mực. Phản hồi khi chạm hoặc di chuột diễn ra mượt mà, tôn trọng `prefers-reduced-motion`, không dùng hoạt ảnh nhấp nháy gây xao nhãng.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Giọng văn**: Ấm áp, chân thành, điềm đạm và rõ ràng. Luôn nói về tay nghề được đào tạo bài bản, sự nhạy bén của xúc giác và trải nghiệm thư giãn thực tế — tuyệt đối không dùng lời lẽ thương hại hay từ ngữ phô trương.
- **Chính tả & Ngôn ngữ**: 100% tiếng Việt có dấu chuẩn xác. Dùng "Kỹ thuật viên" (viết tắt "KTV" khi cần gọn) và xưng hô lịch sự "bạn / quý khách".
- **Hành động chính**: Không có biểu mẫu đặt lịch trực tuyến; mọi nút đặt lịch đều dẫn thẳng tới **Zalo (zalo.me/0399260637)** với nhãn rõ ràng như "Đặt lịch qua Zalo" hoặc "Nhắn Zalo đặt lịch".

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
