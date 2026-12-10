// 1. Khởi tạo khóa 'ds_tai_nguyen' trong localStorage nếu chưa có dữ liệu mẫu
let ds_tai_nguyen = JSON.parse(localStorage.getItem('ds_tai_nguyen'));
if (!ds_tai_nguyen || ds_tai_nguyen.length === 0) {
    ds_tai_nguyen = [
        {
            id: 'tn1',
            tieu_de: 'Giáo trình HTML5 & CSS3 Cơ bản đến Responsive',
            mon_hoc: 'HTML & CSS',
            mo_ta: 'Tổng hợp thẻ HTML ngữ nghĩa, Form, bảng và cách chia bố cục Flexbox, Grid responsive cho màn hình điện thoại.',
            link: 'https://developer.mozilla.org/vi/docs/Learn_web_development',
            ma_tg: 'u1',
            ten_tg: 'Nguyễn Duy Mạnh',
            luu_boi: []
        },
        {
            id: 'tn2',
            tieu_de: 'Hướng dẫn thao tác DOM, Event và LocalStorage bằng JS thuần',
            mon_hoc: 'JavaScript & DOM',
            mo_ta: 'Tài liệu thực hành xử lý sự kiện Form, lưu trữ JSON vào localStorage và hiển thị dữ liệu động lên trang web.',
            link: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage',
            ma_tg: 'u1',
            ten_tg: 'Nguyễn Duy Mạnh',
            luu_boi: []
        },
        {
            id: 'tn3',
            tieu_de: 'Slide tổng quan Giao thức HTTP & Kiến trúc Web Client-Server',
            mon_hoc: 'Lập trình mạng',
            mo_ta: 'Tài liệu ôn tập lý thuyết mô hình Request/Response, phương thức GET/POST và các mã trạng thái HTTP.',
            link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
            ma_tg: 'u2',
            ten_tg: 'Quản Trị Viên',
            luu_boi: []
        }
    ];
    localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
}

