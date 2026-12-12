// Đảm bảo có sẵn tài khoản kiểm duyệt hoainam trong ds_nd nếu chưa có
let ds_nd_init = JSON.parse(localStorage.getItem('ds_nd')) || [
    { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
    { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' },
    { id: 'u3', ho_ten: 'Hoài Nam', tk: 'hoainam', mk: '123456', vai_tro: 'mod' }
];
if (!ds_nd_init.some(u => u.tk === 'hoainam')) {
    ds_nd_init.push({ id: 'u3', ho_ten: 'Hoài Nam', tk: 'hoainam', mk: '123456', vai_tro: 'mod' });
}
localStorage.setItem('ds_nd', JSON.stringify(ds_nd_init));

// 1. Khởi tạo dữ liệu bài viết mẫu nếu localStorage chưa có 'ds_bv'
let ds_bv = JSON.parse(localStorage.getItem('ds_bv'));
const bv_mau_nam = [
    {
        id: 'bv3',
        ma_tg: 'u3',
        ten_tg: 'Hoài Nam',
        tieu_de: 'Chia sẻ hình ảnh mẫu bố cục Grid & Flexbox cho trang Web',
        noi_dung: 'Bài viết mẫu do tài khoản kiểm duyệt Hoài Nam đăng kèm hình ảnh minh họa code giao diện để kiểm thử hiển thị ảnh trên bảng tin và trang chi tiết.',
        pham_vi: 'public',
        link_media: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=70',
        thich: [],
        khong_thich: [],
        binh_luan: []
    },
    {
        id: 'bv4',
        ma_tg: 'u3',
        ten_tg: 'Hoài Nam',
        tieu_de: 'Video MP4 mẫu kiểm thử phát trực tiếp trên bài thảo luận',
        noi_dung: 'Video MP4 mẫu do tài khoản kiểm duyệt Hoài Nam đăng để kiểm thử trình phát video HTML5 ngay trên bài thảo luận.',
        pham_vi: 'public',
        link_media: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thich: [],
        khong_thich: [],
        binh_luan: []
    }
];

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
        },
        ...bv_mau_nam
    ];
    localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
    localStorage.setItem('da_seed_bv_nam_v1', '1');
} else if (!localStorage.getItem('da_seed_bv_nam_v1')) {
    bv_mau_nam.forEach(mau => {
        if (!ds_bv.some(b => b.id === mau.id)) ds_bv.push(mau);
    });
    localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
    localStorage.setItem('da_seed_bv_nam_v1', '1');
}

const nhan_pham_vi = {
    public: 'Công khai',
    friends: 'Bạn bè',
    only_me: 'Chỉ mình tôi'
};

