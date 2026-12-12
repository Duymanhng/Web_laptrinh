function lay_ten_dn(u) {
    if (!u) return '';
    return u.tai_khoan || u.ten_dn || u.username || u.ten_dang_nhap || u.tk || '';
}

function tranh_xss_hs(s) {
    return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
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

    // 4. Thống kê & Biểu đồ trực quan (Canvas HiDPI hỗ trợ Biểu đồ cột / Tròn + Hover Tooltip)
    let kieu_bieu_do = 'cot';
    let du_lieu_bieu_do = [];
    let vi_tri_hover = -1;
    let vung_tuong_tac = [];

    const bang_mau_bd = [
        { chinh: '#2e7d32', nhat: '#66bb6a' },
        { chinh: '#0ca678', nhat: '#38d9a9' },
        { chinh: '#1971c2', nhat: '#4dabf7' },
        { chinh: '#e67700', nhat: '#ffa94d' },
        { chinh: '#7048e8', nhat: '#9775fa' },
        { chinh: '#0b7285', nhat: '#22b8cf' }
    ];

    function ve_hinh_chu_nhat_bo_tren(ctx, x, y, w, h, r) {
        if (h <= 0) return;
        const bk = Math.min(r, w / 2, h);
        ctx.beginPath();
        ctx.moveTo(x, y + h);
        ctx.lineTo(x, y + bk);
        ctx.quadraticCurveTo(x, y, x + bk, y);
        ctx.lineTo(x + w - bk, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + bk);
        ctx.lineTo(x + w, y + h);
        ctx.closePath();
    }

    function ve_tooltip(ctx, cw, ch, tx, ty, dong1, dong2) {
        ctx.save();
        ctx.font = '600 12px "Segoe UI", sans-serif';
        const w1 = ctx.measureText(dong1).width;
        ctx.font = '400 11.5px "Segoe UI", sans-serif';
        const w2 = ctx.measureText(dong2).width;
        const bw = Math.max(w1, w2) + 22;
        const bh = 46;
        let bx = tx - bw / 2;
        let by = ty - bh - 12;
        if (bx < 8) bx = 8;
        if (bx + bw > cw - 8) bx = cw - bw - 8;
        if (by < 8) by = ty + 14;

        ctx.shadowColor = 'rgba(0, 0, 0, 0.16)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;
        ctx.fillStyle = '#212529';
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(bx, by, bw, bh, 7);
        } else {
            ctx.rect(bx, by, bw, bh);
        }
        ctx.fill();
        ctx.restore();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffffff';
        ctx.font = '600 12px "Segoe UI", sans-serif';
        ctx.fillText(dong1, bx + 11, by + 18);
        ctx.fillStyle = '#ced4da';
        ctx.font = '400 11.5px "Segoe UI", sans-serif';
        ctx.fillText(dong2, bx + 11, by + 35);
    }

    function ve_bieu_do() {
        const c = document.getElementById('bieu_do_hoat_dong');
        if (!c || du_lieu_bieu_do.length === 0) return;

        const dpr = window.devicePixelRatio || 1;
        const rect = c.getBoundingClientRect();
        const cw = Math.max(rect.width || 680, 300);
        const ch = Math.max(rect.height || 310, 240);
        c.width = Math.round(cw * dpr);
        c.height = Math.round(ch * dpr);

        const ctx = c.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        vung_tuong_tac = [];

        const tong = du_lieu_bieu_do.reduce((s, d) => s + d.gia_tri, 0);

        if (kieu_bieu_do === 'cot') {
            const padL = 44, padR = 20, padT = 30, padB = 46;
            const plotW = cw - padL - padR;
            const plotH = ch - padT - padB;
            const maxRaw = Math.max(...du_lieu_bieu_do.map(d => d.gia_tri), 1);
            const soVach = 4;
            const buocGiaTri = Math.max(1, Math.ceil(maxRaw / soVach));
            const maxAxis = buocGiaTri * soVach;

            // Lưới ngang + Nhãn trục Y
            ctx.font = '11.5px "Segoe UI", sans-serif';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            for (let k = 0; k <= soVach; k++) {
                const valTick = k * buocGiaTri;
                const yTick = padT + plotH - (valTick / maxAxis) * plotH;
                ctx.save();
                ctx.strokeStyle = k === 0 ? '#adb5bd' : '#e9ecef';
                ctx.lineWidth = k === 0 ? 1.2 : 1;
                if (k > 0) ctx.setLineDash([4, 4]);
                ctx.beginPath();
                ctx.moveTo(padL, yTick);
                ctx.lineTo(cw - padR, yTick);
                ctx.stroke();
                ctx.restore();

                ctx.fillStyle = '#6c757d';
                ctx.fillText(String(valTick), padL - 8, yTick);
            }

            const slotW = plotW / du_lieu_bieu_do.length;
            const barW = Math.min(54, Math.max(22, slotW * 0.54));

            du_lieu_bieu_do.forEach((item, i) => {
                const x = padL + i * slotW + (slotW - barW) / 2;
                const barH = item.gia_tri > 0 ? Math.max(6, (item.gia_tri / maxAxis) * plotH) : 0;
                const y = padT + plotH - barH;
                const isHover = i === vi_tri_hover;

                // Nền rãnh mờ giúp dễ so sánh tỷ lệ
                ctx.fillStyle = isHover ? '#edf2f7' : '#f4f6f8';
                ve_hinh_chu_nhat_bo_tren(ctx, x, padT, barW, plotH, 7);
                ctx.fill();

                if (barH > 0) {
                    ctx.save();
                    if (isHover) {
                        ctx.shadowColor = item.mau.chinh + '55';
                        ctx.shadowBlur = 12;
                        ctx.shadowOffsetY = 2;
                    }
                    const grad = ctx.createLinearGradient(x, y, x, padT + plotH);
                    grad.addColorStop(0, item.mau.nhat);
                    grad.addColorStop(1, item.mau.chinh);
                    ctx.fillStyle = grad;
                    ve_hinh_chu_nhat_bo_tren(ctx, x, y, barW, barH, 7);
                    ctx.fill();
                    ctx.restore();
                }

                // Giá trị trên đỉnh cột
                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                ctx.font = isHover ? '700 13.5px "Segoe UI", sans-serif' : '700 12.5px "Segoe UI", sans-serif';
                ctx.fillStyle = isHover ? item.mau.chinh : '#212529';
                ctx.fillText(String(item.gia_tri), x + barW / 2, y - 6);

                // Nhãn dưới trục X
                ctx.textBaseline = 'top';
                ctx.font = isHover ? '700 11.5px "Segoe UI", sans-serif' : '600 11.5px "Segoe UI", sans-serif';
                ctx.fillStyle = isHover ? '#1b5e20' : '#495057';
                ctx.fillText(cw < 480 ? item.nhan_ngan : item.nhan, x + barW / 2, padT + plotH + 10);

                vung_tuong_tac.push({ kieu: 'cot', idx: i, x: x - 6, y: padT, w: barW + 12, h: plotH + 28, tx: x + barW / 2, ty: y });
            });

            if (vi_tri_hover >= 0 && vung_tuong_tac[vi_tri_hover]) {
                const d = du_lieu_bieu_do[vi_tri_hover];
                const pct = tong > 0 ? Math.round((d.gia_tri / tong) * 100) : 0;
                const hit = vung_tuong_tac[vi_tri_hover];
                ve_tooltip(ctx, cw, ch, hit.tx, hit.ty, `${d.nhan}: ${d.gia_tri}`, `Chiếm ${pct}% tổng hoạt động`);
            }
        } else {
            // Biểu đồ tròn (Donut) trực quan tỷ trọng đóng góp
            const cx = cw / 2;
            const cy = ch / 2;
            const rNgoai = Math.min(cw, ch) * 0.37;
            const rTrong = rNgoai * 0.56;

            if (tong === 0) {
                ctx.beginPath();
                ctx.arc(cx, cy, rNgoai, 0, Math.PI * 2);
                ctx.arc(cx, cy, rTrong, 0, Math.PI * 2, true);
                ctx.fillStyle = '#e9ecef';
                ctx.fill();

                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = '#6c757d';
                ctx.font = '600 14px "Segoe UI", sans-serif';
                ctx.fillText('Chưa có hoạt động nào', cx, cy);
                return;
            }

            let gocBd = -Math.PI / 2;
            du_lieu_bieu_do.forEach((item, i) => {
                if (item.gia_tri <= 0) return;
                const gocQuet = (item.gia_tri / tong) * Math.PI * 2;
                const gocGiua = gocBd + gocQuet / 2;
                const isHover = i === vi_tri_hover;
                const dich = isHover ? 7 : 0;
                const dx = Math.cos(gocGiua) * dich;
                const dy = Math.sin(gocGiua) * dich;

                ctx.save();
                ctx.beginPath();
                ctx.arc(cx + dx, cy + dy, rNgoai, gocBd, gocBd + gocQuet);
                ctx.arc(cx + dx, cy + dy, rTrong, gocBd + gocQuet, gocBd, true);
                ctx.closePath();
                ctx.fillStyle = item.mau.chinh;
                if (isHover) {
                    ctx.shadowColor = 'rgba(0,0,0,0.22)';
                    ctx.shadowBlur = 10;
                }
                ctx.fill();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2.5;
                ctx.stroke();
                ctx.restore();

                if (gocQuet >= 0.35) {
                    const rNhan = (rNgoai + rTrong) / 2;
                    const nx = cx + dx + Math.cos(gocGiua) * rNhan;
                    const ny = cy + dy + Math.sin(gocGiua) * rNhan;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillStyle = '#ffffff';
                    ctx.font = '700 11.5px "Segoe UI", sans-serif';
                    ctx.fillText(Math.round((item.gia_tri / tong) * 100) + '%', nx, ny);
                }

                vung_tuong_tac.push({
                    kieu: 'tron',
                    idx: i,
                    cx, cy, rTrong, rNgoai: rNgoai + 10,
                    gocBd, gocKt: gocBd + gocQuet,
                    tx: cx + Math.cos(gocGiua) * (rNgoai + 6),
                    ty: cy + Math.sin(gocGiua) * (rNgoai + 6)
                });
                gocBd += gocQuet;
            });

            // Chỉ số tổng ở tâm biểu đồ Donut
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#1b5e20';
            ctx.font = '700 22px "Segoe UI", sans-serif';
            ctx.fillText(String(tong), cx, cy - 8);
            ctx.fillStyle = '#6c757d';
            ctx.font = '600 11.5px "Segoe UI", sans-serif';
            ctx.fillText('Tổng hoạt động', cx, cy + 12);

            const hitTron = vung_tuong_tac.find(h => h.idx === vi_tri_hover);
            if (hitTron) {
                const d = du_lieu_bieu_do[hitTron.idx];
                const pct = Math.round((d.gia_tri / tong) * 100);
                ve_tooltip(ctx, cw, ch, hitTron.tx, hitTron.ty, `${d.nhan}: ${d.gia_tri}`, `Chiếm ${pct}% tổng hoạt động`);
            }
        }
    }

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

        du_lieu_bieu_do = [
            { nhan: 'Bài viết', nhan_ngan: 'Bài viết', gia_tri: so_bv, mau: bang_mau_bd[0] },
            { nhan: 'Lượt thích', nhan_ngan: 'Thích', gia_tri: tong_thich, mau: bang_mau_bd[1] },
            { nhan: 'Bình luận', nhan_ngan: 'B.luận', gia_tri: so_bl, mau: bang_mau_bd[2] },
            { nhan: 'TN chia sẻ', nhan_ngan: 'Chia sẻ', gia_tri: so_tn, mau: bang_mau_bd[3] },
            { nhan: 'TN đã lưu', nhan_ngan: 'Đã lưu', gia_tri: so_luu, mau: bang_mau_bd[4] },
            { nhan: 'Bạn bè', nhan_ngan: 'Bạn bè', gia_tri: so_ban, mau: bang_mau_bd[5] }
        ];

        const tong_hd = du_lieu_bieu_do.reduce((s, d) => s + d.gia_tri, 0);
        const o_tom_tat = document.getElementById('tom_tat_bieu_do');
        if (o_tom_tat) {
            o_tom_tat.textContent = `Tổng tương tác & đóng góp: ${tong_hd} (di chuột vào biểu đồ để xem chi tiết)`;
        }

        const o_chu_thich = document.getElementById('chu_thich_bieu_do');
        if (o_chu_thich) {
            o_chu_thich.innerHTML = du_lieu_bieu_do.map(d =>
                `<span class="muc_chu_thich"><span class="cham_mau" style="background:${d.mau.chinh};"></span>${d.nhan}: <strong>${d.gia_tri}</strong></span>`
            ).join('');
        }

        ve_bieu_do();
    }

    const canvas_bd = document.getElementById('bieu_do_hoat_dong');
    if (canvas_bd) {
        canvas_bd.addEventListener('mousemove', function (e) {
            const rect = canvas_bd.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            let tim_thay = -1;

            if (kieu_bieu_do === 'cot') {
                const hit = vung_tuong_tac.find(v => mx >= v.x && mx <= v.x + v.w && my >= v.y && my <= v.y + v.h);
                if (hit) tim_thay = hit.idx;
            } else {
                const first = vung_tuong_tac[0];
                if (first) {
                    const dx = mx - first.cx;
                    const dy = my - first.cy;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist >= first.rTrong && dist <= first.rNgoai) {
                        let angle = Math.atan2(dy, dx);
                        if (angle < -Math.PI / 2) angle += Math.PI * 2;
                        const hit = vung_tuong_tac.find(v => angle >= v.gocBd && angle <= v.gocKt);
                        if (hit) tim_thay = hit.idx;
                    }
                }
            }
            if (tim_thay !== vi_tri_hover) {
                vi_tri_hover = tim_thay;
                canvas_bd.style.cursor = tim_thay >= 0 ? 'pointer' : 'default';
                ve_bieu_do();
            }
        });

        canvas_bd.addEventListener('mouseleave', function () {
            if (vi_tri_hover !== -1) {
                vi_tri_hover = -1;
                canvas_bd.style.cursor = 'default';
                ve_bieu_do();
            }
        });
    }

    const btn_bd_cot = document.getElementById('btn_bd_cot');
    const btn_bd_tron = document.getElementById('btn_bd_tron');
    if (btn_bd_cot && btn_bd_tron) {
        btn_bd_cot.onclick = function () {
            kieu_bieu_do = 'cot';
            vi_tri_hover = -1;
            btn_bd_cot.classList.add('dang_chon');
            btn_bd_tron.classList.remove('dang_chon');
            ve_bieu_do();
        };
        btn_bd_tron.onclick = function () {
            kieu_bieu_do = 'tron';
            vi_tri_hover = -1;
            btn_bd_tron.classList.add('dang_chon');
            btn_bd_cot.classList.remove('dang_chon');
            ve_bieu_do();
        };
    }

    window.addEventListener('resize', ve_bieu_do);

    hien_thi_thong_bao();
    hien_thi_ket_ban();
    hien_thi_thong_ke();
}