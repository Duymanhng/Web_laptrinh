const DU_LIEU_MAC_DINH = {
    ds_nd: [
        { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh' },
        { id: 'u2', ho_ten: 'Phạm Hoài Nam' },
        { id: 'u3', ho_ten: 'Quản Trị Viên' }
    ],
    ds_bai_viet: [
        { id: 'bv1', tieu_de: 'Hỏi về cách dùng localStorage trong JS', tac_gia: 'Nguyễn Duy Mạnh', luot_thich: 5, binh_luan: 3 },
        { id: 'bv2', tieu_de: 'Tổng hợp đề cương Lập trình mạng', tac_gia: 'Quản Trị Viên', luot_thich: 8, binh_luan: 4 }
    ],
    ds_tai_nguyen: [
        {
            id: 'tn1',
            tieu_de: 'Bài giảng 01 — Nhập môn Lập trình mạng',
            mon_hoc: 'Lập trình mạng',
            pham_vi: 'cong_khai',
            mo_ta: 'Slide nhập môn môn học Lập trình mạng: tổng quan ứng dụng mạng, kiến trúc Web và yêu cầu học phần.',
            duong_dan: 'docs/01_nhap_mon_ltm.pdf',
            nguoi_chia_se: 'Phạm Hoài Nam',
            luot_luu: 14,
            ngay_tao: 1734800000000
        },
        {
            id: 'tn2',
            tieu_de: 'Bài giảng Tuần 4 — CSS Display, Position & Flexbox',
            mon_hoc: 'HTML & CSS',
            pham_vi: 'cong_khai',
            mo_ta: 'Slide bài giảng về thuộc tính display, position và cách dàn trang linh hoạt bằng Flexbox.',
            duong_dan: 'docs/tuan4_css_flexbox.pdf',
            nguoi_chia_se: 'Phạm Hoài Nam',
            luot_luu: 11,
            ngay_tao: 1734750000000
        },
        {
            id: 'tn3',
            tieu_de: 'Bài giảng JavaScript — Thao tác DOM & Sự kiện (Event)',
            mon_hoc: 'JavaScript & DOM',
            pham_vi: 'cong_khai',
            mo_ta: 'Slide hướng dẫn truy xuất phần tử DOM, thay đổi nội dung HTML/CSS và xử lý sự kiện người dùng.',
            duong_dan: 'docs/dom_event_js.pdf',
            nguoi_chia_se: 'Phạm Hoài Nam',
            luot_luu: 15,
            ngay_tao: 1734720000000
        },
        {
            id: 'tn4',
            tieu_de: 'MDN Web Docs — Tổng quan giao thức HTTP',
            mon_hoc: 'Lập trình mạng',
            pham_vi: 'cong_khai',
            mo_ta: 'Tài liệu chuẩn về Request/Response, Status Code, Headers và Cookies trên trình duyệt.',
            duong_dan: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
            nguoi_chia_se: 'Quản Trị Viên',
            luot_luu: 18,
            ngay_tao: 1734700000000
        },
        {
            id: 'tn5',
            tieu_de: "Beej's Guide to Network Programming",
            mon_hoc: 'Lập trình mạng',
            pham_vi: 'cong_khai',
            mo_ta: 'Sách mở kinh điển về lập trình Socket TCP/UDP và kiến trúc Client-Server.',
            duong_dan: 'https://beej.us/guide/bgnet/',
            nguoi_chia_se: 'Nguyễn Duy Mạnh',
            luot_luu: 9,
            ngay_tao: 1734650000000
        },
        {
            id: 'tn6',
            tieu_de: 'JavaScript.info — Hướng dẫn JS hiện đại & DOM',
            mon_hoc: 'JavaScript & DOM',
            pham_vi: 'cong_khai',
            mo_ta: 'Tài liệu tự học JavaScript từ cơ bản đến thao tác DOM, Event và localStorage.',
            duong_dan: 'https://javascript.info/',
            nguoi_chia_se: 'Phạm Hoài Nam',
            luot_luu: 16,
            ngay_tao: 1734600000000
        },
        {
            id: 'tn7',
            tieu_de: 'W3Schools — Thực hành SQL & Cơ sở dữ liệu',
            mon_hoc: 'Cơ sở dữ liệu',
            pham_vi: 'cong_khai',
            mo_ta: 'Tra cứu nhanh câu lệnh SELECT, JOIN, GROUP BY kèm ví dụ chạy trực tuyến.',
            duong_dan: 'https://www.w3schools.com/sql/',
            nguoi_chia_se: 'Quản Trị Viên',
            luot_luu: 12,
            ngay_tao: 1734550000000
        }
    ]
};

const NHAN_PHAM_VI = {
    cong_khai: 'Công khai',
    ban_be: 'Chỉ bạn bè',
    rieng_tu: 'Riêng tư'
};

const el = id => document.getElementById(id);

function docJSON(key, macDinh) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        if (data !== null) return data;
    } catch (_) {}
    return macDinh;
}

