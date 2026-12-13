// 1. Khởi tạo khóa 'ds_tai_nguyen' trong localStorage nếu chưa có dữ liệu mẫu
let ds_tai_nguyen = JSON.parse(localStorage.getItem('ds_tai_nguyen'));
const tn_mau_nam = [
    {
        id: 'tn4',
        tieu_de: 'Hình ảnh minh họa không gian Code & Chia bố cục Web (Mẫu)',
        mon_hoc: 'HTML & CSS',
        pham_vi: 'cong_khai',
        loai: 'anh',
        mo_ta: 'Tài liệu dạng hình ảnh mẫu — nhấn trực tiếp vào ảnh hoặc nút Xem để phóng to và mở tab mới.',
        link: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=75',
        link_media: '',
        ma_tg: 'u3',
        ten_tg: 'Hoài Nam',
        luu_boi: []
    },
    {
        id: 'tn5',
        tieu_de: 'Video minh họa phát trực tiếp MP4 trên trình duyệt (Mẫu)',
        mon_hoc: 'Lập trình mạng',
        pham_vi: 'cong_khai',
        loai: 'video',
        mo_ta: 'Tài liệu dạng video MP4 mẫu — phát trực tiếp bằng thẻ <video> HTML5 ngay trên trang và trong hộp thoại xem.',
        link: 'https://www.w3schools.com/html/mov_bbb.mp4',
        link_media: '',
        ma_tg: 'u3',
        ten_tg: 'Hoài Nam',
        luu_boi: []
    }
];

if (!ds_tai_nguyen || ds_tai_nguyen.length === 0) {
    ds_tai_nguyen = [
        {
            id: 'tn1',
            tieu_de: 'Giáo trình HTML5 & CSS3 Cơ bản đến Responsive',
            mon_hoc: 'HTML & CSS',
            pham_vi: 'cong_khai',
            loai: 'tai_lieu',
            mo_ta: 'Tổng hợp thẻ HTML ngữ nghĩa, Form, bảng và cách chia bố cục Flexbox, Grid responsive cho màn hình điện thoại.',
            link: 'https://developer.mozilla.org/vi/docs/Learn_web_development',
            link_media: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=70',
            ma_tg: 'u1',
            ten_tg: 'Nguyễn Duy Mạnh',
            luu_boi: []
        },
        {
            id: 'tn2',
            tieu_de: 'Hướng dẫn thao tác DOM, Event và LocalStorage bằng JS thuần',
            mon_hoc: 'JavaScript & DOM',
            pham_vi: 'cong_khai',
            loai: 'tai_lieu',
            mo_ta: 'Tài liệu thực hành xử lý sự kiện Form, lưu trữ JSON vào localStorage và hiển thị dữ liệu động lên trang web.',
            link: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage',
            link_media: '',
            ma_tg: 'u1',
            ten_tg: 'Nguyễn Duy Mạnh',
            luu_boi: []
        },
        {
            id: 'tn3',
            tieu_de: 'Slide tổng quan Giao thức HTTP & Kiến trúc Web Client-Server',
            mon_hoc: 'Lập trình mạng',
            pham_vi: 'cong_khai',
            loai: 'tai_lieu',
            mo_ta: 'Tài liệu ôn tập lý thuyết mô hình Request/Response, phương thức GET/POST và các mã trạng thái HTTP.',
            link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
            link_media: '',
            ma_tg: 'u2',
            ten_tg: 'Quản Trị Viên',
            luu_boi: []
        },
        ...tn_mau_nam
    ];
    localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
    localStorage.setItem('da_seed_tn_nam_v1', '1');
} else if (!localStorage.getItem('da_seed_tn_nam_v1')) {
    tn_mau_nam.forEach(mau => {
        if (!ds_tai_nguyen.some(t => t.id === mau.id)) ds_tai_nguyen.push(mau);
    });
    localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
    localStorage.setItem('da_seed_tn_nam_v1', '1');
}