function tranh_xss_tn(chuoi) {
    if (!chuoi) return '';
    return String(chuoi)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// 2. Hiển thị danh sách tài nguyên theo bộ lọc tìm kiếm, môn học và sắp xếp
function hien_thi_tai_nguyen() {
    ds_tai_nguyen = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];
    const tu_khoa = document.getElementById('tim_kiem_tn').value.trim().toLowerCase();
    const mon_chon = document.getElementById('loc_mon_hoc').value;
    const sap_xep = document.getElementById('sap_xep_tn').value;
    const khung = document.getElementById('ds_tai_nguyen_khung');

    let ds_loc = ds_tai_nguyen.filter(tn => {
        if (mon_chon !== 'all' && tn.mon_hoc !== mon_chon) return false;
        if (tu_khoa) {
            const khop_td = tn.tieu_de.toLowerCase().includes(tu_khoa);
            const khop_mt = tn.mo_ta.toLowerCase().includes(tu_khoa);
            if (!khop_td && !khop_mt) return false;
        }
        return true;
    });

    if (sap_xep === 'ten_az') {
        ds_loc.sort((a, b) => a.tieu_de.localeCompare(b.tieu_de, 'vi'));
    } else if (sap_xep === 'luu_nhieu') {
        ds_loc.sort((a, b) => (b.luu_boi ? b.luu_boi.length : 0) - (a.luu_boi ? a.luu_boi.length : 0));
    }

    if (ds_loc.length === 0) {
        khung.innerHTML = '<div class="the_khoi"><p>Không có tài liệu nào khớp với điều kiện tìm kiếm.</p></div>';
        return;
    }

    khung.innerHTML = ds_loc.map(tn => {
        const ds_luu = tn.luu_boi || [];
        const da_luu = nd_hien_tai && ds_luu.includes(nd_hien_tai.id);
        const la_tac_gia = nd_hien_tai && nd_hien_tai.id === tn.ma_tg;

        return `
            <article class="the_khoi">
                <div class="hang_ngang" style="margin-bottom: 8px;">
                    <h2 style="font-size: 1.15rem;">${tranh_xss_tn(tn.tieu_de)}</h2>
                    <span style="font-size: 0.85rem; color: var(--mau_chinh); font-weight: 600; border: 1px solid var(--vien); padding: 2px 8px; border-radius: 4px;">
                        ${tranh_xss_tn(tn.mon_hoc)}
                    </span>
                </div>

                <p style="font-size: 0.9rem; color: #6c757d; margin-bottom: 8px;">
                    Chia sẻ bởi: <strong>${tranh_xss_tn(tn.ten_tg)}</strong> | Lượt lưu: <strong>${ds_luu.length}</strong>
                </p>

                <p style="margin-bottom: 12px;">${tranh_xss_tn(tn.mo_ta)}</p>

                <div class="hang_ngang" style="border-top: 1px solid var(--vien); padding-top: 10px;">
                    <a href="${tranh_xss_tn(tn.link)}" target="_blank" rel="noopener noreferrer" class="nut nut_chinh">
                        Mở / Tải tài liệu
                    </a>
                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                        ${nd_hien_tai ? `
                            <button type="button" class="nut ${da_luu ? 'nut_chinh' : 'nut_phu'}" onclick="luu_tai_nguyen('${tn.id}')">
                                ${da_luu ? 'Đã lưu' : 'Lưu tài liệu'}
                            </button>
                            <button type="button" class="nut nut_phu" onclick="bao_cao_tai_nguyen('${tn.id}')">Báo cáo</button>
                        ` : ''}
                        ${la_tac_gia ? `
                            <button type="button" class="nut nut_chon_do" onclick="xoa_tai_nguyen('${tn.id}')">Xóa</button>
                        ` : ''}
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

// 3. Mở / Đóng và Lưu form chia sẻ tài liệu mới (chỉ Thành viên)
const btn_mo_form_tn = document.getElementById('btn_mo_form_tn');
const khung_form_tn = document.getElementById('khung_form_tn');

if (btn_mo_form_tn) {
    btn_mo_form_tn.onclick = function () {
        if (!nd_hien_tai) {
            alert('Vui lòng đăng nhập để chia sẻ tài liệu!');
            return;
        }
        khung_form_tn.classList.remove('an');
    };
}

document.getElementById('btn_huy_tn').onclick = function () {
    khung_form_tn.classList.add('an');
};

document.getElementById('form_tn').onsubmit = function (e) {
    e.preventDefault();
    if (!nd_hien_tai) {
        alert('Vui lòng đăng nhập để chia sẻ tài liệu!');
        return;
    }

    const tn_moi = {
        id: 'tn' + Date.now(),
        tieu_de: document.getElementById('tn_tieu_de').value.trim(),
        mon_hoc: document.getElementById('tn_mon_hoc').value,
        mo_ta: document.getElementById('tn_mo_ta').value.trim(),
        link: document.getElementById('tn_link').value.trim(),
        ma_tg: nd_hien_tai.id,
        ten_tg: nd_hien_tai.ho_ten,
        luu_boi: []
    };

    ds_tai_nguyen.unshift(tn_moi);
    localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
    document.getElementById('form_tn').reset();
    khung_form_tn.classList.add('an');
    hien_thi_tai_nguyen();
};

// 4. Lưu / Bỏ lưu tài liệu
function luu_tai_nguyen(id_tn) {
    if (!nd_hien_tai) return;
    const tn = ds_tai_nguyen.find(item => item.id === id_tn);
    if (!tn) return;
    if (!tn.luu_boi) tn.luu_boi = [];

    const vt = tn.luu_boi.indexOf(nd_hien_tai.id);
    if (vt > -1) tn.luu_boi.splice(vt, 1);
    else tn.luu_boi.push(nd_hien_tai.id);

    localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
    hien_thi_tai_nguyen();
}

// 5. Xóa tài liệu của chính mình
function xoa_tai_nguyen(id_tn) {
    if (!confirm('Bạn có chắc muốn xóa tài liệu này không?')) return;
    ds_tai_nguyen = ds_tai_nguyen.filter(item => !(item.id === id_tn && item.ma_tg === nd_hien_tai.id));
    localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
    hien_thi_tai_nguyen();
}

// 6. Báo cáo tài liệu không phù hợp
function bao_cao_tai_nguyen(id_tn) {
    if (!nd_hien_tai) return;
    const tn = ds_tai_nguyen.find(item => item.id === id_tn);
    if (!tn) return;

    const ly_do = prompt('Nhập lý do báo cáo tài liệu "' + tn.tieu_de + '":', 'Link hỏng hoặc nội dung không phù hợp');
    if (ly_do === null || !ly_do.trim()) return;

    const ds_bao_cao = JSON.parse(localStorage.getItem('ds_bao_cao')) || [];
    ds_bao_cao.unshift({
        id: 'bc' + Date.now(),
        loai: 'tai_nguyen',
        id_doi_tuong: tn.id,
        tieu_de_doi_tuong: tn.tieu_de,
        nguoi_bao_cao: nd_hien_tai.ho_ten,
        ly_do: ly_do.trim()
    });
    localStorage.setItem('ds_bao_cao', JSON.stringify(ds_bao_cao));
    alert('Đã gửi báo cáo tới Kiểm duyệt viên!');
}

document.getElementById('tim_kiem_tn').oninput = hien_thi_tai_nguyen;
document.getElementById('loc_mon_hoc').onchange = hien_thi_tai_nguyen;
document.getElementById('sap_xep_tn').onchange = hien_thi_tai_nguyen;

hien_thi_tai_nguyen();
