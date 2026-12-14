// Lấy thông tin người dùng hiện tại từ localStorage
const nd_hien_tai = JSON.parse(localStorage.getItem('nd_hien_tai'));

// Ẩn/hiện các mục trên menu theo 3 tác nhân (Khách, Thành viên, Kiểm duyệt)
if (nd_hien_tai) {
    document.querySelectorAll('.quyen_khach').forEach(el => el.classList.add('an'));
    document.querySelectorAll('.quyen_tv').forEach(el => el.classList.remove('an'));
    const o_ten = document.getElementById('ten_nd');
    if (o_ten) o_ten.textContent = nd_hien_tai.ho_ten;

    if (nd_hien_tai.vai_tro === 'mod') {
        document.querySelectorAll('.quyen_mod').forEach(el => el.classList.remove('an'));
    }
}

// Xử lý nút Đăng xuất
const btn_dx = document.getElementById('btn_dx');
if (btn_dx) {
    btn_dx.onclick = function () {
        localStorage.removeItem('nd_hien_tai');
        window.location.href = 'dangnhap.html';
    };
}

// Nút menu 3 gạch
const btn_3gach = document.getElementById('btn_menu_3gach');
const bang_menu = document.getElementById('bang_menu_taikhoan');

if (btn_3gach && bang_menu) {
    btn_3gach.onclick = function (e) {
        e.stopPropagation();
        bang_menu.classList.toggle('an');
    };

    document.addEventListener('click', function (e) {
        if (!bang_menu.contains(e.target) && e.target !== btn_3gach) {
            bang_menu.classList.add('an');
        }
    });
}

// Ô thông báo nổi có nút X ở góc để đóng (thay thế alert mặc định trên toàn web)
function hien_thong_bao_noi(noi_dung, la_loi) {
    const cu = document.getElementById('nen_tb_noi');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_tb_noi';
    nen.className = 'nen_thong_bao_noi';

    const hop = document.createElement('div');
    hop.className = 'hop_thong_bao_noi' + (la_loi ? ' loi' : '');

    const nut_x = document.createElement('button');
    nut_x.type = 'button';
    nut_x.className = 'nut_dong_tb';
    nut_x.innerHTML = '×';
    nut_x.onclick = function () {
        nen.remove();
    };

    const chu = document.createElement('p');
    chu.style.margin = '0';
    chu.textContent = noi_dung;

    nen.onclick = function (e) {
        if (e.target === nen) nen.remove();
    };

    hop.appendChild(nut_x);
    hop.appendChild(chu);
    nen.appendChild(hop);
    document.body.appendChild(nen);
}

window.alert = function (noi_dung) {
    const chuoi = String(noi_dung || '');
    const la_loi = chuoi.includes('lỗi') || chuoi.includes('trống') || chuoi.includes('Vui lòng') || chuoi.includes('sai') || chuoi.includes('không');
    hien_thong_bao_noi(chuoi, la_loi);
};
// Khung nhập lý do báo cáo thay cho prompt/alert mặc định
window.mo_khung_bao_cao = function (ham_gui) {
    const cu = document.getElementById('nen_bc_noi');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_bc_noi';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_bao_cao_noi">
            <button type="button" id="dong_bc_x" class="nut_dong_tb" title="Đóng">×</button>
            <h3>Báo cáo nội dung vi phạm</h3>
            <p style="font-size: 0.9rem; color: #495057; margin-bottom: 10px;">Chọn nhanh hoặc nhập lý do gửi tới Kiểm duyệt viên:</p>
            <div class="nhom_goi_y_bc">
                <button type="button" class="the_goi_y_bc">Nội dung spam / quảng cáo</button>
                <button type="button" class="the_goi_y_bc">Ngôn từ không phù hợp</button>
                <button type="button" class="the_goi_y_bc">Sai chủ đề học tập</button>
                <button type="button" class="the_goi_y_bc">Link hỏng / vi phạm bản quyền</button>
            </div>
            <textarea id="o_ly_do_bc" rows="3" placeholder="Nhập chi tiết lý do báo cáo..." style="margin-bottom: 12px;"></textarea>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
                <button type="button" id="huy_bc_btn" class="nut nut_phu">Hủy</button>
                <button type="button" id="gui_bc_btn" class="nut nut_chon_do">Gửi báo cáo</button>
            </div>
        </div>
    `;
    document.body.appendChild(nen);

    const o_nhap = document.getElementById('o_ly_do_bc');
    o_nhap.focus();

    // Bấm thẻ gợi ý để điền nhanh vào ô nhập
    const ds_the = nen.querySelectorAll('.the_goi_y_bc');
    for (let i = 0; i < ds_the.length; i++) {
        ds_the[i].onclick = function () {
            o_nhap.value = this.textContent;
            o_nhap.focus();
        };
    }

    function dong() {
        nen.remove();
    }

    document.getElementById('dong_bc_x').onclick = dong;
    document.getElementById('huy_bc_btn').onclick = dong;
    nen.onclick = function (e) {
        if (e.target === nen) dong();
    };

    document.getElementById('gui_bc_btn').onclick = function () {
        const ly_do = o_nhap.value.trim();
        if (!ly_do) {
            o_nhap.style.borderColor = '#dc3545';
            o_nhap.focus();
            return;
        }
        dong();
        if (typeof ham_gui === 'function') ham_gui(ly_do);
    };
};
// Khung xác nhận nổi thay cho confirm() mặc định của trình duyệt
window.mo_khung_xac_nhan = function (tieu_de, noi_dung, ham_dong_y) {
    const cu = document.getElementById('nen_xn_chung');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_xn_chung';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_bao_cao_noi">
            <button type="button" id="dong_xn_x" class="nut_dong_tb" title="Đóng">×</button>
            <h3>${tieu_de}</h3>
            <p style="font-size: 0.95rem; color: #212529; margin-bottom: 16px;">${noi_dung}</p>
            <div style="display: flex; justify-content: flex-end; gap: 8px;">
                <button type="button" id="huy_xn_btn" class="nut nut_phu">Hủy</button>
                <button type="button" id="dong_y_xn_btn" class="nut nut_chon_do">Đồng ý</button>
            </div>
        </div>
    `;
    document.body.appendChild(nen);

    function dong() {
        nen.remove();
    }

    document.getElementById('dong_xn_x').onclick = dong;
    document.getElementById('huy_xn_btn').onclick = dong;
    nen.onclick = function (e) {
        if (e.target === nen) dong();
    };

    document.getElementById('dong_y_xn_btn').onclick = function () {
        dong();
        if (typeof ham_dong_y === 'function') ham_dong_y();
    };
};
document.addEventListener('DOMContentLoaded', function () {
    const ten_trang = window.location.pathname.split('/').pop() || 'index.html';
    const cac_link = document.querySelectorAll('#menu_chinh > a');

    cac_link.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === ten_trang || (ten_trang === 'chitiet_bv.html' && href === 'index.html')) {
            link.classList.add('dang_chon');
        }
    });
});