function tranh_xss(chuoi) {
    if (!chuoi) return '';
    return String(chuoi)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Ô thông báo nổi thay cho alert() mặc định
function hien_thong_bao_idx(noi_dung, la_loi) {
    const cu = document.getElementById('nen_tb_idx');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_tb_idx';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_thong_bao_noi ${la_loi ? 'loi' : ''}">
            <button type="button" id="dong_tb_idx" class="nut_dong_tb" title="Đóng">×</button>
            <p>${tranh_xss(noi_dung)}</p>
        </div>
    `;
    document.body.appendChild(nen);

    const dong = () => nen.remove();
    document.getElementById('dong_tb_idx').onclick = dong;
    nen.onclick = e => { if (e.target === nen) dong(); };
}

// 2. Kiểm tra quyền xem bài viết theo phạm vi
function co_quyen_xem(bv) {
    if (bv.pham_vi === 'public') return true;
    if (!nd_hien_tai) return false;
    if (bv.ma_tg === nd_hien_tai.id) return true;

    if (bv.pham_vi === 'friends') {
        const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
        const tac_gia = ds_nd.find(u => u.id === bv.ma_tg);
        const nguoi_xem = ds_nd.find(u => u.id === nd_hien_tai.id) || nd_hien_tai;

        const ban_cua_tg = tac_gia && Array.isArray(tac_gia.ban_be) && tac_gia.ban_be.includes(nd_hien_tai.id);
        const ban_cua_nx = nguoi_xem && Array.isArray(nguoi_xem.ban_be) && nguoi_xem.ban_be.includes(bv.ma_tg);
        return ban_cua_tg || ban_cua_nx;
    }

    return false;
}

function lay_ten_tac_gia(ma_tg, ten_mac_dinh) {
    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
    const nd = ds_nd.find(u => u.id === ma_tg);
    return nd ? nd.ho_ten : ten_mac_dinh;
}

function dem_binh_luan(bv) {
    const ds_bl = bv.binh_luan || [];
    return ds_bl.reduce((tong, bl) => tong + 1 + (bl.phan_hoi ? bl.phan_hoi.length : 0), 0);
}

function tinh_diem_bv(bv) {
    return (bv.thich || []).length - (bv.khong_thich || []).length;
}

function tinh_tuong_tac_bv(bv) {
    return (bv.thich || []).length + (bv.khong_thich || []).length + dem_binh_luan(bv);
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
        ds_loc.sort((a, b) =>
            (tinh_diem_bv(b) - tinh_diem_bv(a)) ||
            ((b.thich || []).length - (a.thich || []).length) ||
            (dem_binh_luan(b) - dem_binh_luan(a))
        );
    } else if (kieu_sap_xep === 'tuong_tac') {
        ds_loc.sort((a, b) =>
            (tinh_tuong_tac_bv(b) - tinh_tuong_tac_bv(a)) ||
            (tinh_diem_bv(b) - tinh_diem_bv(a))
        );
    }

    if (ds_loc.length === 0) {
        khung_ds.innerHTML = '<div class="the_khoi"><p>Không tìm thấy bài thảo luận nào phù hợp.</p></div>';
        return;
    }

    khung_ds.innerHTML = ds_loc.map(bv => {
        const ten_tg = lay_ten_tac_gia(bv.ma_tg, bv.ten_tg);
        const so_like = (bv.thich || []).length;
        const so_dislike = (bv.khong_thich || []).length;
        const so_bl = dem_binh_luan(bv);
        const diem = so_like - so_dislike;
        const tong_tt = so_like + so_dislike + so_bl;

        return `
            <article class="the_khoi">
                <div class="hang_ngang" style="margin-bottom: 8px;">
                    <h2 style="font-size: 1.2rem;">
                        <a href="#" onclick="xem_chi_tiet('${bv.id}'); return false;" style="color: #228be6; text-decoration: none;">
                            ${tranh_xss(bv.tieu_de)}
                        </a>
                    </h2>
                    <span style="font-size: 0.85rem; color: #6c757d; border: 1px solid #dee2e6; padding: 2px 8px; border-radius: 4px;">
                        ${nhan_pham_vi[bv.pham_vi] || 'Công khai'}
                    </span>
                </div>

                <p style="font-size: 0.9rem; color: #6c757d; margin-bottom: 10px;">
                    Đăng bởi: <strong>${tranh_xss(ten_tg)}</strong>
                    ${bv.link_media ? ' · <span style="color:#1971c2; font-weight:600;">[Đính kèm ảnh/video]</span>' : ''}
                </p>

                <p style="margin-bottom: 12px;">${tranh_xss(bv.noi_dung)}</p>

                ${bv.link_media ? (
                    bv.link_media.match(/\.(mp4|webm|ogg)(\?.*)?$/i)
                        ? `<div style="margin-bottom: 12px;"><video src="${tranh_xss(bv.link_media)}" controls style="max-width: 100%; max-height: 260px; border-radius: 6px; background: #000;"></video></div>`
                        : `<div style="margin-bottom: 12px;"><img src="${tranh_xss(bv.link_media)}" alt="${tranh_xss(bv.tieu_de)}" style="max-width: 100%; max-height: 260px; border-radius: 6px; object-fit: cover;"></div>`
                ) : ''}

                <div class="hang_ngang" style="border-top: 1px solid #dee2e6; padding-top: 10px;">
                    <span style="font-size: 0.9rem; color: #495057;">
                        Điểm: <strong style="color: ${diem >= 0 ? '#228be6' : '#dc3545'};">${diem}</strong> |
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

// 5. Gửi báo cáo bài viết vi phạm qua khung nhập nổi
function bao_cao_bai_viet(id_bv) {
    if (!nd_hien_tai) return hien_thong_bao_idx('Vui lòng đăng nhập để báo cáo nội dung!', true);
    const bv = ds_bv.find(item => item.id === id_bv);
    if (!bv) return;

    mo_khung_bao_cao(ly_do => {
        const ds_bao_cao = JSON.parse(localStorage.getItem('ds_bao_cao')) || [];
        ds_bao_cao.unshift({
            id: 'bc' + Date.now(),
            loai: 'bai_viet',
            id_doi_tuong: bv.id,
            tieu_de_doi_tuong: bv.tieu_de,
            nguoi_bao_cao: nd_hien_tai.ho_ten,
            ly_do
        });
        localStorage.setItem('ds_bao_cao', JSON.stringify(ds_bao_cao));
        hien_thong_bao_idx('Đã gửi báo cáo tới Kiểm duyệt viên!');
    });
}

document.getElementById('tim_kiem_bv').oninput = hien_thi_ds_bai_viet;
document.getElementById('loc_pham_vi').onchange = hien_thi_ds_bai_viet;
const o_sap_xep_sk = document.getElementById('sap_xep_bv');
if (o_sap_xep_sk) o_sap_xep_sk.onchange = hien_thi_ds_bai_viet;

hien_thi_ds_bai_viet();