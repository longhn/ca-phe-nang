// Hàm dùng chung, không đụng tới trang nên dễ kiểm thử
const dinhDang = new Intl.NumberFormat('vi-VN');

/** 25000 → "25.000đ" */
export const tien = (so) => `${dinhDang.format(so)}đ`;

/** "Trà đào" → "tra dao", để tìm không cần gõ dấu */
export const boDau = (chuoi) =>
  chuoi.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');

/** Chờ người dùng ngừng gõ rồi mới chạy */
export function debounce(ham, cho = 300) {
  let hen;
  return (...ts) => {
    clearTimeout(hen);
    hen = setTimeout(() => ham(...ts), cho);
  };
}
