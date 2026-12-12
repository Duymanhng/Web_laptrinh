function hien_thong_bao_dk(noi_dung) {
    const cu = document.getElementById('nen_tb_dk');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_tb_dk';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_thong_bao_noi loi">
            <button type="button" id="dong_tb_dk" class="nut_dong_tb" title="Đóng">×</button>
            <p>${noi_dung}</p>
        </div>
    `;
    document.body.appendChild(nen);

    const dong = () => nen.remove();
    document.getElementById('dong_tb_dk').onclick = dong;
    nen.onclick = e => { if (e.target === nen) dong(); };
}

document.getElementById('form_dk').onsubmit = function (e) {
    e.preventDefault();
    const ho_ten = document.getElementById('ho_ten_dk').value.trim();
    const tk = document.getElementById('tk_dk').value.trim();
    const mk = document.getElementById('mk_dk').value.trim();
    const nhap_lai = document.getElementById('nhap_lai_mk').value.trim();

    if (ho_ten.length < 2) return hien_thong_bao_dk('Họ tên phải có ít nhất 2 ký tự!');
    if (tk.length < 4 || tk.length > 20 || tk.includes(' ')) return hien_thong_bao_dk('Tên đăng nhập từ 4-20 ký tự và không chứa dấu cách!');
    if (mk.length < 6) return hien_thong_bao_dk('Mật khẩu phải có ít nhất 6 ký tự!');
    if (mk !== nhap_lai) return hien_thong_bao_dk('Mật khẩu nhập lại không khớp!');

    const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [
        { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
        { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' }
    ];
    if (ds_nd.some(nd => nd.tk === tk)) return hien_thong_bao_dk('Tên đăng nhập đã tồn tại!');

    const nd_moi = { id: 'u' + Date.now(), ho_ten, tk, mk, vai_tro: 'user', ban_be: [], thong_bao: [] };
    ds_nd.push(nd_moi);
    localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
    localStorage.setItem('nd_hien_tai', JSON.stringify(nd_moi));
    window.location.href = 'index.html';
};