function luuJSON(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function docTaiNguyen() {
    const raw = docJSON('ds_tai_nguyen', null);
    const conPlaceholder = Array.isArray(raw) && raw.some(tn => tn.duong_dan === 'docs/giao_trinh_lap_trinh_mang.pdf');
    if (Array.isArray(raw) && raw.length > 0 && raw[0].duong_dan && !conPlaceholder) return raw;
    const macDinh = [...DU_LIEU_MAC_DINH.ds_tai_nguyen];
    luuJSON('ds_tai_nguyen', macDinh);
    return macDinh;
}

function escapeHTML(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function veBieuDo(mucThongKe) {
    const canvas = el('canvas_dashboard');
    if (!canvas || !canvas.getContext) return;

    canvas.width = 760;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const leTrai = 45, leDuoi = 40, leTren = 35;
    const chieuCaoVe = canvas.height - leTren - leDuoi;
    const maxVal = Math.max(...mucThongKe.map(m => m.gia_tri), 5);
    const buocNgang = (canvas.width - leTrai - 20) / mucThongKe.length;
    const rongCot = Math.min(54, buocNgang * 0.55);

    ctx.strokeStyle = '#ced4da';
    ctx.beginPath();
    ctx.moveTo(leTrai, canvas.height - leDuoi);
    ctx.lineTo(canvas.width - 15, canvas.height - leDuoi);
    ctx.stroke();

    ctx.textAlign = 'center';
    mucThongKe.forEach((muc, i) => {
        const caoCot = (muc.gia_tri / maxVal) * chieuCaoVe;
        const x = leTrai + i * buocNgang + (buocNgang - rongCot) / 2;
        const y = canvas.height - leDuoi - caoCot;

        ctx.fillStyle = muc.mau;
        ctx.fillRect(x, y, rongCot, caoCot);

        ctx.fillStyle = '#212529';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(muc.gia_tri, x + rongCot / 2, y - 8);

        ctx.font = '12px sans-serif';
        ctx.fillText(muc.nhan, x + rongCot / 2, canvas.height - 16);
    });

    const chuThich = el('chu_thich_dashboard');
    if (chuThich) {
        chuThich.innerHTML = mucThongKe.map(m => `
            <span>
                <span style="display:inline-block;width:12px;height:12px;background:${m.mau};border-radius:3px;margin-right:5px;vertical-align:middle;"></span>
                ${escapeHTML(m.nhan)}: <strong>${m.gia_tri}</strong>
            </span>
        `).join('');
    }
}

function khoiTaoDashboard() {
    const dsNd = docJSON('ds_nd', DU_LIEU_MAC_DINH.ds_nd);
    const dsBv = docJSON('ds_bai_viet', DU_LIEU_MAC_DINH.ds_bai_viet);
    const dsTn = docTaiNguyen();
    const tuongTacMau = docJSON('tuong_tac_bv_mau', { thich: 0 });

    const tongThich = dsBv.reduce((s, bv) => s + (bv.luot_thich || 0), 0) + (tuongTacMau.thich || 0);
    const tongBinhLuan = dsBv.reduce((s, bv) => s + (Array.isArray(bv.binh_luan) ? bv.binh_luan.length : (bv.binh_luan || 0)), 0);
    const tongLuu = dsTn.reduce((s, tn) => s + (tn.luot_luu || 0), 0);

    const mucThongKe = [
        { id: 'db_thanh_vien', nhan: 'Thành viên', gia_tri: dsNd.length, mau: '#228be6' },
        { id: 'db_bai_viet', nhan: 'Bài viết', gia_tri: dsBv.length, mau: '#0ca678' },
        { id: 'db_luot_thich', nhan: 'Lượt thích', gia_tri: tongThich, mau: '#1971c2' },
        { id: 'db_binh_luan', nhan: 'Bình luận', gia_tri: tongBinhLuan, mau: '#e67700' },
        { id: 'db_tai_nguyen', nhan: 'Tài nguyên', gia_tri: dsTn.length, mau: '#7048e8' },
        { id: 'db_luot_luu', nhan: 'Lượt lưu', gia_tri: tongLuu, mau: '#0b7285' }
    ];

    mucThongKe.forEach(m => {
        const node = el(m.id);
        if (node) node.textContent = m.gia_tri;
    });

    veBieuDo(mucThongKe);

    const ulTop = el('ds_top_bai_viet');
    if (!ulTop) return;

    if (dsBv.length === 0) {
        ulTop.innerHTML = '<li style="padding:10px 0; color:#6c757d;">Chưa có bài thảo luận nào.</li>';
        return;
    }

    const topBv = [...dsBv]
        .sort((a, b) => (b.luot_thich || 0) - (a.luot_thich || 0))
        .slice(0, 5);

    ulTop.innerHTML = topBv.map((bv, idx) => `
        <li style="padding:10px 0; border-bottom:1px solid #dee2e6;">
            <strong>#${idx + 1}.</strong>
            <a href="chitiet_bv.html">${escapeHTML(bv.tieu_de)}</a>
            <span style="color:#6c757d; font-size:0.9rem;">
                — ${escapeHTML(bv.tac_gia || 'Thành viên')} (${bv.luot_thich || 0} thích)
            </span>
        </li>
    `).join('');
}

function khoiTaoResources() {
    const ndHienTai = docJSON('nd_hien_tai', null);
    const keyDaLuu = ndHienTai ? 'tn_da_luu_' + ndHienTai.id : 'tn_da_luu_khach';

    const khungDs = el('ds_tai_nguyen_khung');
    const oTim = el('tim_kiem_tn');
    const locMon = el('loc_mon_hoc');
    const locPhamVi = el('loc_pham_vi');
    const sapXep = el('sap_xep_tn');
    const locDaLuu = el('loc_da_luu');
    const khungForm = el('khung_form_tn');
    const formThem = el('form_them_tn');

    let dsTn = docTaiNguyen();
    let dsDaLuu = docJSON(keyDaLuu, []);

    const duongDanAnToan = url => /^(https?:\/\/|docs\/)/i.test(String(url || '').trim()) ? url.trim() : '#';

    function render() {
        const tuKhoa = oTim.value.trim().toLowerCase();
        const mon = locMon.value;
        const pv = locPhamVi.value;
        const chiDaLuu = Boolean(locDaLuu && locDaLuu.checked);

        const ketQua = dsTn.filter(tn => {
            const khopTuKhoa = !tuKhoa ||
                tn.tieu_de.toLowerCase().includes(tuKhoa) ||
                (tn.mo_ta || '').toLowerCase().includes(tuKhoa);
            const khopMon = mon === 'all' || tn.mon_hoc === mon;
            const khopPv = pv === 'all' || (tn.pham_vi || 'cong_khai') === pv;
            const khopLuu = !chiDaLuu || dsDaLuu.includes(tn.id);
            return khopTuKhoa && khopMon && khopPv && khopLuu;
        });

        if (sapXep.value === 'ten_az') {
            ketQua.sort((a, b) => a.tieu_de.localeCompare(b.tieu_de, 'vi'));
        } else if (sapXep.value === 'luu_nhieu') {
            ketQua.sort((a, b) => (b.luot_luu || 0) - (a.luot_luu || 0));
        } else {
            ketQua.sort((a, b) => (b.ngay_tao || 0) - (a.ngay_tao || 0));
        }

        if (ketQua.length === 0) {
            khungDs.innerHTML = '<section class="the_khoi"><p>Không tìm thấy tài liệu phù hợp.</p></section>';
            return;
        }

        khungDs.innerHTML = ketQua.map(tn => {
            const daLuu = dsDaLuu.includes(tn.id);
            const nhanPv = NHAN_PHAM_VI[tn.pham_vi] || 'Công khai';
            return `
                <article class="the_khoi">
                    <h3>${escapeHTML(tn.tieu_de)}</h3>
                    <p style="font-size:0.9rem; color:#6c757d; margin:4px 0;">
                        Môn: <strong>${escapeHTML(tn.mon_hoc)}</strong> ·
                        Phạm vi: ${escapeHTML(nhanPv)} ·
                        Chia sẻ bởi: ${escapeHTML(tn.nguoi_chia_se || 'Thành viên')}
                    </p>
                    <p style="margin-bottom:10px;">${escapeHTML(tn.mo_ta || '')}</p>
                    <div class="cum_tuong_tac">
                        <a href="${escapeHTML(duongDanAnToan(tn.duong_dan))}" target="_blank" rel="noopener" class="nut nut_chinh">Mở tài liệu</a>
                        <button type="button" class="nut" data-luu="${escapeHTML(tn.id)}">
                            ${daLuu ? 'Đã lưu' : 'Lưu tài liệu'} (${tn.luot_luu || 0})
                        </button>
                    </div>
                </article>
            `;
        }).join('');
    }

    [oTim, locMon, locPhamVi, sapXep, locDaLuu].forEach(node => {
        if (!node) return;
        node.addEventListener(node.tagName === 'INPUT' && node.type === 'text' ? 'input' : 'change', render);
    });

    khungDs.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-luu]');
        if (!btn) return;
        if (!ndHienTai) {
            alert('Vui lòng đăng nhập để lưu tài liệu!');
            return;
        }

        const id = btn.dataset.luu;
        const tn = dsTn.find(item => item.id === id);
        if (!tn) return;

        const viTri = dsDaLuu.indexOf(id);
        if (viTri === -1) {
            dsDaLuu.push(id);
            tn.luot_luu = (tn.luot_luu || 0) + 1;
        } else {
            dsDaLuu.splice(viTri, 1);
            tn.luot_luu = Math.max(0, (tn.luot_luu || 1) - 1);
        }
        luuJSON(keyDaLuu, dsDaLuu);
        luuJSON('ds_tai_nguyen', dsTn);
        render();
    });

    const btnMoForm = el('btn_mo_form_tn');
    const btnHuyForm = el('btn_huy_form_tn');
    if (btnMoForm && khungForm) btnMoForm.onclick = () => khungForm.classList.toggle('an');
    if (btnHuyForm && khungForm) btnHuyForm.onclick = () => khungForm.classList.add('an');

    if (formThem) {
        formThem.onsubmit = function (e) {
            e.preventDefault();
            dsTn.unshift({
                id: 'tn' + Date.now(),
                tieu_de: el('tn_tieu_de').value.trim(),
                mon_hoc: el('tn_mon_hoc').value,
                pham_vi: el('tn_pham_vi').value,
                duong_dan: el('tn_link').value.trim(),
                mo_ta: el('tn_mo_ta').value.trim(),
                nguoi_chia_se: ndHienTai ? ndHienTai.ho_ten : 'Thành viên',
                luot_luu: 0,
                ngay_tao: Date.now()
            });
            luuJSON('ds_tai_nguyen', dsTn);
            formThem.reset();
            khungForm.classList.add('an');
            render();
        };
    }

    render();
}

document.addEventListener('DOMContentLoaded', function () {
    if (el('canvas_dashboard')) khoiTaoDashboard();
    if (el('ds_tai_nguyen_khung')) khoiTaoResources();
});
