document.getElementById('form_dk').onsubmit = function (e) {
    e.preventDefault();
    const ho_ten = document.getElementById('ho_ten_dk').value.trim();
    const tk = document.getElementById('tk_dk').value.trim();
    const mk = document.getElementById('mk_dk').value.trim();
    const nhap_lai = document.getElementById('nhap_lai_mk').value.trim();

    if (ho_ten.length < 2) {
        alert('Họ tên phải có ít nhất 2 ký tự!');
        return;
    }
    if (tk.length < 4 || tk.length > 20 || tk.includes(' ')) {
        alert('Tên đăng nhập từ 4-20 ký tự và không chứa dấu cách!');
        return;
    }
    if (mk.length < 6) {
        alert('Mật khẩu phải có ít nhất 6 ký tự!');
        return;
    }
    if (mk !== nhap_lai) {
        alert('Mật khẩu nhập lại không khớp!');
        return;
    }

    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [
        { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
        { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' }
    ];
    if (ds_nd.some(nd => nd.tk === tk)) {
        alert('Tên đăng nhập đã tồn tại!');
        return;
    }

    const nd_moi = { id: 'u' + Date.now(), ho_ten, tk, mk, vai_tro: 'user' };
    ds_nd.push(nd_moi);
    localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
    localStorage.setItem('nd_hien_tai', JSON.stringify(nd_moi));
    window.location.href = 'index.html';
};