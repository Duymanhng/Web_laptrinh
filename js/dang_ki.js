document.getElementById('form_dk').onsubmit = function (e) {
    e.preventDefault();
    const ho_ten = document.getElementById('ho_ten_dk').value.trim();
    const tk = document.getElementById('tk_dk').value.trim();
    const mk = document.getElementById('mk_dk').value;
    const nhap_lai_mk = document.getElementById('nhap_lai_mk').value;

    if (tk.length < 4 || tk.length > 20 || /\s/.test(tk)) {
        alert('Tên đăng nhập phải từ 4-20 ký tự, viết liền không dấu!');
        return;
    }

    if (mk.length < 6) {
        alert('Mật khẩu phải có tối thiểu 6 ký tự!');
        return;
    }

    if (mk !== nhap_lai_mk) {
        alert('Mật khẩu nhập lại không khớp!');
        return;
    }

    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [
        { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
        { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' }
    ];

    if (ds_nd.some(item => item.tk === tk)) {
        alert('Tên đăng nhập này đã tồn tại!');
        return;
    }

    ds_nd.push({
        id: 'u' + Date.now(),
        ho_ten: ho_ten,
        tk: tk,
        mk: mk,
        vai_tro: 'user'
    });

    localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
    alert('Đăng ký thành công! Vui lòng đăng nhập.');
    window.location.href = 'dangnhap.html';
};