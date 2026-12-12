// 1. Khởi tạo dữ liệu bài viết mẫu nếu localStorage chưa có 'ds_bv'
let ds_bv = JSON.parse(localStorage.getItem('ds_bv'));
if (!ds_bv || ds_bv.length === 0) {
    ds_bv = [
        {
            id: 'bv1',
            ma_tg: 'u1',
            ten_tg: 'Nguyễn Duy Mạnh',
            tieu_de: 'Chia sẻ tài liệu ôn tập môn Lập trình mạng',
            noi_dung: 'Mình tổng hợp một số kiến thức cơ bản về giao thức HTTP, Socket và cách xử lý dữ liệu phía Client bằng JavaScript thuần để mọi người cùng thảo luận.',
            pham_vi: 'public',
            link_media: '',
            thich: [],
            khong_thich: [],
            binh_luan: []
        },
        {
            id: 'bv2',
            ma_tg: 'u1',
            ten_tg: 'Nguyễn Duy Mạnh',
            tieu_de: '[Bạn bè] Lịch họp nhóm rà soát giao diện & localStorage',
            noi_dung: 'Bài viết này để ở chế độ Bạn bè (friends). Chỉ những tài khoản đã kết bạn với tác giả mới có thể xem được trên bảng tin.',
            pham_vi: 'friends',
            link_media: '',
            thich: [],
            khong_thich: [],
            binh_luan: []
        }
    ];
    localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
}

const nhan_pham_vi = {
    public: 'Công khai',
    friends: 'Bạn bè',
    only_me: 'Chỉ mình tôi'
};

