let ds_bv = JSON.parse(localStorage.getItem('ds_bv')) || [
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
    }
];
localStorage.setItem('ds_bv', JSON.stringify(ds_bv));

const tham_so_url = new URLSearchParams(window.location.search);
let id_bv_ht = tham_so_url.get('id') || localStorage.getItem('id_bv_xem') || (ds_bv[0] ? ds_bv[0].id : '');
const nhan_pham_vi = { public: 'Công khai', friends: 'Bạn bè', only_me: 'Chỉ mình tôi' };
let che_do_sua = false;

function lay_ten_tg(ma_tg, ten_mac_dinh) {
    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
    const nd = ds_nd.find(u => u.id === ma_tg);
    return nd ? nd.ho_ten : ten_mac_dinh;
}

function tranh_xss_ct(chuoi) {
    return String(chuoi || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function luu_ds_bv() {
    localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
}

// Ô thông báo nổi thay cho alert()
function hien_thong_bao_ct(noi_dung, la_loi) {
    const cu = document.getElementById('nen_tb_ct');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_tb_ct';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_thong_bao_noi ${la_loi ? 'loi' : ''}">
            <button type="button" id="dong_tb_ct" class="nut_dong_tb" title="Đóng">×</button>
            <p>${tranh_xss_ct(noi_dung)}</p>
        </div>
    `;
    document.body.appendChild(nen);

    const dong = () => nen.remove();
    document.getElementById('dong_tb_ct').onclick = dong;
    nen.onclick = e => { if (e.target === nen) dong(); };
}

// Khung xác nhận nổi thay cho confirm()
function mo_khung_xac_nhan(noi_dung, ham_dong_y) {
    const cu = document.getElementById('nen_xn_noi');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_xn_noi';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_bao_cao_noi">
            <button type="button" id="dong_xn_x" class="nut_dong_tb" title="Đóng">×</button>
            <h3>Xác nhận thao tác</h3>
            <p style="font-size: 0.95rem; color: #212529; margin-bottom: 16px;">${tranh_xss_ct(noi_dung)}</p>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
                <button type="button" id="huy_xn_btn" class="nut nut_phu">Hủy</button>
                <button type="button" id="dong_y_xn_btn" class="nut nut_chon_do">Đồng ý</button>
            </div>
        </div>
    `;
    document.body.appendChild(nen);

    const dong = () => nen.remove();
    document.getElementById('dong_xn_x').onclick = dong;
    document.getElementById('huy_xn_btn').onclick = dong;
    nen.onclick = e => { if (e.target === nen) dong(); };
    document.getElementById('dong_y_xn_btn').onclick = () => {
        dong();
        if (typeof ham_dong_y === 'function') ham_dong_y();
    };
}

function gui_tb_tuong_tac(id_nhan, noi_dung) {
    if (!nd_hien_tai || !id_nhan || id_nhan === nd_hien_tai.id) return;
    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
    const nguoi_nhan = ds_nd.find(u => u.id === id_nhan);
    if (!nguoi_nhan) return;
    nguoi_nhan.thong_bao = nguoi_nhan.thong_bao || [];
    nguoi_nhan.thong_bao.unshift({
        noi_dung: noi_dung,
        thoi_gian: new Date().toLocaleString('vi-VN')
    });
    localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
}

function hien_thi_bai_viet() {
    const bv = ds_bv.find(item => item.id === id_bv_ht) || ds_bv[0];
    if (!bv) {
        document.getElementById('bv_tieu_de').textContent = 'Chưa có bài viết nào';
        document.getElementById('bv_tac_gia').textContent = 'Hệ thống';
        document.getElementById('bv_pham_vi').textContent = 'Công khai';
        document.getElementById('bv_noi_dung').textContent = 'Hãy bấm "+ Viết bài mới" để tạo bài thảo luận đầu tiên.';
        document.getElementById('so_like').textContent = '0';
        document.getElementById('so_dislike').textContent = '0';
        document.getElementById('so_bl').textContent = '0';
        document.getElementById('btn_sua_bv').classList.add('an');
        document.getElementById('btn_go_bv').classList.add('an');
        document.getElementById('ds_binh_luan').innerHTML = '';
        return;
    }
    id_bv_ht = bv.id;

    document.getElementById('bv_tieu_de').textContent = bv.tieu_de;
    document.getElementById('bv_tac_gia').textContent = lay_ten_tg(bv.ma_tg, bv.ten_tg);
    document.getElementById('bv_pham_vi').textContent = nhan_pham_vi[bv.pham_vi] || 'Công khai';
    document.getElementById('bv_noi_dung').textContent = bv.noi_dung;
    document.getElementById('so_like').textContent = bv.thich.length;
    document.getElementById('so_dislike').textContent = bv.khong_thich.length;

    const da_thich = nd_hien_tai && bv.thich.includes(nd_hien_tai.id);
    const da_khong_thich = nd_hien_tai && bv.khong_thich.includes(nd_hien_tai.id);
    document.getElementById('btn_like').className = 'nut ' + (da_thich ? 'nut_chinh' : 'nut_phu');
    document.getElementById('btn_dislike').className = 'nut ' + (da_khong_thich ? 'nut_chon_do' : 'nut_phu');

    const khung_media = document.getElementById('khung_media');
    const anh = document.getElementById('bv_anh');
    const video = document.getElementById('bv_video');
    khung_media.classList.add('an');
    anh.classList.add('an');
    video.classList.add('an');

    if (bv.link_media) {
        khung_media.classList.remove('an');
        if (bv.link_media.match(/\.(mp4|webm|ogg)$/i)) {
            video.src = bv.link_media;
            video.classList.remove('an');
        } else {
            anh.src = bv.link_media;
            anh.classList.remove('an');
        }
    }

    document.getElementById('btn_sua_bv').classList.toggle('an', !(nd_hien_tai && nd_hien_tai.id === bv.ma_tg));
    hien_thi_binh_luan(bv);
}

function xu_ly_tuong_tac(loai) {
    if (!nd_hien_tai) return hien_thong_bao_ct('Vui lòng đăng nhập để tương tác!', true);
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    if (!bv) return;

    const mang_chinh = loai === 'thich' ? bv.thich : bv.khong_thich;
    const mang_phu = loai === 'thich' ? bv.khong_thich : bv.thich;
    const vt_phu = mang_phu.indexOf(nd_hien_tai.id);
    const vt_chinh = mang_chinh.indexOf(nd_hien_tai.id);

    if (vt_phu > -1) mang_phu.splice(vt_phu, 1);
    if (vt_chinh > -1) {
        mang_chinh.splice(vt_chinh, 1);
    } else {
        mang_chinh.push(nd_hien_tai.id);
        if (loai === 'thich') {
            gui_tb_tuong_tac(bv.ma_tg, `${nd_hien_tai.ho_ten} đã thích bài viết "${bv.tieu_de}".`);
        }
    }

    luu_ds_bv();
    hien_thi_bai_viet();
}

document.getElementById('btn_like').onclick = () => xu_ly_tuong_tac('thich');
document.getElementById('btn_dislike').onclick = () => xu_ly_tuong_tac('khong_thich');

function mo_form_tao_moi() {
    che_do_sua = false;
    document.getElementById('tieu_de_form_bv').textContent = 'Đăng bài thảo luận mới';
    document.getElementById('form_bv').reset();
    document.getElementById('khung_form_bv').classList.remove('an');
    document.getElementById('td_bv').focus();
}

document.getElementById('btn_mo_form_bv').onclick = mo_form_tao_moi;

document.getElementById('btn_sua_bv').onclick = () => {
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    if (!bv) return;
    che_do_sua = true;
    document.getElementById('tieu_de_form_bv').textContent = 'Chỉnh sửa bài viết';
    document.getElementById('td_bv').value = bv.tieu_de;
    document.getElementById('pham_vi_bv').value = bv.pham_vi;
    document.getElementById('nd_bv').value = bv.noi_dung;
    document.getElementById('link_media').value = bv.link_media || '';
    document.getElementById('khung_form_bv').classList.remove('an');
};

document.getElementById('btn_huy_bv').onclick = () => {
    document.getElementById('khung_form_bv').classList.add('an');
    if (tham_so_url.get('tao_moi') === '1' && id_bv_ht) {
        history.replaceState(null, '', 'chitiet_bv.html?id=' + encodeURIComponent(id_bv_ht));
    }
};

document.getElementById('form_bv').onsubmit = function (e) {
    e.preventDefault();
    if (!nd_hien_tai) return;

    const tieu_de = document.getElementById('td_bv').value.trim();
    const pham_vi = document.getElementById('pham_vi_bv').value;
    const noi_dung = document.getElementById('nd_bv').value.trim();
    const link_media = document.getElementById('link_media').value.trim();

    if (che_do_sua) {
        const bv = ds_bv.find(item => item.id === id_bv_ht);
        Object.assign(bv, { tieu_de, pham_vi, noi_dung, link_media });
    } else {
        const bv_moi = {
            id: 'bv' + Date.now(),
            ma_tg: nd_hien_tai.id,
            ten_tg: nd_hien_tai.ho_ten,
            tieu_de,
            noi_dung,
            pham_vi,
            link_media,
            thich: [],
            khong_thich: [],
            binh_luan: []
        };
        ds_bv.unshift(bv_moi);
        id_bv_ht = bv_moi.id;
    }

    luu_ds_bv();
    localStorage.setItem('id_bv_xem', id_bv_ht);
    history.replaceState(null, '', 'chitiet_bv.html?id=' + encodeURIComponent(id_bv_ht));
    document.getElementById('khung_form_bv').classList.add('an');
    hien_thi_bai_viet();
};

document.getElementById('btn_go_bv').onclick = function () {
    if (!nd_hien_tai || nd_hien_tai.vai_tro !== 'mod') return;
    mo_khung_xac_nhan('Bạn có chắc chắn muốn gỡ bài viết vi phạm này không?', () => {
        ds_bv = ds_bv.filter(item => item.id !== id_bv_ht);
        luu_ds_bv();
        window.location.href = 'index.html';
    });
};

function bao_cao_bai_viet_ct() {
    if (!nd_hien_tai) return hien_thong_bao_ct('Vui lòng đăng nhập để báo cáo nội dung!', true);
    const bv = ds_bv.find(item => item.id === id_bv_ht);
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
        hien_thong_bao_ct('Đã gửi báo cáo tới Kiểm duyệt viên!');
    });
}

