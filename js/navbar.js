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