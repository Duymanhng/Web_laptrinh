function lay_ten_dn(u) {
    if (!u) return '';
    if (u.tai_khoan) return u.tai_khoan;
    if (u.ten_dn) return u.ten_dn;
    if (u.username) return u.username;
    if (u.ten_dang_nhap) return u.ten_dang_nhap;
    if (u.tk) return u.tk;

    const khoa_bo_qua = ['id', 'ho_ten', 'mat_khau', 'password', 'vai_tro', 'role', 'gioi_thieu'];
    const khoa_tim = Object.keys(u).find(k => typeof u[k] === 'string' && !khoa_bo_qua.includes(k));
    return khoa_tim ? u[khoa_tim] : '';
}

if (!nd_hien_tai) {
    alert('Bạn đang là Khách thăm. Vui lòng đăng nhập để sử dụng chức năng này!');
    window.location.href = 'dangnhap.html';
} else {
    let ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [];
    let nd_goc = ds_nd.find(u => u.id === nd_hien_tai.id) || nd_hien_tai;
    if (!nd_goc.ban_be) nd_goc.ban_be = [];

    document.getElementById('hs_tk').value = lay_ten_dn(nd_goc);
    document.getElementById('hs_ho_ten').value = nd_goc.ho_ten || '';
    document.getElementById('hs_gioi_thieu').value = nd_goc.gioi_thieu || '';

    document.getElementById('form_ho_so').onsubmit = function (e) {
        e.preventDefault();

        const ho_ten_moi = document.getElementById('hs_ho_ten').value.trim();
        const gioi_thieu_moi = document.getElementById('hs_gioi_thieu').value.trim();

        if (!ho_ten_moi) {
            alert('Họ và tên hiển thị không được để trống!');
            return;
        }

        nd_goc.ho_ten = ho_ten_moi;
        nd_goc.gioi_thieu = gioi_thieu_moi;

        const vt = ds_nd.findIndex(u => u.id === nd_goc.id);
        if (vt > -1) ds_nd[vt] = nd_goc;
        localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
        localStorage.setItem('nd_hien_tai', JSON.stringify(nd_goc));

        const ds_bv = JSON.parse(localStorage.getItem('ds_bv'));
        if (ds_bv) {
            ds_bv.forEach(bv => {
                if (bv.ma_tg === nd_goc.id) bv.ten_tg = ho_ten_moi;
                (bv.binh_luan || []).forEach(bl => {
                    if (bl.ma_tg === nd_goc.id) bl.ten_tg = ho_ten_moi;
                    (bl.phan_hoi || []).forEach(ph => {
                        if (ph.ma_tg === nd_goc.id) ph.ten_tg = ho_ten_moi;
                    });
                });
            });
            localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
        }

        const o_ten = document.getElementById('ten_nd');
        if (o_ten) o_ten.textContent = ho_ten_moi;

        alert('Đã cập nhật thông tin cá nhân thành công!');
    };

    function hien_thi_ket_ban() {
        const khung_kb = document.getElementById('ds_ket_ban');
        const ds_khac = ds_nd.filter(u => u.id !== nd_goc.id);

        if (ds_khac.length === 0) {
            khung_kb.innerHTML = '<li style="color: #6c757d;">Chưa có thành viên khác trong hệ thống.</li>';
            return;
        }

        khung_kb.innerHTML = ds_khac.map(u => {
            const la_ban = nd_goc.ban_be.includes(u.id);
            const ten_tai_khoan = lay_ten_dn(u);
            return `
                <li class="hang_ngang" style="padding: 10px 0; border-bottom: 1px solid #dee2e6;">
                    <div>
                        <strong>${u.ho_ten}</strong> 
                        <span style="color: #6c757d; font-size: 0.9rem;">(@${ten_tai_khoan})</span>
                    </div>
                    <button type="button" class="nut ${la_ban ? 'nut_phu' : 'nut_chinh'}" onclick="doi_trang_thai_ban('${u.id}')">
                        ${la_ban ? 'Hủy kết bạn' : '+ Kết bạn'}
                    </button>
                </li>
            `;
        }).join('');
    }

    window.doi_trang_thai_ban = function (id_ban) {
        const vt = nd_goc.ban_be.indexOf(id_ban);
        if (vt > -1) nd_goc.ban_be.splice(vt, 1);
        else nd_goc.ban_be.push(id_ban);

        const idx = ds_nd.findIndex(u => u.id === nd_goc.id);
        if (idx > -1) ds_nd[idx] = nd_goc;
        localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
        localStorage.setItem('nd_hien_tai', JSON.stringify(nd_goc));

        hien_thi_ket_ban();
        tinh_thong_ke_ca_nhan();
    };

    function tinh_thong_ke_ca_nhan() {
        let ds_bv = JSON.parse(localStorage.getItem('ds_bv'));
        if (!ds_bv) {
            ds_bv = [{
                id: 'bv1',
                ma_tg: 'u1',
                ten_tg: 'Nguyễn Duy Mạnh',
                tieu_de: 'Chia sẻ tài liệu ôn tập môn Lập trình mạng',
                noi_dung: 'Mình tổng hợp một số kiến thức cơ bản về giao thức HTTP, Socket và cách xử lý dữ liệu phía Client bằng JavaScript thuần để mọi người cùng thảo luận.',
                pham_vi: 'public',
                link_media: '',
                thich: [],
                khong_thich: [],
                binh_luan: []
            }];
            localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
        }
        let so_bv = 0;
        let tong_thich = 0;
        let so_bl = 0;

        ds_bv.forEach(bv => {
            if (bv.ma_tg === nd_goc.id) {
                so_bv++;
                tong_thich += (bv.thich ? bv.thich.length : 0);
            }
            (bv.binh_luan || []).forEach(bl => {
                if (bl.ma_tg === nd_goc.id) so_bl++;
                (bl.phan_hoi || []).forEach(ph => {
                    if (ph.ma_tg === nd_goc.id) so_bl++;
                });
            });
        });

        document.getElementById('tk_bai_viet').textContent = so_bv;
        document.getElementById('tk_luot_thich').textContent = tong_thich;
        document.getElementById('tk_binh_luan').textContent = so_bl;
        document.getElementById('tk_ban_be').textContent = nd_goc.ban_be.length;
    }

    hien_thi_ket_ban();
    tinh_thong_ke_ca_nhan();
}