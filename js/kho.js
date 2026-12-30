// Đọc, ghi localStorage. Trình duyệt chặn lưu thì trang vẫn chạy
export function doc(khoa, macDinh) {
  try {
    return JSON.parse(localStorage.getItem(khoa)) ?? macDinh;
  } catch {
    return macDinh;
  }
}

export function ghi(khoa, giaTri) {
  try {
    localStorage.setItem(khoa, JSON.stringify(giaTri));
  } catch (loi) {
    console.warn('Không lưu được:', loi.message);
  }
}