function tranh_xss_tn(chuoi) {
    if (!chuoi) return '';
    return String(chuoi)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Nhận diện loại đường dẫn (ảnh, video MP4, video YouTube hoặc link web/tài liệu)
function nhan_dien_media(url, loai_chi_dinh) {
    if (!url) return { kieu: 'khong', url: '' };
    const link_sach = url.trim();

    // Link YouTube -> chuyển sang URL nhúng iframe
    if (link_sach.includes('youtube.com/watch?v=')) {
        const id_yt = link_sach.split('v=')[1].split('&')[0];
        return { kieu: 'youtube', url: 'https://www.youtube.com/embed/' + id_yt, goc: link_sach };
    }
    if (link_sach.includes('youtu.be/')) {
        const id_yt = link_sach.split('youtu.be/')[1].split('?')[0];
        return { kieu: 'youtube', url: 'https://www.youtube.com/embed/' + id_yt, goc: link_sach };
    }

    // Link video trực tiếp (.mp4, .webm, .ogg) hoặc người dùng chọn loại Video
    if (link_sach.match(/\.(mp4|webm|ogg)(\?.*)?$/i) || loai_chi_dinh === 'video') {
        return { kieu: 'video', url: link_sach, goc: link_sach };
    }

    // Link hình ảnh (.jpg, .png, .gif, .webp, .svg, hoặc domain ảnh phổ biến) hoặc người dùng chọn loại Hình ảnh
    if (
        link_sach.match(/\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i) ||
        link_sach.includes('images.unsplash.com') ||
        link_sach.includes('i.imgur.com') ||
        link_sach.startsWith('data:image/') ||
        loai_chi_dinh === 'anh'
    ) {
        return { kieu: 'anh', url: link_sach, goc: link_sach };
    }

    return { kieu: 'link', url: link_sach, goc: link_sach };
}

// Tạo đoạn HTML hiển thị xem trước ảnh hoặc video từ một đối tượng đã nhận diện
function tao_html_media(ket_qua, co_the_bam_mo, id_tn) {
    if (!ket_qua || ket_qua.kieu === 'khong' || ket_qua.kieu === 'link') return '';
    const url_an_toan = tranh_xss_tn(ket_qua.url);

    if (ket_qua.kieu === 'anh') {
        const su_kien = co_the_bam_mo ? `onclick="mo_xem_tai_nguyen('${id_tn}')"` : `onclick="window.open('${url_an_toan}', '_blank')"`;
        return `
            <div style="margin: 10px 0;">
                <img src="${url_an_toan}" alt="Hình ảnh tài liệu" ${su_kien}
                     style="max-width: 100%; max-height: ${co_the_bam_mo ? '220px' : '420px'}; border-radius: 6px; border: 1px solid #dee2e6; cursor: pointer; display: block;"
                     title="Nhấn vào ảnh để mở xem">
            </div>
        `;
    }

    if (ket_qua.kieu === 'video') {
        return `
            <div style="margin: 10px 0;">
                <video src="${url_an_toan}" controls preload="metadata"
                       style="width: 100%; max-height: ${co_the_bam_mo ? '240px' : '420px'}; border-radius: 6px; background: #000;"></video>
            </div>
        `;
    }

    if (ket_qua.kieu === 'youtube') {
        return `
            <div style="margin: 10px 0;">
                <iframe src="${url_an_toan}" allowfullscreen title="Video tài liệu"
                        style="width: 100%; height: ${co_the_bam_mo ? '240px' : '380px'}; border: none; border-radius: 6px;"></iframe>
            </div>
        `;
    }

    return '';
}

// Hàm kiểm tra quyền được phép xem tài liệu của người dùng hiện tại
function co_quyen_xem_tn(tn) {
    const quyen = tn.pham_vi || 'cong_khai';
    if (quyen === 'cong_khai') return true;
    if (!nd_hien_tai) return false;

    if (nd_hien_tai.id === tn.ma_tg || nd_hien_tai.vai_tro === 'mod' || nd_hien_tai.vai_tro === 'admin') return true;

    if (quyen === 'ban_be') {
        const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
        const tac_gia = ds_nd.find(u => u.id === tn.ma_tg);
        const nguoi_xem = ds_nd.find(u => u.id === nd_hien_tai.id);

        const la_ban_cua_tg = tac_gia && Array.isArray(tac_gia.ban_be) && tac_gia.ban_be.includes(nd_hien_tai.id);
        const tg_la_ban_toi = nguoi_xem && Array.isArray(nguoi_xem.ban_be) && nguoi_xem.ban_be.includes(tn.ma_tg);
        return Boolean(la_ban_cua_tg || tg_la_ban_toi);
    }

    return false;
}

// Tự động cập nhật danh sách môn học vào bộ lọc và ô gợi ý
function cap_nhat_bo_loc_mon() {
    const o_loc_mon = document.getElementById('loc_mon_hoc');
    const datalist_mon = document.getElementById('goi_y_mon_hoc');
    if (!o_loc_mon) return;

    const gia_tri_dang_chon = o_loc_mon.value;
    const ds_mac_dinh = ['Lập trình mạng', 'HTML & CSS', 'JavaScript & DOM', 'Cơ sở dữ liệu'];
    const tap_mon = new Set(ds_mac_dinh);

    ds_tai_nguyen.forEach(tn => {
        if (co_quyen_xem_tn(tn) && tn.mon_hoc && tn.mon_hoc.trim()) {
            tap_mon.add(tn.mon_hoc.trim());
        }
    });

    o_loc_mon.innerHTML = '<option value="all">Tất cả môn học</option>' +
        Array.from(tap_mon).map(mon => `<option value="${tranh_xss_tn(mon)}">${tranh_xss_tn(mon)}</option>`).join('');

    if (Array.from(tap_mon).includes(gia_tri_dang_chon)) {
        o_loc_mon.value = gia_tri_dang_chon;
    }

    if (datalist_mon) {
        datalist_mon.innerHTML = Array.from(tap_mon).map(mon => `<option value="${tranh_xss_tn(mon)}">`).join('');
    }
}

// 2. Hiển thị danh sách tài nguyên
function hien_thi_tai_nguyen() {
    ds_tai_nguyen = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];
    cap_nhat_bo_loc_mon();

    const tu_khoa = document.getElementById('tim_kiem_tn').value.trim().toLowerCase();
    const mon_chon = document.getElementById('loc_mon_hoc').value;
    const o_loc_pv = document.getElementById('loc_pham_vi');
    const pham_vi_chon = o_loc_pv ? o_loc_pv.value : 'all';
    const sap_xep = document.getElementById('sap_xep_tn').value;
    const o_da_luu = document.getElementById('loc_da_luu');
    const chi_da_luu = o_da_luu && o_da_luu.checked;
    const khung = document.getElementById('ds_tai_nguyen_khung');

    let ds_loc = ds_tai_nguyen.filter(tn => {
        if (!co_quyen_xem_tn(tn)) return false;

        const quyen_tn = tn.pham_vi || 'cong_khai';
        if (pham_vi_chon !== 'all' && quyen_tn !== pham_vi_chon) return false;
        if (mon_chon !== 'all' && tn.mon_hoc.trim() !== mon_chon) return false;
        if (chi_da_luu && (!nd_hien_tai || !(tn.luu_boi || []).includes(nd_hien_tai.id))) return false;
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
        khung.innerHTML = '<div class="the_khoi"><p>Không có tài liệu nào khớp với điều kiện tìm kiếm hoặc quyền truy cập của bạn.</p></div>';
        return;
    }

    khung.innerHTML = ds_loc.map(tn => {
        const ds_luu = tn.luu_boi || [];
        const da_luu = nd_hien_tai && ds_luu.includes(nd_hien_tai.id);
        const la_tac_gia = nd_hien_tai && nd_hien_tai.id === tn.ma_tg;
        const quyen_tn = tn.pham_vi || 'cong_khai';

        let nhan_pham_vi = 'Công khai';
        let mau_nhan = '#228be6';
        if (quyen_tn === 'ban_be') {
            nhan_pham_vi = 'Chỉ bạn bè';
            mau_nhan = '#0ca678';
        } else if (quyen_tn === 'rieng_tu') {
            nhan_pham_vi = 'Riêng tư';
            mau_nhan = '#6c757d';
        }

        // Kiểm tra xem link chính hoặc link đính kèm có phải ảnh/video để hiển thị xem trước ngay
        const media_chinh = nhan_dien_media(tn.link, tn.loai || 'tu_dong');
        // Với ô link_media đính kèm thêm, nếu không phải video/YouTube thì ưu tiên coi là ảnh minh họa
        const media_phu = tn.link_media ? nhan_dien_media(tn.link_media, 'anh') : { kieu: 'khong' };
        const html_xem_truoc = tao_html_media(media_chinh, true, tn.id) || tao_html_media(media_phu, true, tn.id);

        return `
            <article class="the_khoi">
                <div class="hang_ngang" style="margin-bottom: 8px;">
                    <h2 style="font-size: 1.15rem; margin-bottom: 0; border-bottom: none; padding-bottom: 0;">
                        <a href="#" onclick="mo_xem_tai_nguyen('${tn.id}'); return false;" style="color: #1971c2; text-decoration: none;">
                            ${tranh_xss_tn(tn.tieu_de)}
                        </a>
                    </h2>
                    <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                        <span style="font-size: 0.85rem; color: ${mau_nhan}; font-weight: 600; border: 1px solid ${mau_nhan}; padding: 2px 8px; border-radius: 4px;">
                            ${nhan_pham_vi}
                        </span>
                        <span style="font-size: 0.85rem; color: #228be6; font-weight: 600; border: 1px solid #dee2e6; padding: 2px 8px; border-radius: 4px;">
                            ${tranh_xss_tn(tn.mon_hoc)}
                        </span>
                    </div>
                </div>

                <p style="font-size: 0.9rem; color: #6c757d; margin-bottom: 8px;">
                    Chia sẻ bởi: <strong>${tranh_xss_tn(tn.ten_tg)}</strong> | Lượt lưu: <strong>${ds_luu.length}</strong>
                </p>

                <p style="margin-bottom: 10px;">${tranh_xss_tn(tn.mo_ta)}</p>
                ${html_xem_truoc}

                <div class="hang_ngang" style="border-top: 1px solid #dee2e6; padding-top: 10px;">
                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <button type="button" class="nut nut_chinh" onclick="mo_xem_tai_nguyen('${tn.id}')">
                            Xem / Mở tài liệu
                        </button>
                        <a href="${tranh_xss_tn(tn.link)}" target="_blank" rel="noopener noreferrer" class="nut nut_phu">
                            Mở tab mới
                        </a>
                    </div>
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

// Mở khung xem chi tiết tài liệu, ảnh hoặc video ngay trên trang (và có nút mở tab mới)
function mo_xem_tai_nguyen(id_tn) {
    const tn = ds_tai_nguyen.find(item => item.id === id_tn);
    if (!tn) return;

    const cu = document.getElementById('nen_xem_tn');
    if (cu) cu.remove();

    const media_chinh = nhan_dien_media(tn.link, tn.loai || 'tu_dong');
    const media_phu = tn.link_media ? nhan_dien_media(tn.link_media, 'anh') : { kieu: 'khong' };
    const html_media = tao_html_media(media_chinh, false, tn.id) + tao_html_media(media_phu, false, tn.id);

    const nen = document.createElement('div');
    nen.id = 'nen_xem_tn';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_bao_cao_noi" style="max-width: 720px; max-height: 90vh; overflow-y: auto; border-top-color: #1971c2;">
            <button type="button" id="dong_xem_tn" class="nut_dong_tb" title="Đóng">×</button>
            <h3 style="color: #1971c2; margin-bottom: 6px; padding-right: 24px;">${tranh_xss_tn(tn.tieu_de)}</h3>
            <p style="font-size: 0.9rem; color: #6c757d; margin-bottom: 10px;">
                Môn học: <strong>${tranh_xss_tn(tn.mon_hoc)}</strong> | Chia sẻ bởi: <strong>${tranh_xss_tn(tn.ten_tg)}</strong>
            </p>
            <p style="margin-bottom: 12px;">${tranh_xss_tn(tn.mo_ta)}</p>
            ${html_media || '<p style="font-size:0.9rem; color:#495057; background:#f8f9fa; padding:10px; border-radius:6px; margin-bottom:12px;">Đây là liên kết tài liệu bên ngoài. Bấm nút bên dưới để mở xem hoặc tải về.</p>'}
            <div class="hang_ngang" style="margin-top: 14px; border-top: 1px solid #dee2e6; padding-top: 12px;">
                <a href="${tranh_xss_tn(tn.link)}" target="_blank" rel="noopener noreferrer" class="nut nut_chinh">
                    Mở liên kết gốc trong tab mới
                </a>
                ${tn.link_media ? `<a href="${tranh_xss_tn(tn.link_media)}" target="_blank" rel="noopener noreferrer" class="nut nut_phu">Mở ảnh / video đính kèm</a>` : ''}
            </div>
        </div>
    `;
    document.body.appendChild(nen);

    const dong = () => nen.remove();
    document.getElementById('dong_xem_tn').onclick = dong;
    nen.onclick = e => { if (e.target === nen) dong(); };
}

// 3. Mở / Đóng và Lưu form chia sẻ tài liệu mới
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

    const o_pham_vi = document.getElementById('tn_pham_vi');
    const o_loai = document.getElementById('tn_loai');
    const o_media = document.getElementById('tn_media');

    const tn_moi = {
        id: 'tn' + Date.now(),
        tieu_de: document.getElementById('tn_tieu_de').value.trim(),
        mon_hoc: document.getElementById('tn_mon_hoc').value.trim(),
        pham_vi: o_pham_vi ? o_pham_vi.value : 'cong_khai',
        loai: o_loai ? o_loai.value : 'tu_dong',
        mo_ta: document.getElementById('tn_mo_ta').value.trim(),
        link: document.getElementById('tn_link').value.trim(),
        link_media: o_media ? o_media.value.trim() : '',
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

// 5. Xóa tài liệu của chính mình qua khung xác nhận nổi chung
function xoa_tai_nguyen(id_tn) {
    mo_khung_xac_nhan('Xác nhận xóa tài liệu', 'Bạn có chắc muốn xóa tài liệu này không?', function () {
        ds_tai_nguyen = ds_tai_nguyen.filter(item => !(item.id === id_tn && item.ma_tg === nd_hien_tai.id));
        localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
        hien_thi_tai_nguyen();
    });
}

// 6. Báo cáo tài liệu không phù hợp qua khung nhập lý do nổi
function bao_cao_tai_nguyen(id_tn) {
    if (!nd_hien_tai) return;
    const tn = ds_tai_nguyen.find(item => item.id === id_tn);
    if (!tn) return;

    mo_khung_bao_cao(function (ly_do) {
        const ds_bao_cao = JSON.parse(localStorage.getItem('ds_bao_cao')) || [];
        ds_bao_cao.unshift({
            id: 'bc' + Date.now(),
            loai: 'tai_nguyen',
            id_doi_tuong: tn.id,
            tieu_de_doi_tuong: tn.tieu_de,
            nguoi_bao_cao: nd_hien_tai.ho_ten,
            ly_do: ly_do
        });
        localStorage.setItem('ds_bao_cao', JSON.stringify(ds_bao_cao));
        alert('Đã gửi báo cáo tới Kiểm duyệt viên!');
    });
}

document.getElementById('tim_kiem_tn').oninput = hien_thi_tai_nguyen;
document.getElementById('loc_mon_hoc').onchange = hien_thi_tai_nguyen;
const el_loc_pv = document.getElementById('loc_pham_vi');
if (el_loc_pv) el_loc_pv.onchange = hien_thi_tai_nguyen;
document.getElementById('sap_xep_tn').onchange = hien_thi_tai_nguyen;
const el_da_luu = document.getElementById('loc_da_luu');
if (el_da_luu) el_da_luu.onchange = hien_thi_tai_nguyen;

hien_thi_tai_nguyen();
