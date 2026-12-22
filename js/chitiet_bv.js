const ds_bai = {
    '1': {
        tieu_de: 'Hỏi về cách dùng localStorage để lưu dữ liệu trong JavaScript',
        tac_gia: 'Nguyễn Duy Mạnh',
        pham_vi: 'Công khai · 20/12/2026',
        noi_dung: 'Mọi người cho mình hỏi khi lưu mảng object bằng localStorage.setItem thì cần dùng JSON.stringify như thế nào để đọc lại không bị lỗi undefined ạ?'
    },
    '2': {
        tieu_de: 'Tổng hợp đề cương ôn tập môn Lập trình mạng cuối kỳ',
        tac_gia: 'Quản Trị Viên',
        pham_vi: 'Công khai · 21/12/2026',
        noi_dung: 'Mình chia sẻ nhanh các phần trọng tâm về giao thức TCP/UDP, mô hình Client-Server và bài tập Socket để cả lớp cùng ôn thi.'
    },
    '3': {
        tieu_de: 'Kinh nghiệm căn chỉnh Flexbox và Grid trong CSS thuần',
        tac_gia: 'Phạm Hoài Nam',
        pham_vi: 'Công khai · 22/12/2026',
        noi_dung: 'Khi làm giao diện web tĩnh không dùng Bootstrap, mọi người thường dùng Flexbox cho header/card và Grid cho lưới thống kê như thế nào cho gọn?'
    },
    '4': {
        tieu_de: 'Cách xử lý conflict khi làm việc nhóm bằng GitHub',
        tac_gia: 'Nguyễn Duy Mạnh',
        pham_vi: 'Công khai · 22/12/2026',
        noi_dung: 'Chia sẻ vài lưu ý khi dùng branch, git pull và git add từng file riêng để tránh ghi đè code HTML/CSS của nhau trong nhóm.'
    }
};

const params = new URLSearchParams(window.location.search);
const id_bv = params.get('id') || '1';
const bai = ds_bai[id_bv] || ds_bai['1'];

document.getElementById('tieu_de_bv').textContent = bai.tieu_de;
document.getElementById('tac_gia_bv').textContent = bai.tac_gia;
document.getElementById('pham_vi_bv').textContent = bai.pham_vi;
document.getElementById('noi_dung_bv').innerHTML = `<p>${bai.noi_dung}</p>`;

const key_tuong_tac = `tuong_tac_bv_${id_bv}`;
const du_lieu = JSON.parse(localStorage.getItem(key_tuong_tac)) || {
    thich: 0,
    khong_thich: 0
};

function kiem_tra_dang_nhap() {
    const nd = JSON.parse(localStorage.getItem('nd_hien_tai'));
    if (!nd) {
        const tb = document.getElementById('thong_bao_tt');
        tb.innerHTML = 'Vui lòng <a href="dangnhap.html">đăng nhập</a> để tham gia tương tác.';
        tb.classList.remove('an');
        return false;
    }
    return true;
}

function cap_nhat_so() {
    document.getElementById('so_thich').textContent = du_lieu.thich;
    document.getElementById('so_khong_thich').textContent = du_lieu.khong_thich;
}

function luu_so() {
    localStorage.setItem(key_tuong_tac, JSON.stringify(du_lieu));
    cap_nhat_so();
}

document.getElementById('btn_thich').onclick = function () {
    if (!kiem_tra_dang_nhap()) return;
    du_lieu.thich += 1;
    luu_so();
};

document.getElementById('btn_khong_thich').onclick = function () {
    if (!kiem_tra_dang_nhap()) return;
    du_lieu.khong_thich += 1;
    luu_so();
};

cap_nhat_so();