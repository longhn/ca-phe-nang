// Điểm bắt đầu. Trang nào có phần tử nào thì chạy phần đó
import { hienTrangThai } from './gio-mo-cua.js';
import { nutNenToi } from './giao-dien.js';

const trangThai = document.querySelector('[data-trang-thai]');
if (trangThai) {
  hienTrangThai(trangThai);
  setInterval(hienTrangThai, 60_000, trangThai);
}

const nutNen = document.querySelector('.nut-nen');
if (nutNen) nutNenToi(nutNen);

if (document.querySelector('#danh-sach')) {
  const { khoiTao } = await import('./thuc-don.js');
  khoiTao();
}

const form = document.querySelector('.form');
if (form) {
  const { khoiTao } = await import('./dat-ban.js');
  khoiTao(form);
}

// Trang Đã đặt bàn: hiện lại thông tin, báo khi hủy
const loiChao = document.querySelector('h1');
let daDat = null;
try {
  daDat = JSON.parse(sessionStorage.getItem('dat-ban'));
} catch { /* không đọc được thì giữ lời chào chung */ }
if (daDat && document.querySelector('#hop-huy')) {
  loiChao.textContent = `Đã đặt bàn cho ${daDat.ten}`;
}
document.querySelector('#hop-huy')?.addEventListener('close', (e) => {
  if (e.target.returnValue !== 'huy') return;
  loiChao.textContent = 'Đã hủy bàn';
  try { sessionStorage.removeItem('dat-ban'); } catch { /* bị chặn lưu trữ */ }
});
