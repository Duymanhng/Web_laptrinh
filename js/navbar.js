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