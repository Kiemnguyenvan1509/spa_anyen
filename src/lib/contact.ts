const digits = (phone: string) => phone.replace(/\D/g, "");

export const zaloLink = (phone: string) => `https://zalo.me/${digits(phone)}`;
export const telLink = (phone: string) => `tel:${digits(phone)}`;

/** 0399260637 → "0399 260 637" */
export function formatPhone(phone: string) {
  const d = digits(phone);
  return d.length === 10 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : phone;
}

export const DAY_NAMES = ["", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
