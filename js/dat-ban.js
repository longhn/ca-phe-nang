import { GioHang } from './gio-hang.js';
import { layThucDon } from './thuc-don.js';
import { tien } from './tien-ich.js';

/** Trả về câu báo lỗi, hoặc chuỗi rỗng nếu đúng */
export function loiSoDienThoai(chuoi) {
  const so = chuoi.replace(/[ .]/g, '');
  if (so === '') return 'Nhập số điện thoại để quán nhắn tin xác nhận';
  if (/\D/.test(so)) return 'Số điện thoại chỉ gồm chữ số';
  if (!so.startsWith('0')) return 'Số điện thoại bắt đầu bằng số 0';
  if (so.length !== 10) return `Cần 10 số, bạn mới nhập ${so.length}`;
  return '';
}

export async function khoiTao(form) {
  const homNay = new Date().toLocaleDateString('sv-SE'); // dạng 2026-12-29
  form.ngay.min = homNay;
  form.ngay.value ||= homNay;
  form.noValidate = true;

  form.sdt.addEventListener('blur', () => { if (form.sdt.value) kiemTra(form.sdt); });
  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') kiemTra(e.target);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const sai = [...form.elements].filter((o) => o.willValidate && !kiemTra(o));
    if (sai.length) {
      sai[0].focus();
      return;
    }
    form.querySelector('.nut--chinh').textContent = 'Đang gửi…';
    // Website mẫu chưa có máy chủ: chuyển trang, không đưa số điện thoại lên địa chỉ
    const { ten, ngay, gio } = Object.fromEntries(new FormData(form));
    try {
      sessionStorage.setItem('dat-ban', JSON.stringify({ ten, ngay, gio }));
    } catch { /* bị chặn lưu trữ: vẫn chuyển trang */ }
    location.href = form.action;
  });

  const thucDon = await layThucDon().catch(() => []);
  const gio = new GioHang();
  const mon = gio.chiTiet(thucDon);
  if (mon.length) {
    const kem = document.querySelector('#mon-kem');
    kem.hidden = false;
    kem.textContent = `Món đã chọn: ${mon.map((m) => `${m.so} ${m.ten}`).join(', ')}. Tạm tính ${tien(gio.tong(thucDon))}.`;
  }
}

function kiemTra(o) {
  o.setCustomValidity(o.name === 'sdt' ? loiSoDienThoai(o.value) : '');
  const cau = o.validity.valueMissing && o.name !== 'sdt' ? 'Mục này cần được điền' : o.validationMessage;
  const id = `loi-${o.name}`;
  document.getElementById(id)?.remove();
  o.toggleAttribute('aria-invalid', false);
  if (!cau) return true;
  const loi = Object.assign(document.createElement('span'), { id, className: 'loi', textContent: cau });
  o.after(loi);
  o.setAttribute('aria-invalid', 'true');
  o.setAttribute('aria-describedby', id);
  return false;
}
