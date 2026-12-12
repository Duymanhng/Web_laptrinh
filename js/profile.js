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
        u.thong_bao.unshift({ noi_dung: noi_dung, thoi_gian: new Date().toLocaleString('vi-VN') });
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
        for (let i = 0; i < ds_bv.length; i++) {
            if (ds_bv[i].ma_tg === nd_goc.id) ds_bv[i].ten_tg = ten_moi;
            const ds_bl = ds_bv[i].binh_luan || [];
            for (let j = 0; j < ds_bl.length; j++) {
                if (ds_bl[j].ma_tg === nd_goc.id) ds_bl[j].ten_tg = ten_moi;
                const ds_ph = ds_bl[j].phan_hoi || [];
                for (let k = 0; k < ds_ph.length; k++) {
                    if (ds_ph[k].ma_tg === nd_goc.id) ds_ph[k].ten_tg = ten_moi;
                }
            }
        }
        localStorage.setItem('ds_bv', JSON.stringify(ds_bv));

        const ds_tn = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];
        for (let i = 0; i < ds_tn.length; i++) {
            if (ds_tn[i].ma_tg === nd_goc.id) ds_tn[i].ten_tg = ten_moi;
        }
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

        if (tb.length === 0) {
            document.getElementById('ds_thong_bao').innerHTML = '<li style="color:#6c757d;">Chưa có thông báo mới nào.</li>';
            return;
        }
        let html = '';
        for (let i = 0; i < tb.length; i++) {
            html += `<li class="hang_ngang" style="padding:8px 0;border-bottom:1px solid #dee2e6;">
                        <span>${tranh_xss_hs(tb[i].noi_dung)}</span>
                        <small style="color:#6c757d;">${tb[i].thoi_gian || ''}</small>
                     </li>`;
        }
        document.getElementById('ds_thong_bao').innerHTML = html;
    }

    document.getElementById('btn_xoa_thong_bao').onclick = function () {
        nd_goc.thong_bao = [];
        luu_nd();
        hien_thi_thong_bao();
    };

    // 3. Kết bạn 2 chiều
    function hien_thi_ket_ban() {
        ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
        nd_goc = ds_nd.find(u => u.id === nd_hien_tai.id) || nd_goc;
        nd_goc.ban_be = nd_goc.ban_be || [];
        nd_goc.loi_moi_kb = nd_goc.loi_moi_kb || [];

        // Hiển thị danh sách lời mời đang chờ
        let html_cho = '';
        let dem_cho = 0;
        for (let i = 0; i < nd_goc.loi_moi_kb.length; i++) {
            const u = ds_nd.find(x => x.id === nd_goc.loi_moi_kb[i]);
            if (u) {
                dem_cho++;
                html_cho += `<li class="hang_ngang" style="padding:8px 0;border-bottom:1px solid #dee2e6;">
                    <span><strong>${tranh_xss_hs(u.ho_ten)}</strong> (@${tranh_xss_hs(lay_ten_dn(u))}) muốn kết bạn</span>
                    <div style="display:flex;gap:6px;">
                        <button type="button" class="nut nut_chinh" onclick="xu_ly_kb('${u.id}','chap_nhan')">Chấp nhận</button>
                        <button type="button" class="nut nut_phu" onclick="xu_ly_kb('${u.id}','tu_choi')">Từ chối</button>
                    </div>
                </li>`;
            }
        }
        document.getElementById('so_loi_moi').textContent = dem_cho;
        document.getElementById('ds_loi_moi_kb').innerHTML = html_cho || '<li style="color:#6c757d;">Không có lời mời kết bạn nào đang chờ.</li>';

        // Hiển thị danh sách thành viên để tìm kiếm & kết bạn
        const tk = (document.getElementById('tim_kiem_ban').value || '').trim().toLowerCase();
        let html_ds = '';
        for (let i = 0; i < ds_nd.length; i++) {
            const u = ds_nd[i];
            if (u.id === nd_goc.id) continue;

            const ten = (u.ho_ten || '').toLowerCase();
            const user = lay_ten_dn(u).toLowerCase();
            if (tk && !ten.includes(tk) && !user.includes(tk)) continue;

            const la_ban = nd_goc.ban_be.includes(u.id);
            const da_gui = (u.loi_moi_kb || []).includes(nd_goc.id);
            const dang_cho = nd_goc.loi_moi_kb.includes(u.id);

            let nut = `<button type="button" class="nut nut_chinh" onclick="xu_ly_kb('${u.id}','gui')">+ Gửi lời mời</button>`;
            if (la_ban) nut = `<button type="button" class="nut nut_phu" onclick="xu_ly_kb('${u.id}','huy_ban')">Bạn bè (Hủy)</button>`;
            else if (da_gui) nut = `<button type="button" class="nut nut_phu" onclick="xu_ly_kb('${u.id}','huy_gui')">Đã gửi lời mời (Hủy)</button>`;
            else if (dang_cho) nut = `<button type="button" class="nut nut_chinh" onclick="xu_ly_kb('${u.id}','chap_nhan')">Chấp nhận lời mời</button>`;

            html_ds += `<li class="hang_ngang" style="padding:10px 0;border-bottom:1px solid #dee2e6;">
                <div><strong>${tranh_xss_hs(u.ho_ten)}</strong> <span style="color:#6c757d;">(@${tranh_xss_hs(lay_ten_dn(u))})</span></div>
                ${nut}
            </li>`;
        }
        document.getElementById('ds_ket_ban').innerHTML = html_ds || '<li style="color:#6c757d;">Không tìm thấy thành viên phù hợp.</li>';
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

    // 4. Thống kê & Biểu đồ Canvas cơ bản (Biểu đồ cột / Biểu đồ tròn)
    let kieu_bieu_do = 'cot';
    let du_lieu_bd = [];
    const mau_bd = ['#2e7d32', '#0ca678', '#1971c2', '#e67700', '#7048e8', '#0b7285'];

    function ve_bieu_do() {
        const c = document.getElementById('bieu_do_hoat_dong');
        if (!c || du_lieu_bd.length === 0) return;

        c.width = 680;
        c.height = 300;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);

        let tong = 0;
        for (let i = 0; i < du_lieu_bd.length; i++) tong += du_lieu_bd[i].gia_tri;

        if (kieu_bieu_do === 'cot') {
            // Vẽ trục tọa độ X, Y
            ctx.strokeStyle = '#adb5bd';
            ctx.beginPath();
            ctx.moveTo(45, 25);
            ctx.lineTo(45, 255);
            ctx.lineTo(655, 255);
            ctx.stroke();

            let max = 5;
            for (let i = 0; i < du_lieu_bd.length; i++) {
                if (du_lieu_bd[i].gia_tri > max) max = du_lieu_bd[i].gia_tri;
            }

            const buoc = (655 - 45) / du_lieu_bd.length;
            const rong_cot = 44;

            for (let i = 0; i < du_lieu_bd.length; i++) {
                const gt = du_lieu_bd[i].gia_tri;
                const cao = (gt / max) * 200;
                const x = 45 + i * buoc + (buoc - rong_cot) / 2;
                const y = 255 - cao;

                ctx.fillStyle = mau_bd[i];
                ctx.fillRect(x, y, rong_cot, cao);

                ctx.fillStyle = '#212529';
                ctx.font = 'bold 13px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(gt, x + rong_cot / 2, y - 6);

                ctx.font = '12px sans-serif';
                ctx.fillText(du_lieu_bd[i].nhan, x + rong_cot / 2, 275);
            }
        } else {
            // Vẽ biểu đồ tròn
            const cx = c.width / 2;
            const cy = c.height / 2;
            const ban_kinh = 105;

            if (tong === 0) {
                ctx.fillStyle = '#6c757d';
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('Chưa có dữ liệu hoạt động để vẽ biểu đồ', cx, cy);
                return;
            }

            let goc_bd = -Math.PI / 2;
            for (let i = 0; i < du_lieu_bd.length; i++) {
                const gt = du_lieu_bd[i].gia_tri;
                if (gt <= 0) continue;

                const goc_quet = (gt / tong) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.arc(cx, cy, ban_kinh, goc_bd, goc_bd + goc_quet);
                ctx.closePath();
                ctx.fillStyle = mau_bd[i];
                ctx.fill();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Hiển thị phần trăm trên từng miếng bánh
                const goc_giua = goc_bd + goc_quet / 2;
                const tx = cx + Math.cos(goc_giua) * (ban_kinh * 0.65);
                const ty = cy + Math.sin(goc_giua) * (ban_kinh * 0.65);
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 12px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(Math.round((gt / tong) * 100) + '%', tx, ty);

                goc_bd += goc_quet;
            }
        }
    }

    function hien_thi_thong_ke() {
        const ds_bv = JSON.parse(localStorage.getItem('ds_bv')) || [];
        const ds_tn = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];
        let so_bv = 0, tong_thich = 0, so_bl = 0;

        for (let i = 0; i < ds_bv.length; i++) {
            const bv = ds_bv[i];
            if (bv.ma_tg === nd_goc.id) {
                so_bv++;
                tong_thich += (bv.thich || []).length;
            }
            const ds_bl = bv.binh_luan || [];
            for (let j = 0; j < ds_bl.length; j++) {
                if (ds_bl[j].ma_tg === nd_goc.id) so_bl++;
                const ds_ph = ds_bl[j].phan_hoi || [];
                for (let k = 0; k < ds_ph.length; k++) {
                    if (ds_ph[k].ma_tg === nd_goc.id) so_bl++;
                }
            }
        }

        const so_tn = ds_tn.filter(t => t.ma_tg === nd_goc.id).length;
        const so_luu = ds_tn.filter(t => (t.luu_boi || []).includes(nd_goc.id)).length;
        const so_ban = nd_goc.ban_be.length;

        document.getElementById('tk_bai_viet').textContent = so_bv;
        document.getElementById('tk_luot_thich').textContent = tong_thich;
        document.getElementById('tk_binh_luan').textContent = so_bl;
        document.getElementById('tk_tai_nguyen').textContent = so_tn;
        document.getElementById('tk_da_luu').textContent = so_luu;
        document.getElementById('tk_ban_be').textContent = so_ban;

        du_lieu_bd = [
            { nhan: 'Bài viết', gia_tri: so_bv },
            { nhan: 'Lượt thích', gia_tri: tong_thich },
            { nhan: 'Bình luận', gia_tri: so_bl },
            { nhan: 'TN chia sẻ', gia_tri: so_tn },
            { nhan: 'TN đã lưu', gia_tri: so_luu },
            { nhan: 'Bạn bè', gia_tri: so_ban }
        ];

        const o_tom_tat = document.getElementById('tom_tat_bieu_do');
        if (o_tom_tat) {
            const tong_hd = so_bv + tong_thich + so_bl + so_tn + so_luu + so_ban;
            o_tom_tat.textContent = 'Tổng chỉ số hoạt động: ' + tong_hd;
        }

        const o_chu_thich = document.getElementById('chu_thich_bieu_do');
        if (o_chu_thich) {
            let html_ct = '';
            for (let i = 0; i < du_lieu_bd.length; i++) {
                html_ct += `<span class="muc_chu_thich"><span class="cham_mau" style="background:${mau_bd[i]};"></span>${du_lieu_bd[i].nhan}: <strong>${du_lieu_bd[i].gia_tri}</strong></span>`;
            }
            o_chu_thich.innerHTML = html_ct;
        }

        ve_bieu_do();
    }

    const btn_bd_cot = document.getElementById('btn_bd_cot');
    const btn_bd_tron = document.getElementById('btn_bd_tron');
    if (btn_bd_cot && btn_bd_tron) {
        btn_bd_cot.onclick = function () {
            kieu_bieu_do = 'cot';
            btn_bd_cot.classList.add('dang_chon');
            btn_bd_tron.classList.remove('dang_chon');
            ve_bieu_do();
        };
        btn_bd_tron.onclick = function () {
            kieu_bieu_do = 'tron';
            btn_bd_tron.classList.add('dang_chon');
            btn_bd_cot.classList.remove('dang_chon');
            ve_bieu_do();
        };
    }

    hien_thi_thong_bao();
    hien_thi_ket_ban();
    hien_thi_thong_ke();
}