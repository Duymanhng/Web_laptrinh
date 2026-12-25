const nd_hien_tai = JSON.parse(localStorage.getItem('nd_hien_tai'));

if (nd_hien_tai) {
    document.querySelectorAll('.chi_khach').forEach(el => el.classList.add('an'));
    document.querySelectorAll('.chi_tv').forEach(el => el.classList.remove('an'));

    const o_ten = document.getElementById('ten_nd');
    if (o_ten) {
        o_ten.textContent = nd_hien_tai.ho_ten || nd_hien_tai.tk;
    }
}

const muc_admin = document.querySelectorAll('.chi_admin');
const la_admin = nd_hien_tai && nd_hien_tai.vai_tro === 'admin';

muc_admin.forEach(el => {
    el.classList.toggle('an', !la_admin);
});

const btn_dx = document.getElementById('btn_dx');
if (btn_dx) {
    btn_dx.onclick = function () {
        localStorage.removeItem('nd_hien_tai');
        window.location.href = 'index.html';
    };
}