// Hàm chống chèn mã HTML (XSS) đơn giản khi hiển thị dữ liệu người dùng nhập
function tranh_xss(chuoi) {
    if (!chuoi) return '';
    return String(chuoi)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// 2. Kiểm tra quyền xem bài viết theo phạm vi (Công khai / Bạn bè / Chỉ mình tôi)
function co_quyen_xem(bv) {
    if (bv.pham_vi === 'public') return true;
    if (!nd_hien_tai) return false; // Khách thăm chỉ xem được bài Công khai
    if (bv.ma_tg === nd_hien_tai.id) return true; // Tác giả luôn xem được bài của mình

    if (bv.pham_vi === 'friends') {
        const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
        const tac_gia = ds_nd.find(u => u.id === bv.ma_tg);
        const nguoi_xem = ds_nd.find(u => u.id === nd_hien_tai.id) || nd_hien_tai;

        const ban_cua_tg = tac_gia && Array.isArray(tac_gia.ban_be) && tac_gia.ban_be.includes(nd_hien_tai.id);
        const ban_cua_nx = nguoi_xem && Array.isArray(nguoi_xem.ban_be) && nguoi_xem.ban_be.includes(bv.ma_tg);
        return ban_cua_tg || ban_cua_nx;
    }

    return false; // Trường hợp only_me của người khác
}

// Lấy tên tác giả mới nhất từ ds_nd (nếu tác giả vừa đổi tên ở profile)
function lay_ten_tac_gia(ma_tg, ten_mac_dinh) {
    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
    const nd = ds_nd.find(u => u.id === ma_tg);
    return nd ? nd.ho_ten : ten_mac_dinh;
}

// Đếm tổng bình luận (gồm cả phản hồi con)
function dem_binh_luan(bv) {
    const ds_bl = bv.binh_luan || [];
    let tong = ds_bl.length;
    ds_bl.forEach(bl => {
        tong += (bl.phan_hoi ? bl.phan_hoi.length : 0);
    });
    return tong;
}

// Tính điểm đánh giá (Thích - Không thích) và tổng lượt tương tác của bài viết
function tinh_diem_bv(bv) {
    const so_like = Array.isArray(bv.thich) ? bv.thich.length : 0;
    const so_dislike = Array.isArray(bv.khong_thich) ? bv.khong_thich.length : 0;
    return so_like - so_dislike;
}

function tinh_tuong_tac_bv(bv) {
    const so_like = Array.isArray(bv.thich) ? bv.thich.length : 0;
    const so_dislike = Array.isArray(bv.khong_thich) ? bv.khong_thich.length : 0;
    return so_like + so_dislike + dem_binh_luan(bv);
}

// 3. Hiển thị danh sách bài thảo luận ra màn hình
function hien_thi_ds_bai_viet() {
    ds_bv = JSON.parse(localStorage.getItem('ds_bv')) || [];
    const tu_khoa = document.getElementById('tim_kiem_bv').value.trim().toLowerCase();
    const pham_vi_chon = document.getElementById('loc_pham_vi').value;
    const o_sap_xep = document.getElementById('sap_xep_bv');
    const kieu_sap_xep = o_sap_xep ? o_sap_xep.value : 'moi_nhat';
    const khung_ds = document.getElementById('ds_bai_viet');

    const ds_loc = ds_bv.filter(bv => {
        if (!co_quyen_xem(bv)) return false;
        if (pham_vi_chon !== 'all' && bv.pham_vi !== pham_vi_chon) return false;
        if (tu_khoa && !bv.tieu_de.toLowerCase().includes(tu_khoa)) return false;
        return true;
    });

    if (kieu_sap_xep === 'diem_cao') {
        ds_loc.sort((a, b) => {
            const hieu_diem = tinh_diem_bv(b) - tinh_diem_bv(a);
            if (hieu_diem !== 0) return hieu_diem;
            const hieu_like = (b.thich ? b.thich.length : 0) - (a.thich ? a.thich.length : 0);
            if (hieu_like !== 0) return hieu_like;
            return dem_binh_luan(b) - dem_binh_luan(a);
        });
    } else if (kieu_sap_xep === 'tuong_tac') {
        ds_loc.sort((a, b) => {
            const hieu_tt = tinh_tuong_tac_bv(b) - tinh_tuong_tac_bv(a);
            if (hieu_tt !== 0) return hieu_tt;
            return tinh_diem_bv(b) - tinh_diem_bv(a);
        });
    }

    if (ds_loc.length === 0) {
        khung_ds.innerHTML = '<div class="the_khoi"><p>Không tìm thấy bài thảo luận nào phù hợp.</p></div>';
        return;
    }

    khung_ds.innerHTML = ds_loc.map(bv => {
        const ten_tg = lay_ten_tac_gia(bv.ma_tg, bv.ten_tg);
        const so_like = bv.thich ? bv.thich.length : 0;
        const so_dislike = bv.khong_thich ? bv.khong_thich.length : 0;
        const so_bl = dem_binh_luan(bv);
        const diem = so_like - so_dislike;
        const tong_tt = so_like + so_dislike + so_bl;

        return `
            <article class="the_khoi">
                <div class="hang_ngang" style="margin-bottom: 8px;">
                    <h2 style="font-size: 1.2rem;">
                        <a href="#" onclick="xem_chi_tiet('${bv.id}'); return false;" style="color: var(--mau_chinh); text-decoration: none;">
                            ${tranh_xss(bv.tieu_de)}
                        </a>
                    </h2>
                    <span style="font-size: 0.85rem; color: #6c757d; border: 1px solid var(--vien); padding: 2px 8px; border-radius: 4px;">
                        ${nhan_pham_vi[bv.pham_vi] || 'Công khai'}
                    </span>
                </div>

                <p style="font-size: 0.9rem; color: #6c757d; margin-bottom: 10px;">
                    Đăng bởi: <strong>${tranh_xss(ten_tg)}</strong>
                </p>

                <p style="margin-bottom: 14px;">${tranh_xss(bv.noi_dung)}</p>

                <div class="hang_ngang" style="border-top: 1px solid var(--vien); padding-top: 10px;">
                    <span style="font-size: 0.9rem; color: #495057;">
                        Điểm: <strong style="color: ${diem >= 0 ? '#2e7d32' : '#dc3545'};">${diem}</strong> |
                        Tương tác: <strong>${tong_tt}</strong>
                        <span style="color: #6c757d;">(Thích: ${so_like} · Không thích: ${so_dislike} · Bình luận: ${so_bl})</span>
                    </span>
                    <div style="display: flex; gap: 8px;">
                        ${nd_hien_tai ? `<button type="button" class="nut nut_phu" onclick="bao_cao_bai_viet('${bv.id}')">Báo cáo</button>` : ''}
                        <button type="button" class="nut nut_chinh" onclick="xem_chi_tiet('${bv.id}')">Xem chi tiết</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

// 4. Lưu id bài viết vào localStorage và chuyển sang trang chi tiết
function xem_chi_tiet(id_bv) {
    localStorage.setItem('id_bv_xem', id_bv);
    window.location.href = 'chitiet_bv.html?id=' + encodeURIComponent(id_bv);
}

// 5. Gửi báo cáo bài viết vi phạm (lưu vào ds_bao_cao cho Kiểm duyệt viên xử lý)
function bao_cao_bai_viet(id_bv) {
    if (!nd_hien_tai) {
        alert('Vui lòng đăng nhập để báo cáo nội dung!');
        return;
    }
    const bv = ds_bv.find(item => item.id === id_bv);
    if (!bv) return;

    const ly_do = prompt('Nhập lý do báo cáo bài viết "' + bv.tieu_de + '":', 'Nội dung không phù hợp / Spam');
    if (ly_do === null || !ly_do.trim()) return;

    const ds_bao_cao = JSON.parse(localStorage.getItem('ds_bao_cao')) || [];
    ds_bao_cao.unshift({
        id: 'bc' + Date.now(),
        loai: 'bai_viet',
        id_doi_tuong: bv.id,
        tieu_de_doi_tuong: bv.tieu_de,
        nguoi_bao_cao: nd_hien_tai.ho_ten,
        ly_do: ly_do.trim()
    });
    localStorage.setItem('ds_bao_cao', JSON.stringify(ds_bao_cao));
    alert('Đã gửi báo cáo tới Kiểm duyệt viên!');
}

document.getElementById('tim_kiem_bv').oninput = hien_thi_ds_bai_viet;
document.getElementById('loc_pham_vi').onchange = hien_thi_ds_bai_viet;
const o_sap_xep_sk = document.getElementById('sap_xep_bv');
if (o_sap_xep_sk) o_sap_xep_sk.onchange = hien_thi_ds_bai_viet;

hien_thi_ds_bai_viet();
