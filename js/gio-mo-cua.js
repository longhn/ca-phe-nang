export const GIO_MO = 7;
export const GIO_DONG = 22;

export function dangMo(luc = new Date()) {
  const gio = luc.getHours();
  return gio >= GIO_MO && gio < GIO_DONG;
}

export function hienTrangThai(phanTu) {
  const mo = dangMo();
  phanTu.textContent = mo ? 'Đang mở' : 'Đã đóng';
  phanTu.classList.toggle('trang-thai--dong', !mo);
}
