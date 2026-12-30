import { tien, boDau, debounce } from './tien-ich.js';
import { GioHang } from './gio-hang.js';

export async function layThucDon() {
  const traLoi = await fetch('du-lieu/thuc-don.json');
  if (!traLoi.ok) throw new Error(`Máy chủ báo lỗi ${traLoi.status}`);
  return traLoi.json();
}

export function locMon(thucDon, tu = '', loai = 'tat-ca') {
  const tim = boDau(tu.trim());
  return thucDon.filter((mon) =>
    (loai === 'tat-ca' || mon.loai === loai) && boDau(mon.ten).includes(tim));
}

export async function khoiTao() {
  const o = (chon) => document.querySelector(chon);
  const dsMon = o('#danh-sach');
  const soMon = o('#so-mon');
  let thucDon = [];
  let loai = 'tat-ca';

  soMon.textContent = 'Đang tải thực đơn…';
  try {
    thucDon = await layThucDon();
  } catch {
    soMon.textContent = 'Chưa tải được thực đơn. Kiểm tra mạng rồi tải lại trang.';
    return;
  }

  const gio = new GioHang();

  function veDanhSach() {
    const ds = locMon(thucDon, o('#tim').value, loai);
    soMon.textContent = ds.length ? `Có ${ds.length} món` : 'Không tìm thấy món nào';
    dsMon.replaceChildren(...ds.map(taoThe));
  }

  function veDaChon() {
    o('#mon-da-chon').replaceChildren(...gio.chiTiet(thucDon).map((mon) => {
      const li = document.createElement('li');
      const bot = document.createElement('button');
      bot.type = 'button';
      bot.textContent = '−';
      bot.dataset.bot = mon.ma;
      bot.setAttribute('aria-label', `Bớt một ${mon.ten}`);
      li.append(`${mon.so} × ${mon.ten}`, bot);
      return li;
    }));
    o('#tong').textContent = tien(gio.tong(thucDon));
  }

  o('#tim').addEventListener('input', debounce(veDanhSach, 200));

  o('.bo-loc').addEventListener('click', (e) => {
    const nut = e.target.closest('.loc');
    if (!nut) return;
    loai = nut.dataset.loai;
    for (const n of document.querySelectorAll('.loc')) n.setAttribute('aria-pressed', n === nut);
    veDanhSach();
  });

  // Ủy quyền sự kiện: một trình lắng nghe cho mọi nút Thêm
  dsMon.addEventListener('click', (e) => {
    const nut = e.target.closest('.nut-them');
    if (nut) gio.them(nut.closest('.mon').dataset.ma);
  });
  o('#mon-da-chon').addEventListener('click', (e) => {
    if (e.target.dataset.bot) gio.bot(e.target.dataset.bot);
  });
  gio.addEventListener('doi', veDaChon);

  veDanhSach();
  veDaChon();
}

function taoThe(mon) {
  const the = document.querySelector('#mau-mon').content.cloneNode(true).firstElementChild;
  the.dataset.ma = mon.ma;
  const anh = the.querySelector('img');
  anh.src = `anh/${mon.anh}`;
  anh.alt = mon.moTaAnh;
  the.querySelector('.mon__ten').textContent = mon.ten;
  the.querySelector('.mon__gia').textContent = tien(mon.gia);
  const nut = the.querySelector('.nut-them');
  nut.setAttribute('aria-label', `Thêm ${mon.ten}`);
  nut.disabled = !mon.conHang;
  const hieu = the.querySelector('.huy-hieu');
  if (!mon.conHang || mon.banChay) {
    hieu.hidden = false;
    hieu.textContent = mon.conHang ? 'Bán chạy' : 'Hết món';
    hieu.classList.toggle('huy-hieu--het', !mon.conHang);
  }
  return the;
}
