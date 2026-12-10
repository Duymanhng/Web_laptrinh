const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [
    { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
    { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' }
];
localStorage.setItem('ds_nd', JSON.stringify(ds_nd));

document.getElementById('form_dn').onsubmit = function (e) {
    e.preventDefault();
    const tk = document.getElementById('tk_dn').value.trim();
    const mk = document.getElementById('mk_dn').value.trim();

    const nd_tim = ds_nd.find(nd => nd.tk === tk && nd.mk === mk);
    if (!nd_tim) {
        alert('Sai tên đăng nhập hoặc mật khẩu!');
        return;
    }

    localStorage.setItem('nd_hien_tai', JSON.stringify(nd_tim));
    window.location.href = 'index.html';
};