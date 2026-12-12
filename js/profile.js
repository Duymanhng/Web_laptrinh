function lay_ten_dn(u) {
    if (!u) return '';
    return u.tai_khoan || u.ten_dn || u.username || u.ten_dang_nhap || u.tk || '';
}

function tranh_xss_hs(s) {
    return String(s || '')
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"');
}

if (!nd_hien_tai) {
    alert('Bạn đang là Khách thăm. Vui lòng đăng nhập để sử dụng chức năng này!');
    window.location.href = 'dangnhap.html';
} else {
    let ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
    let nd_goc = ds_nd.find(u => u.id === nd_hien_tai.id) || nd_hien_tai;
    nd_goc.ban_be = nd_goc.ban_be || [];
    nd_goc.loi_moi_kb = nd_goc.loi_moi_kb || [];
    nd_goc.thong_bao = nd_goc.thong_bao || [];

    function luu_nd() {
        const vt = ds_nd.findIndex(u => u.id === nd_goc.id);
        if (vt > -1) ds_nd[vt] = nd_goc;
        localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
        localStorage.setItem('nd_hien_tai', JSON.stringify(nd_goc));
    }

    function gui_tb(id_nhan, noi_dung) {
        const u = ds_nd.find(x => x.id === id_nhan);
        if (!u) return;
        u.thong_bao = u.thong_bao || [];
        u.thong_bao.unshift({ noi_dung, thoi_gian: new Date().toLocaleString('vi-VN') });
    }

    // 1. Hồ sơ cá nhân
    document.getElementById('hs_tk').value = lay_ten_dn(nd_goc);
    document.getElementById('hs_ho_ten').value = nd_goc.ho_ten || '';
    document.getElementById('hs_gioi_thieu').value = nd_goc.gioi_thieu || '';

    document.getElementById('form_ho_so').onsubmit = function (e) {
        e.preventDefault();
        const ten_moi = document.getElementById('hs_ho_ten').value.trim();
        if (!ten_moi) return alert('Họ và tên không được để trống!');

        nd_goc.ho_ten = ten_moi;
        nd_goc.gioi_thieu = document.getElementById('hs_gioi_thieu').value.trim();
        luu_nd();

        const ds_bv = JSON.parse(localStorage.getItem('ds_bv')) || [];
        ds_bv.forEach(bv => {
            if (bv.ma_tg === nd_goc.id) bv.ten_tg = ten_moi;
            (bv.binh_luan || []).forEach(bl => {
                if (bl.ma_tg === nd_goc.id) bl.ten_tg = ten_moi;
                (bl.phan_hoi || []).forEach(ph => { if (ph.ma_tg === nd_goc.id) ph.ten_tg = ten_moi; });
            });
        });
        localStorage.setItem('ds_bv', JSON.stringify(ds_bv));

        const ds_tn = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];
        ds_tn.forEach(tn => { if (tn.ma_tg === nd_goc.id) tn.ten_tg = ten_moi; });
        localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tn));

        const o_ten = document.getElementById('ten_nd');
        if (o_ten) o_ten.textContent = ten_moi;
        alert('Đã cập nhật thông tin cá nhân!');
    };

    // 2. Thông báo
    function hien_thi_thong_bao() {
        ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
        nd_goc = ds_nd.find(u => u.id === nd_hien_tai.id) || nd_goc;
        const tb = nd_goc.thong_bao || [];
        document.getElementById('so_thong_bao').textContent = tb.length;
        document.getElementById('ds_thong_bao').innerHTML = tb.length
            ? tb.map(x => `<li class="hang_ngang" style="padding:8px 0;border-bottom:1px solid #dee2e6;"><span>${tranh_xss_hs(x.noi_dung)}</span><small style="color:#6c757d;">${x.thoi_gian || ''}</small></li>`).join('')
            : '<li style="color:#6c757d;">Chưa có thông báo mới nào.</li>';
    }
    document.getElementById('btn_xoa_thong_bao').onclick = () => { nd_goc.thong_bao = []; luu_nd(); hien_thi_thong_bao(); };

    // 3. Kết bạn 2 chiều (gửi lời mời -> chờ người nhận chấp nhận)
    function hien_thi_ket_ban() {
        ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
        nd_goc = ds_nd.find(u => u.id === nd_hien_tai.id) || nd_goc;
        nd_goc.ban_be = nd_goc.ban_be || [];
        nd_goc.loi_moi_kb = nd_goc.loi_moi_kb || [];

        const ds_cho = nd_goc.loi_moi_kb.map(id => ds_nd.find(u => u.id === id)).filter(Boolean);
        document.getElementById('so_loi_moi').textContent = ds_cho.length;
        document.getElementById('ds_loi_moi_kb').innerHTML = ds_cho.length
            ? ds_cho.map(u => `
                <li class="hang_ngang" style="padding:8px 0;border-bottom:1px solid #dee2e6;">
                    <span><strong>${tranh_xss_hs(u.ho_ten)}</strong> (@${tranh_xss_hs(lay_ten_dn(u))}) muốn kết bạn</span>
                    <div style="display:flex;gap:6px;">
                        <button type="button" class="nut nut_chinh" onclick="xu_ly_kb('${u.id}','chap_nhan')">Chấp nhận</button>
                        <button type="button" class="nut nut_phu" onclick="xu_ly_kb('${u.id}','tu_choi')">Từ chối</button>
                    </div>
                </li>`).join('')
            : '<li style="color:#6c757d;">Không có lời mời kết bạn nào đang chờ.</li>';

        const tk = (document.getElementById('tim_kiem_ban').value || '').trim().toLowerCase();
        const ds_khac = ds_nd.filter(u => u.id !== nd_goc.id && (!tk || (u.ho_ten || '').toLowerCase().includes(tk) || lay_ten_dn(u).toLowerCase().includes(tk)));

        document.getElementById('ds_ket_ban').innerHTML = ds_khac.length
            ? ds_khac.map(u => {
                const la_ban = nd_goc.ban_be.includes(u.id);
                const da_gui = (u.loi_moi_kb || []).includes(nd_goc.id);
                const dang_cho = nd_goc.loi_moi_kb.includes(u.id);
                let nut = `<button type="button" class="nut nut_chinh" onclick="xu_ly_kb('${u.id}','gui')">+ Gửi lời mời</button>`;
                if (la_ban) nut = `<button type="button" class="nut nut_phu" onclick="xu_ly_kb('${u.id}','huy_ban')">Bạn bè (Hủy)</button>`;
                else if (da_gui) nut = `<button type="button" class="nut nut_phu" onclick="xu_ly_kb('${u.id}','huy_gui')">Đã gửi lời mời (Hủy)</button>`;
                else if (dang_cho) nut = `<button type="button" class="nut nut_chinh" onclick="xu_ly_kb('${u.id}','chap_nhan')">Chấp nhận lời mời</button>`;

                return `<li class="hang_ngang" style="padding:10px 0;border-bottom:1px solid #dee2e6;">
                    <div><strong>${tranh_xss_hs(u.ho_ten)}</strong> <span style="color:#6c757d;">(@${tranh_xss_hs(lay_ten_dn(u))})</span></div>
                    ${nut}
                </li>`;
            }).join('')
            : '<li style="color:#6c757d;">Không tìm thấy thành viên phù hợp.</li>';
    }

    window.xu_ly_kb = function (id_u, loai) {
        const u = ds_nd.find(x => x.id === id_u);
        if (!u) return;
        u.ban_be = u.ban_be || [];
        u.loi_moi_kb = u.loi_moi_kb || [];

        if (loai === 'gui' && !u.loi_moi_kb.includes(nd_goc.id)) {
            u.loi_moi_kb.push(nd_goc.id);
            gui_tb(id_u, `${nd_goc.ho_ten} đã gửi lời mời kết bạn cho bạn.`);
        } else if (loai === 'huy_gui') {
            u.loi_moi_kb = u.loi_moi_kb.filter(id => id !== nd_goc.id);
        } else if (loai === 'chap_nhan') {
            nd_goc.loi_moi_kb = nd_goc.loi_moi_kb.filter(id => id !== id_u);
            if (!nd_goc.ban_be.includes(id_u)) nd_goc.ban_be.push(id_u);
            if (!u.ban_be.includes(nd_goc.id)) u.ban_be.push(nd_goc.id);
            gui_tb(id_u, `${nd_goc.ho_ten} đã chấp nhận lời mời kết bạn.`);
        } else if (loai === 'tu_choi') {
            nd_goc.loi_moi_kb = nd_goc.loi_moi_kb.filter(id => id !== id_u);
        } else if (loai === 'huy_ban') {
            nd_goc.ban_be = nd_goc.ban_be.filter(id => id !== id_u);
            u.ban_be = u.ban_be.filter(id => id !== nd_goc.id);
        }
        luu_nd();
        hien_thi_ket_ban();
        hien_thi_thong_ke();
    };
    document.getElementById('tim_kiem_ban').oninput = hien_thi_ket_ban;

    // 4. Thống kê & Biểu đồ cột
    function hien_thi_thong_ke() {
        const ds_bv = JSON.parse(localStorage.getItem('ds_bv')) || [];
        const ds_tn = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];
        let so_bv = 0, tong_thich = 0, so_bl = 0;

        ds_bv.forEach(bv => {
            if (bv.ma_tg === nd_goc.id) { so_bv++; tong_thich += (bv.thich || []).length; }
            (bv.binh_luan || []).forEach(bl => {
                if (bl.ma_tg === nd_goc.id) so_bl++;
                (bl.phan_hoi || []).forEach(ph => { if (ph.ma_tg === nd_goc.id) so_bl++; });
            });
        });

        const so_tn = ds_tn.filter(t => t.ma_tg === nd_goc.id).length;
        const so_luu = ds_tn.filter(t => (t.luu_boi || []).includes(nd_goc.id)).length;
        const so_ban = nd_goc.ban_be.length;

        document.getElementById('tk_bai_viet').textContent = so_bv;
        document.getElementById('tk_luot_thich').textContent = tong_thich;
        document.getElementById('tk_binh_luan').textContent = so_bl;
        document.getElementById('tk_tai_nguyen').textContent = so_tn;
        document.getElementById('tk_da_luu').textContent = so_luu;
        document.getElementById('tk_ban_be').textContent = so_ban;

        const c = document.getElementById('bieu_do_hoat_dong');
        if (!c) return;
        const ctx = c.getContext('2d'), vals = [so_bv, tong_thich, so_bl, so_tn, so_luu, so_ban];
        const labels = ['Bài viết', 'Lượt thích', 'Bình luận', 'TN chia sẻ', 'TN đã lưu', 'Bạn bè'];
        const max = Math.max(...vals, 5), step = (c.width - 60) / vals.length;
        ctx.clearRect(0, 0, c.width, c.height);
        vals.forEach((v, i) => {
            const h = (v / max) * (c.height - 65), x = 40 + i * step + 15, y = c.height - 35 - h;
            ctx.fillStyle = '#2e7d32';
            ctx.fillRect(x, y, step - 30, h);
            ctx.fillStyle = '#212529';
            ctx.font = '12px sans-serif';
            ctx.fillText(v, x + (step - 30) / 2 - 4, y - 5);
            ctx.fillText(labels[i], x, c.height - 15);
        });
    }

    hien_thi_thong_bao();
    hien_thi_ket_ban();
    hien_thi_thong_ke();
}