document.getElementById('form_dn').onsubmit = function (e) {
    e.preventDefault();
    const tk = document.getElementById('tk_dn').value.trim();
    const mk = document.getElementById('mk_dn').value.trim();

    if (!tk || !mk) {
        alert('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!');
        return;
    }

    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [
        { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
        { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'admin' }
    ];

    const nd = ds_nd.find(item => item.tk === tk && item.mk === mk);
    if (!nd) {
        alert('Sai tên đăng nhập hoặc mật khẩu!');
        return;
    }

    localStorage.setItem('nd_hien_tai', JSON.stringify(nd));
    window.location.href = 'index.html';
};