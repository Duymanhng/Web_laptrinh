const du_lieu = JSON.parse(localStorage.getItem('tuong_tac_bv_mau')) || {
    thich: 0,
    khong_thich: 0
};

function cap_nhat_so() {
    document.getElementById('so_thich').textContent = du_lieu.thich;
    document.getElementById('so_khong_thich').textContent = du_lieu.khong_thich;
}

function luu_so() {
    localStorage.setItem('tuong_tac_bv_mau', JSON.stringify(du_lieu));
    cap_nhat_so();
}

document.getElementById('btn_thich').onclick = function () {
    du_lieu.thich += 1;
    luu_so();
};

document.getElementById('btn_khong_thich').onclick = function () {
    du_lieu.khong_thich += 1;
    luu_so();
};

cap_nhat_so();