import { doc, ghi } from './kho.js';

// Món đã chọn: { "tra-dao": 2, "banh-flan": 1 }
export class GioHang extends EventTarget {
  #soLuong = new Map(Object.entries(doc('mon-da-chon', {})));

  them(ma) {
    this.#soLuong.set(ma, (this.#soLuong.get(ma) ?? 0) + 1);
    this.#daDoi();
  }

  bot(ma) {
    const con = (this.#soLuong.get(ma) ?? 0) - 1;
    if (con > 0) this.#soLuong.set(ma, con);
    else this.#soLuong.delete(ma);
    this.#daDoi();
  }

  /** Ghép với thực đơn để có tên, giá */
  chiTiet(thucDon) {
    return thucDon
      .filter((mon) => this.#soLuong.has(mon.ma))
      .map((mon) => ({ ...mon, so: this.#soLuong.get(mon.ma) }));
  }

  tong(thucDon) {
    return this.chiTiet(thucDon).reduce((t, m) => t + m.gia * m.so, 0);
  }

  #daDoi() {
    ghi('mon-da-chon', Object.fromEntries(this.#soLuong));
    this.dispatchEvent(new Event('doi'));
  }
}