function hien_thi_binh_luan(bv) {
    const khung_ds = document.getElementById('ds_binh_luan');
    const ds_bl = bv.binh_luan || [];
    const tong_bl = ds_bl.reduce((tong, bl) => tong + 1 + (bl.phan_hoi ? bl.phan_hoi.length : 0), 0);
    document.getElementById('so_bl').textContent = tong_bl;

    if (ds_bl.length === 0) {
        khung_ds.innerHTML = '<li style="color: #6c757d;">Chưa có bình luận nào. Hãy là người đầu tiên thảo luận!</li>';
        return;
    }

    khung_ds.innerHTML = ds_bl.map(bl => {
        const co_quyen_xoa = nd_hien_tai && (nd_hien_tai.id === bl.ma_tg || nd_hien_tai.vai_tro === 'mod');
        const ds_con = (bl.phan_hoi || []).map(ph => {
            const xoa_con = nd_hien_tai && (nd_hien_tai.id === ph.ma_tg || nd_hien_tai.vai_tro === 'mod');
            return `
                <li style="padding: 8px 0;">
                    <strong>${tranh_xss_ct(lay_ten_tg(ph.ma_tg, ph.ten_tg))}:</strong> <span>${tranh_xss_ct(ph.noi_dung)}</span>
                    ${xoa_con ? `<button type="button" onclick="xoa_phan_hoi('${bl.id}', '${ph.id}')" style="margin-left: 8px; color: #dc3545; border: none; background: none; cursor: pointer;">Xóa</button>` : ''}
                </li>
            `;
        }).join('');

        return `
            <li class="muc_bl">
                <div>
                    <strong>${tranh_xss_ct(lay_ten_tg(bl.ma_tg, bl.ten_tg))}:</strong> <span>${tranh_xss_ct(bl.noi_dung)}</span>
                </div>
                <div style="margin-top: 6px; font-size: 0.9rem;">
                    ${nd_hien_tai ? `<button type="button" onclick="mo_o_tra_loi('${bl.id}')" style="color: #228be6; border: none; background: none; cursor: pointer; margin-right: 10px;">Trả lời</button>` : ''}
                    ${co_quyen_xoa ? `<button type="button" onclick="xoa_binh_luan('${bl.id}')" style="color: #dc3545; border: none; background: none; cursor: pointer;">Xóa</button>` : ''}
                </div>
                <div id="khung_tl_${bl.id}" class="an" style="margin-top: 8px;">
                    <input type="text" id="nhap_tl_${bl.id}" class="o_nhap" placeholder="Viết phản hồi..." style="margin-bottom: 6px;">
                    <button type="button" class="nut nut_chinh" onclick="gui_phan_hoi('${bl.id}')">Gửi</button>
                </div>
                ${ds_con ? `<ul class="ds_phan_hoi" style="list-style: none;">${ds_con}</ul>` : ''}
            </li>
        `;
    }).join('');
}

