function hien_thong_bao_dn(noi_dung) {
    const cu = document.getElementById('nen_tb_dn');
    if (cu) cu.remove();

    const nen = document.createElement('div');
    nen.id = 'nen_tb_dn';
    nen.className = 'nen_thong_bao_noi';
    nen.innerHTML = `
        <div class="hop_thong_bao_noi loi">
            <button type="button" id="dong_tb_dn" class="nut_dong_tb" title="Đóng">×</button>
            <p>${noi_dung}</p>
        </div>
    `;
    document.body.appendChild(nen);

    const dong = () => nen.remove();
    document.getElementById('dong_tb_dn').onclick = dong;
    nen.onclick = e => { if (e.target === nen) dong(); };
}

const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [
    { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
    { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' },
    { id: 'u3', ho_ten: 'Hoài Nam', tk: 'hoainam', mk: '123456', vai_tro: 'mod' }
];
if (!ds_nd.some(u => u.tk === 'hoainam')) {
    ds_nd.push({ id: 'u3', ho_ten: 'Hoài Nam', tk: 'hoainam', mk: '123456', vai_tro: 'mod' });
}
localStorage.setItem('ds_nd', JSON.stringify(ds_nd));

document.getElementById('form_dn').onsubmit = function (e) {
    e.preventDefault();
    const tk = document.getElementById('tk_dn').value.trim();
    const mk = document.getElementById('mk_dn').value.trim();

    const nd_tim = ds_nd.find(nd => nd.tk === tk && nd.mk === mk);
    if (!nd_tim) {
        return hien_thong_bao_dn('Sai tên đăng nhập hoặc mật khẩu!');
    }

    localStorage.setItem('nd_hien_tai', JSON.stringify(nd_tim));
    window.location.href = 'index.html';
};