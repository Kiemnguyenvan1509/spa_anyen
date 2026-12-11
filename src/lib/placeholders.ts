// Ảnh tạm thời trong lúc chờ ảnh thật của spa (upload qua CMS).
// Ảnh trong thiết kế Stitch là ảnh riêng tư của Google nên không dùng được trên website.
const P = "/images/placeholder.svg";

export const PLACEHOLDER = {
  hero: P,
  svcBody: P,
  svcNeck: P,
  svcFoot: P,
  svcStone: P,
  svcCupping: P,
  svcGuasha: P,
  mission: P,
  ktv1: P,
  ktv2: P,
  ktv3: P,
  ktv4: P,
  reel1: P,
  reel2: P,
  reel3: P,
  reel4: P,
  blog1: P,
  blog2: P,
  blog3: P,
} as const;
