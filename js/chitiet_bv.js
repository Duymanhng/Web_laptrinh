const $ = id => document.getElementById(id);
let ds_bv = JSON.parse(localStorage.getItem('ds_bv')) || [{
    id: 'bv1', ma_tg: 'u1', ten_tg: 'Nguyễn Duy Mạnh',
    tieu_de: 'Chia sẻ tài liệu ôn tập môn Lập trình mạng',
    noi_dung: 'Mình tổng hợp một số kiến thức cơ bản về giao thức HTTP, Socket và cách xử lý dữ liệu phía Client bằng JavaScript thuần để mọi người cùng thảo luận.',
    pham_vi: 'public', link_media: '', thich: [], khong_thich: [], binh_luan: []
}];
const luu_ds_bv = () => localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
luu_ds_bv();

const tham_so_url = new URLSearchParams(window.location.search);
let id_bv_ht = tham_so_url.get('id') || localStorage.getItem('id_bv_xem') || (ds_bv[0]?.id || '');
const nhan_pham_vi = { public: 'Công khai', friends: 'Bạn bè', only_me: 'Chỉ mình tôi' };
let che_do_sua = false;

const lay_ten_tg = (ma_tg, mac_dinh) => (JSON.parse(localStorage.getItem('ds_nd')) || []).find(u => u.id === ma_tg)?.ho_ten || mac_dinh;
const tranh_xss_ct = s => String(s || '').replace(/&/g, '\x26amp;').replace(/</g, '\x26lt;').replace(/>/g, '\x26gt;').replace(/"/g, '\x26quot;');

function gui_tb_tuong_tac(id_nhan, noi_dung) {
    if (!nd_hien_tai || !id_nhan || id_nhan === nd_hien_tai.id) return;
    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
    const nguoi_nhan = ds_nd.find(u => u.id === id_nhan);
    if (!nguoi_nhan) return;
    (nguoi_nhan.thong_bao ??= []).unshift({ noi_dung, thoi_gian: new Date().toLocaleString('vi-VN') });
    localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
}

function hien_thi_bai_viet() {
    const bv = ds_bv.find(item => item.id === id_bv_ht) || ds_bv[0];
    if (!bv) return (window.location.href = 'index.html');
    id_bv_ht = bv.id;

    $('bv_tieu_de').textContent = bv.tieu_de;
    $('bv_tac_gia').textContent = lay_ten_tg(bv.ma_tg, bv.ten_tg);
    $('bv_pham_vi').textContent = nhan_pham_vi[bv.pham_vi] || 'Công khai';
    $('bv_noi_dung').textContent = bv.noi_dung;
    $('so_like').textContent = bv.thich.length;
    $('so_dislike').textContent = bv.khong_thich.length;

    $('btn_like').className = 'nut ' + (nd_hien_tai && bv.thich.includes(nd_hien_tai.id) ? 'nut_chinh' : 'nut_phu');
    $('btn_dislike').className = 'nut ' + (nd_hien_tai && bv.khong_thich.includes(nd_hien_tai.id) ? 'nut_chon_do' : 'nut_phu');

    ['khung_media', 'bv_anh', 'bv_video'].forEach(id => $(id).classList.add('an'));
    if (bv.link_media) {
        $('khung_media').classList.remove('an');
        const la_video = /\.(mp4|webm|ogg)$/i.test(bv.link_media);
        const the = $(la_video ? 'bv_video' : 'bv_anh');
        the.src = bv.link_media;
        the.classList.remove('an');
    }

    $('btn_sua_bv').classList.toggle('an', nd_hien_tai?.id !== bv.ma_tg);
    hien_thi_binh_luan(bv);
}

function xu_ly_tuong_tac(loai) {
    if (!nd_hien_tai) return alert('Vui lòng đăng nhập để tương tác!');
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    if (!bv) return;

    const mang_chinh = loai === 'thich' ? bv.thich : bv.khong_thich;
    const mang_phu = loai === 'thich' ? bv.khong_thich : bv.thich;
    const vt_phu = mang_phu.indexOf(nd_hien_tai.id);
    if (vt_phu > -1) mang_phu.splice(vt_phu, 1);

    const vt_chinh = mang_chinh.indexOf(nd_hien_tai.id);
    if (vt_chinh > -1) mang_chinh.splice(vt_chinh, 1);
    else {
        mang_chinh.push(nd_hien_tai.id);
        if (loai === 'thich') gui_tb_tuong_tac(bv.ma_tg, `${nd_hien_tai.ho_ten} đã thích bài viết "${bv.tieu_de}".`);
    }
    luu_ds_bv();
    hien_thi_bai_viet();
}

$('btn_like').onclick = () => xu_ly_tuong_tac('thich');
$('btn_dislike').onclick = () => xu_ly_tuong_tac('khong_thich');

function mo_form_tao_moi() {
    che_do_sua = false;
    $('tieu_de_form_bv').textContent = 'Đăng bài thảo luận mới';
    $('form_bv').reset();
    $('khung_form_bv').classList.remove('an');
    $('td_bv').focus();
}
$('btn_mo_form_bv').onclick = mo_form_tao_moi;

$('btn_sua_bv').onclick = () => {
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    if (!bv) return;
    che_do_sua = true;
    $('tieu_de_form_bv').textContent = 'Chỉnh sửa bài viết';
    $('td_bv').value = bv.tieu_de;
    $('pham_vi_bv').value = bv.pham_vi;
    $('nd_bv').value = bv.noi_dung;
    $('link_media').value = bv.link_media || '';
    $('khung_form_bv').classList.remove('an');
};

$('btn_huy_bv').onclick = () => {
    $('khung_form_bv').classList.add('an');
    if (tham_so_url.get('tao_moi') === '1' && id_bv_ht) history.replaceState(null, '', 'chitiet_bv.html?id=' + encodeURIComponent(id_bv_ht));
};

$('form_bv').onsubmit = function (e) {
    e.preventDefault();
    if (!nd_hien_tai) return;
    const du_lieu = {
        tieu_de: $('td_bv').value.trim(),
        pham_vi: $('pham_vi_bv').value,
        noi_dung: $('nd_bv').value.trim(),
        link_media: $('link_media').value.trim()
    };
    if (che_do_sua) {
        Object.assign(ds_bv.find(item => item.id === id_bv_ht), du_lieu);
    } else {
        const bv_moi = { id: 'bv' + Date.now(), ma_tg: nd_hien_tai.id, ten_tg: nd_hien_tai.ho_ten, ...du_lieu, thich: [], khong_thich: [], binh_luan: [] };
        ds_bv.unshift(bv_moi);
        id_bv_ht = bv_moi.id;
    }
    luu_ds_bv();
    localStorage.setItem('id_bv_xem', id_bv_ht);
    history.replaceState(null, '', 'chitiet_bv.html?id=' + encodeURIComponent(id_bv_ht));
    $('khung_form_bv').classList.add('an');
    hien_thi_bai_viet();
};

$('btn_go_bv').onclick = () => {
    if (nd_hien_tai?.vai_tro !== 'mod') return;
    if (confirm('Bạn có chắc chắn muốn gỡ bài viết vi phạm này không?')) {
        ds_bv = ds_bv.filter(item => item.id !== id_bv_ht);
        luu_ds_bv();
        window.location.href = 'index.html';
    }
};

function hien_thi_binh_luan(bv) {
    const ds_bl = bv.binh_luan || [];
    $('so_bl').textContent = ds_bl.reduce((tong, bl) => tong + 1 + (bl.phan_hoi?.length || 0), 0);
    if (!ds_bl.length) {
        $('ds_binh_luan').innerHTML = '<li style="color:#6c757d">Chưa có bình luận nào. Hãy là người đầu tiên thảo luận!</li>';
        return;
    }
    $('ds_binh_luan').innerHTML = ds_bl.map(bl => {
        const xoa_bl = nd_hien_tai && (nd_hien_tai.id === bl.ma_tg || nd_hien_tai.vai_tro === 'mod');
        const ds_con = (bl.phan_hoi || []).map(ph => {
            const xoa_ph = nd_hien_tai && (nd_hien_tai.id === ph.ma_tg || nd_hien_tai.vai_tro === 'mod');
            return `<li style="padding:8px 0"><strong>${tranh_xss_ct(lay_ten_tg(ph.ma_tg, ph.ten_tg))}:</strong> <span>${tranh_xss_ct(ph.noi_dung)}</span>${xoa_ph ? `<button type="button" onclick="xoa_phan_hoi('${bl.id}','${ph.id}')" style="margin-left:8px;color:#dc3545;border:none;background:none;cursor:pointer">Xóa</button>` : ''}</li>`;
        }).join('');
        return `<li class="muc_bl"><div><strong>${tranh_xss_ct(lay_ten_tg(bl.ma_tg, bl.ten_tg))}:</strong> <span>${tranh_xss_ct(bl.noi_dung)}</span></div><div style="margin-top:6px;font-size:.9rem">${nd_hien_tai ? `<button type="button" onclick="mo_o_tra_loi('${bl.id}')" style="color:#228be6;border:none;background:none;cursor:pointer;margin-right:10px">Trả lời</button>` : ''}${xoa_bl ? `<button type="button" onclick="xoa_binh_luan('${bl.id}')" style="color:#dc3545;border:none;background:none;cursor:pointer">Xóa</button>` : ''}</div><div id="khung_tl_${bl.id}" class="an" style="margin-top:8px"><input type="text" id="nhap_tl_${bl.id}" class="o_nhap" placeholder="Viết phản hồi..." style="margin-bottom:6px"><button type="button" class="nut nut_chinh" onclick="gui_phan_hoi('${bl.id}')">Gửi</button></div>${ds_con ? `<ul class="ds_phan_hoi" style="list-style:none">${ds_con}</ul>` : ''}</li>`;
    }).join('');
}

$('form_bl').onsubmit = function (e) {
    e.preventDefault();
    const noi_dung = $('o_nhap_bl').value.trim();
    if (!nd_hien_tai || !noi_dung) return;
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    (bv.binh_luan ??= []).push({ id: 'bl' + Date.now(), ma_tg: nd_hien_tai.id, ten_tg: nd_hien_tai.ho_ten, noi_dung, phan_hoi: [] });
    luu_ds_bv();
    gui_tb_tuong_tac(bv.ma_tg, `${nd_hien_tai.ho_ten} đã bình luận về bài viết "${bv.tieu_de}".`);
    $('o_nhap_bl').value = '';
    hien_thi_bai_viet();
};

const mo_o_tra_loi = id_bl => $('khung_tl_' + id_bl).classList.toggle('an');

function gui_phan_hoi(id_bl) {
    const noi_dung = $('nhap_tl_' + id_bl).value.trim();
    if (!nd_hien_tai || !noi_dung) return;
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    const bl_cha = bv.binh_luan.find(item => item.id === id_bl);
    (bl_cha.phan_hoi ??= []).push({ id: 'ph' + Date.now(), ma_tg: nd_hien_tai.id, ten_tg: nd_hien_tai.ho_ten, noi_dung });
    luu_ds_bv();
    gui_tb_tuong_tac(bl_cha.ma_tg, `${nd_hien_tai.ho_ten} đã phản hồi bình luận của bạn trong bài "${bv.tieu_de}".`);
    if (bv.ma_tg !== bl_cha.ma_tg) gui_tb_tuong_tac(bv.ma_tg, `${nd_hien_tai.ho_ten} đã phản hồi một bình luận trong bài "${bv.tieu_de}".`);
    hien_thi_bai_viet();
}

function xoa_binh_luan(id_bl) {
    if (!confirm('Bạn có chắc chắn muốn xóa bình luận này không?')) return;
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    bv.binh_luan = bv.binh_luan.filter(item => item.id !== id_bl);
    luu_ds_bv();
    hien_thi_bai_viet();
}

function xoa_phan_hoi(id_bl, id_ph) {
    if (!confirm('Bạn có chắc chắn muốn xóa phản hồi này không?')) return;
    const bv = ds_bv.find(item => item.id === id_bv_ht);
    const bl_cha = bv.binh_luan.find(item => item.id === id_bl);
    bl_cha.phan_hoi = bl_cha.phan_hoi.filter(item => item.id !== id_ph);
    luu_ds_bv();
    hien_thi_bai_viet();
}

hien_thi_bai_viet();
if (tham_so_url.get('tao_moi') === '1') {
    nd_hien_tai ? mo_form_tao_moi() : alert('Vui lòng đăng nhập để viết bài thảo luận mới!');
}