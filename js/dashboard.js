function tranh_xss_db(s) {
    return String(s || '')
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"');
}

const ds_nd_db = JSON.parse(localStorage.getItem('ds_nd')) || [];
const ds_bv_db = JSON.parse(localStorage.getItem('ds_bv')) || [];
const ds_tn_db = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];

// 1. Tính toán các chỉ số toàn hệ thống
let tong_thich_db = 0;
let tong_bl_db = 0;

for (let i = 0; i < ds_bv_db.length; i++) {
    const bv = ds_bv_db[i];
    tong_thich_db += (bv.thich || []).length;

    const ds_bl = bv.binh_luan || [];
    tong_bl_db += ds_bl.length;
    for (let j = 0; j < ds_bl.length; j++) {
        tong_bl_db += (ds_bl[j].phan_hoi || []).length;
    }
}

let tong_luu_db = 0;
for (let i = 0; i < ds_tn_db.length; i++) {
    tong_luu_db += (ds_tn_db[i].luu_boi || []).length;
}

document.getElementById('db_thanh_vien').textContent = ds_nd_db.length;
document.getElementById('db_bai_viet').textContent = ds_bv_db.length;
document.getElementById('db_luot_thich').textContent = tong_thich_db;
document.getElementById('db_binh_luan').textContent = tong_bl_db;
document.getElementById('db_tai_nguyen').textContent = ds_tn_db.length;
document.getElementById('db_luot_luu').textContent = tong_luu_db;

// 2. Vẽ biểu đồ cột / biểu đồ tròn trên Canvas
let kieu_bd_db = 'cot';
const mau_db = ['#2e7d32', '#0ca678', '#1971c2', '#e67700', '#7048e8', '#0b7285'];
const du_lieu_db = [
    { nhan: 'Thành viên', gia_tri: ds_nd_db.length },
    { nhan: 'Bài viết', gia_tri: ds_bv_db.length },
    { nhan: 'Lượt thích', gia_tri: tong_thich_db },
    { nhan: 'Bình luận', gia_tri: tong_bl_db },
    { nhan: 'Tài nguyên', gia_tri: ds_tn_db.length },
    { nhan: 'Lượt lưu', gia_tri: tong_luu_db }
];

function ve_bieu_do_db() {
    const c = document.getElementById('canvas_dashboard');
    if (!c) return;

    c.width = 700;
    c.height = 310;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);

    let tong = 0;
    for (let i = 0; i < du_lieu_db.length; i++) tong += du_lieu_db[i].gia_tri;

    if (kieu_bd_db === 'cot') {
        ctx.strokeStyle = '#adb5bd';
        ctx.beginPath();
        ctx.moveTo(45, 25);
        ctx.lineTo(45, 260);
        ctx.lineTo(675, 260);
        ctx.stroke();

        let max = 5;
        for (let i = 0; i < du_lieu_db.length; i++) {
            if (du_lieu_db[i].gia_tri > max) max = du_lieu_db[i].gia_tri;
        }

        const buoc = (675 - 45) / du_lieu_db.length;
        const rong_cot = 46;

        for (let i = 0; i < du_lieu_db.length; i++) {
            const gt = du_lieu_db[i].gia_tri;
            const cao = (gt / max) * 205;
            const x = 45 + i * buoc + (buoc - rong_cot) / 2;
            const y = 260 - cao;

            ctx.fillStyle = mau_db[i];
            ctx.fillRect(x, y, rong_cot, cao);

            ctx.fillStyle = '#212529';
            ctx.font = 'bold 13px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(gt, x + rong_cot / 2, y - 6);

            ctx.font = '12px sans-serif';
            ctx.fillText(du_lieu_db[i].nhan, x + rong_cot / 2, 280);
        }
    } else {
        const cx = c.width / 2;
        const cy = c.height / 2;
        const ban_kinh = 110;

        if (tong === 0) {
            ctx.fillStyle = '#6c757d';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Chưa có dữ liệu thống kê', cx, cy);
            return;
        }

        let goc_bd = -Math.PI / 2;
        for (let i = 0; i < du_lieu_db.length; i++) {
            const gt = du_lieu_db[i].gia_tri;
            if (gt <= 0) continue;

            const goc_quet = (gt / tong) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, ban_kinh, goc_bd, goc_bd + goc_quet);
            ctx.closePath();
            ctx.fillStyle = mau_db[i];
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();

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

// Hiển thị chú thích màu bên dưới biểu đồ
let html_ct_db = '';
for (let i = 0; i < du_lieu_db.length; i++) {
    html_ct_db += `<span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${mau_db[i]};margin-right:5px;"></span>${du_lieu_db[i].nhan}: <strong>${du_lieu_db[i].gia_tri}</strong></span>`;
}
document.getElementById('chu_thich_dashboard').innerHTML = html_ct_db;

document.getElementById('btn_db_cot').onclick = function () {
    kieu_bd_db = 'cot';
    this.className = 'nut nut_chinh';
    document.getElementById('btn_db_tron').className = 'nut nut_phu';
    ve_bieu_do_db();
};

document.getElementById('btn_db_tron').onclick = function () {
    kieu_bd_db = 'tron';
    this.className = 'nut nut_chinh';
    document.getElementById('btn_db_cot').className = 'nut nut_phu';
    ve_bieu_do_db();
};

// 3. Hiển thị Top 5 bài thảo luận có tổng tương tác (Thích + Bình luận) cao nhất
function hien_thi_top_bai_viet() {
    const khung = document.getElementById('ds_top_bai_viet');
    const ds_cong_khai = ds_bv_db.filter(bv => bv.pham_vi === 'public');

    if (ds_cong_khai.length === 0) {
        khung.innerHTML = '<li style="color: #6c757d;">Chưa có bài thảo luận công khai nào.</li>';
        return;
    }

    ds_cong_khai.sort(function (a, b) {
        const diem_a = (a.thich || []).length + (a.binh_luan || []).length;
        const diem_b = (b.thich || []).length + (b.binh_luan || []).length;
        return diem_b - diem_a;
    });

    const top = ds_cong_khai.slice(0, 5);
    let html = '';
    for (let i = 0; i < top.length; i++) {
        const bv = top[i];
        const so_thich = (bv.thich || []).length;
        const so_bl = (bv.binh_luan || []).length;
        html += `<li class="hang_ngang" style="padding: 10px 0; border-bottom: 1px solid #dee2e6;">
            <div>
                <a href="chitiet_bv.html?id=${bv.id}" style="font-weight: 600; color: var(--mau_chinh); text-decoration: none;">
                    #${i + 1}. ${tranh_xss_db(bv.tieu_de)}
                </a>
                <div style="font-size: 0.85rem; color: #6c757d;">Tác giả: ${tranh_xss_db(bv.ten_tg)}</div>
            </div>
            <div style="font-size: 0.9rem; color: #495057;">
                👍 ${so_thich}  |  💬 ${so_bl}
            </div>
        </li>`;
    }
    khung.innerHTML = html;
}

ve_bieu_do_db();
hien_thi_top_bai_viet();