document.getElementById('form_bl').onsubmit = function (e) {
    e.preventDefault();
    if (!nd_hien_tai) return;

    const o_nhap = document.getElementById('o_nhap_bl');
    const noi_dung = o_nhap.value.trim();
    if (!noi_dung) return;

    const bv = ds_bv.find(item => item.id === id_bv_ht);
    bv.binh_luan = bv.binh_luan || [];
    bv.binh_luan.push({
        id: 'bl' + Date.now(),
        ma_tg: nd_hien_tai.id,
        ten_tg: nd_hien_tai.ho_ten,
        noi_dung,
        phan_hoi: []
    });

    luu_ds_bv();
    gui_tb_tuong_tac(bv.ma_tg, `${nd_hien_tai.ho_ten} đã bình luận về bài viết "${bv.tieu_de}".`);
    o_nhap.value = '';
    hien_thi_bai_viet();
};

function mo_o_tra_loi(id_bl) {
    document.getElementById('khung_tl_' + id_bl).classList.toggle('an');
}

function gui_phan_hoi(id_bl) {
    if (!nd_hien_tai) return;
    const noi_dung = document.getElementById('nhap_tl_' + id_bl).value.trim();
    if (!noi_dung) return;

    const bv = ds_bv.find(item => item.id === id_bv_ht);
    const bl_cha = bv.binh_luan.find(item => item.id === id_bl);
    bl_cha.phan_hoi = bl_cha.phan_hoi || [];
    bl_cha.phan_hoi.push({
        id: 'ph' + Date.now(),
        ma_tg: nd_hien_tai.id,
        ten_tg: nd_hien_tai.ho_ten,
        noi_dung
    });

    luu_ds_bv();
    gui_tb_tuong_tac(bl_cha.ma_tg, `${nd_hien_tai.ho_ten} đã phản hồi bình luận của bạn trong bài "${bv.tieu_de}".`);
    if (bv.ma_tg !== bl_cha.ma_tg) {
        gui_tb_tuong_tac(bv.ma_tg, `${nd_hien_tai.ho_ten} đã phản hồi một bình luận trong bài "${bv.tieu_de}".`);
    }
    hien_thi_bai_viet();
}

function xoa_binh_luan(id_bl) {
    mo_khung_xac_nhan('Bạn có chắc chắn muốn xóa bình luận này không?', () => {
        const bv = ds_bv.find(item => item.id === id_bv_ht);
        bv.binh_luan = bv.binh_luan.filter(item => item.id !== id_bl);
        luu_ds_bv();
        hien_thi_bai_viet();
    });
}

function xoa_phan_hoi(id_bl, id_ph) {
    mo_khung_xac_nhan('Bạn có chắc chắn muốn xóa phản hồi này không?', () => {
        const bv = ds_bv.find(item => item.id === id_bv_ht);
        const bl_cha = bv.binh_luan.find(item => item.id === id_bl);
        bl_cha.phan_hoi = bl_cha.phan_hoi.filter(item => item.id !== id_ph);
        luu_ds_bv();
        hien_thi_bai_viet();
    });
}

hien_thi_bai_viet();
if (tham_so_url.get('tao_moi') === '1') {
    if (nd_hien_tai) {
        mo_form_tao_moi();
    } else {
        hien_thong_bao_ct('Vui lòng đăng nhập để viết bài thảo luận mới!', true);
    }
}