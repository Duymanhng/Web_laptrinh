// Lấy thông tin người dùng hiện tại từ localStorage
const nd_hien_tai = JSON.parse(localStorage.getItem('nd_hien_tai'));

// Ẩn/hiện các mục trên menu theo 3 tác nhân (Khách, Thành viên, Kiểm duyệt)
if (nd_hien_tai) {
    document.querySelectorAll('.quyen_khach').forEach(el => el.classList.add('an'));
    document.querySelectorAll('.quyen_tv').forEach(el => el.classList.remove('an'));
    document.getElementById('ten_nd').textContent = nd_hien_tai.ho_ten;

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

// nut menu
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