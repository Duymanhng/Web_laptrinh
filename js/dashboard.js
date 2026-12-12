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

ds_bv_db.forEach(bv => {
    tong_thich_db += (bv.thich || []).length;
    const ds_bl = bv.binh_luan || [];
    tong_bl_db += ds_bl.reduce((tong, bl) => tong + 1 + (bl.phan_hoi ? bl.phan_hoi.length : 0), 0);
});

const tong_luu_db = ds_tn_db.reduce((tong, tn) => tong + (tn.luu_boi || []).length, 0);

document.getElementById('db_thanh_vien').textContent = ds_nd_db.length;
document.getElementById('db_bai_viet').textContent = ds_bv_db.length;
document.getElementById('db_luot_thich').textContent = tong_thich_db;
document.getElementById('db_binh_luan').textContent = tong_bl_db;
document.getElementById('db_tai_nguyen').textContent = ds_tn_db.length;
document.getElementById('db_luot_luu').textContent = tong_luu_db;

// 2. Vẽ biểu đồ cột trên Canvas
const mau_db = ['#228be6', '#0ca678', '#1971c2', '#e67700', '#7048e8', '#0b7285'];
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

    ctx.strokeStyle = '#adb5bd';
    ctx.beginPath();
    ctx.moveTo(45, 25);
    ctx.lineTo(45, 260);
    ctx.lineTo(675, 260);
    ctx.stroke();

    const max = Math.max(5, ...du_lieu_db.map(d => d.gia_tri));
    const buoc = (675 - 45) / du_lieu_db.length;
    const rong_cot = 46;

    du_lieu_db.forEach((muc, i) => {
        const cao = (muc.gia_tri / max) * 205;
        const x = 45 + i * buoc + (buoc - rong_cot) / 2;
        const y = 260 - cao;

        ctx.fillStyle = mau_db[i];
        ctx.fillRect(x, y, rong_cot, cao);

        ctx.fillStyle = '#212529';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(muc.gia_tri, x + rong_cot / 2, y - 6);

        ctx.font = '12px sans-serif';
        ctx.fillText(muc.nhan, x + rong_cot / 2, 280);
    });
}

// Hiển thị chú thích màu bên dưới biểu đồ
document.getElementById('chu_thich_dashboard').innerHTML = du_lieu_db
    .map((muc, i) => `<span><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${mau_db[i]};margin-right:5px;"></span>${muc.nhan}: <strong>${muc.gia_tri}</strong></span>`)
    .join('');

// 3. Hiển thị Top 5 bài thảo luận có tổng tương tác (Thích + Bình luận) cao nhất
function hien_thi_top_bai_viet() {
    const khung = document.getElementById('ds_top_bai_viet');
    const ds_cong_khai = ds_bv_db.filter(bv => bv.pham_vi === 'public');

    if (ds_cong_khai.length === 0) {
        khung.innerHTML = '<li style="color: #6c757d;">Chưa có bài thảo luận công khai nào.</li>';
        return;
    }

    ds_cong_khai.sort((a, b) =>
        ((b.thich || []).length + (b.binh_luan || []).length) -
        ((a.thich || []).length + (a.binh_luan || []).length)
    );

    khung.innerHTML = ds_cong_khai.slice(0, 5).map((bv, i) => `
        <li class="hang_ngang" style="padding: 10px 0; border-bottom: 1px solid #dee2e6;">
            <div>
                <a href="chitiet_bv.html?id=${encodeURIComponent(bv.id)}" style="font-weight: 600; color: #228be6; text-decoration: none;">
                    #${i + 1}. ${tranh_xss_db(bv.tieu_de)}
                </a>
                <div style="font-size: 0.85rem; color: #6c757d;">Tác giả: ${tranh_xss_db(bv.ten_tg)}</div>
            </div>
            <div style="font-size: 0.9rem; color: #495057;">
                👍 ${(bv.thich || []).length}  |  💬 ${(bv.binh_luan || []).length}
            </div>
        </li>
    `).join('');
}

ve_bieu_do_db();
hien_thi_top_bai_viet();