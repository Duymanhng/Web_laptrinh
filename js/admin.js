// 1. Chặn truy cập ngay đầu file: chỉ tài khoản vai_tro === 'mod' mới được vào
if (!nd_hien_tai || nd_hien_tai.vai_tro !== 'mod') {
    alert('Bạn không có quyền truy cập trang Kiểm duyệt!');
    window.location.href = 'index.html';
} else {
    function tranh_xss_admin(chuoi) {
        if (!chuoi) return '';
        return String(chuoi)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    const nhan_pv = {
        public: 'Công khai',
        friends: 'Bạn bè',
        only_me: 'Chỉ mình tôi'
    };

    function tai_du_lieu_kiem_duyet() {
        const ds_nd = JSON.parse(localStorage.getItem('ds_nd')) || [
            { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
            { id: 'u2', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' }
        ];
        const ds_bv = JSON.parse(localStorage.getItem('ds_bv')) || [];
        const ds_tai_nguyen = JSON.parse(localStorage.getItem('ds_tai_nguyen')) || [];
        const ds_bao_cao = JSON.parse(localStorage.getItem('ds_bao_cao')) || [];

        // 2. Cập nhật bảng thống kê tổng quan
        document.getElementById('tk_tong_nd').textContent = ds_nd.length;
        document.getElementById('tk_tong_bv').textContent = ds_bv.length;
        document.getElementById('tk_tong_tn').textContent = ds_tai_nguyen.length;
        document.getElementById('tk_tong_bc').textContent = ds_bao_cao.length;

        // 3. Hiển thị bảng báo cáo vi phạm
        const bang_bc = document.getElementById('bang_bao_cao');
        if (ds_bao_cao.length === 0) {
            bang_bc.innerHTML = '<tr><td colspan="5">Chưa có báo cáo vi phạm nào.</td></tr>';
        } else {
            bang_bc.innerHTML = ds_bao_cao.map(bc => `
                <tr>
                    <td>${bc.loai === 'bai_viet' ? 'Bài viết' : 'Tài nguyên'}</td>
                    <td>${tranh_xss_admin(bc.tieu_de_doi_tuong)}</td>
                    <td>${tranh_xss_admin(bc.nguoi_bao_cao)}</td>
                    <td>${tranh_xss_admin(bc.ly_do)}</td>
                    <td>
                        <button type="button" class="nut nut_phu" onclick="bo_qua_bao_cao('${bc.id}')">Bỏ qua</button>
                        <button type="button" class="nut nut_chon_do" onclick="xoa_noi_dung_bao_cao('${bc.id}')">Xóa nội dung</button>
                    </td>
                </tr>
            `).join('');
        }

        // 4. Hiển thị bảng bài thảo luận
        const bang_bv = document.getElementById('bang_bai_viet');
        if (ds_bv.length === 0) {
            bang_bv.innerHTML = '<tr><td colspan="4">Chưa có bài thảo luận nào.</td></tr>';
        } else {
            bang_bv.innerHTML = ds_bv.map(bv => `
                <tr>
                    <td>${tranh_xss_admin(bv.tieu_de)}</td>
                    <td>${tranh_xss_admin(bv.ten_tg)}</td>
                    <td>${nhan_pv[bv.pham_vi] || 'Công khai'}</td>
                    <td>
                        <a href="chitiet_bv.html?id=${encodeURIComponent(bv.id)}" class="nut nut_phu">Xem</a>
                        <button type="button" class="nut nut_chon_do" onclick="mod_xoa_bai_viet('${bv.id}')">Xóa bài</button>
                    </td>
                </tr>
            `).join('');
        }

        // 5. Hiển thị bảng kho tài nguyên
        const bang_tn = document.getElementById('bang_tai_nguyen');
        if (ds_tai_nguyen.length === 0) {
            bang_tn.innerHTML = '<tr><td colspan="4">Chưa có tài nguyên nào.</td></tr>';
        } else {
            bang_tn.innerHTML = ds_tai_nguyen.map(tn => `
                <tr>
                    <td>${tranh_xss_admin(tn.tieu_de)}</td>
                    <td>${tranh_xss_admin(tn.mon_hoc)}</td>
                    <td>${tranh_xss_admin(tn.ten_tg)}</td>
                    <td>
                        <a href="${tranh_xss_admin(tn.link)}" target="_blank" rel="noopener noreferrer" class="nut nut_phu">Mở link</a>
                        <button type="button" class="nut nut_chon_do" onclick="mod_xoa_tai_nguyen('${tn.id}')">Xóa</button>
                    </td>
                </tr>
            `).join('');
        }

        // 6. Hiển thị bảng thành viên (không cho phép xóa chính tài khoản mod đang đăng nhập)
        const bang_tv = document.getElementById('bang_thanh_vien');
        bang_tv.innerHTML = ds_nd.map(nd => {
            const la_chinh_minh = nd.id === nd_hien_tai.id;
            return `
                <tr>
                    <td>${tranh_xss_admin(nd.ho_ten)}</td>
                    <td>${tranh_xss_admin(nd.tk || nd.username || '')}</td>
                    <td>${nd.vai_tro === 'mod' ? 'Kiểm duyệt (mod)' : 'Thành viên (user)'}</td>
                    <td>
                        ${la_chinh_minh
                            ? '<span style="color:#6c757d;">Đang đăng nhập</span>'
                            : `<button type="button" class="nut nut_chon_do" onclick="mod_xoa_thanh_vien('${nd.id}')">Xóa tài khoản</button>`
                        }
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Các hàm thao tác của Kiểm duyệt viên
    window.mod_xoa_bai_viet = function (id_bv) {
        if (!confirm('Xác nhận xóa bài thảo luận vi phạm này?')) return;
        const ds_bv = (JSON.parse(localStorage.getItem('ds_bv')) || []).filter(bv => bv.id !== id_bv);
        localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
        const ds_bao_cao = (JSON.parse(localStorage.getItem('ds_bao_cao')) || []).filter(bc => bc.id_doi_tuong !== id_bv);
        localStorage.setItem('ds_bao_cao', JSON.stringify(ds_bao_cao));
        tai_du_lieu_kiem_duyet();
    };

    window.mod_xoa_tai_nguyen = function (id_tn) {
        if (!confirm('Xác nhận xóa tài nguyên này?')) return;
        const ds_tai_nguyen = (JSON.parse(localStorage.getItem('ds_tai_nguyen')) || []).filter(tn => tn.id !== id_tn);
        localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tai_nguyen));
        const ds_bao_cao = (JSON.parse(localStorage.getItem('ds_bao_cao')) || []).filter(bc => bc.id_doi_tuong !== id_tn);
        localStorage.setItem('ds_bao_cao', JSON.stringify(ds_bao_cao));
        tai_du_lieu_kiem_duyet();
    };

    window.mod_xoa_thanh_vien = function (id_nd) {
        if (id_nd === nd_hien_tai.id) return;
        if (!confirm('Xác nhận xóa tài khoản thành viên này?')) return;
        const ds_nd = (JSON.parse(localStorage.getItem('ds_nd')) || []).filter(u => u.id !== id_nd);
        localStorage.setItem('ds_nd', JSON.stringify(ds_nd));
        tai_du_lieu_kiem_duyet();
    };

    window.bo_qua_bao_cao = function (id_bc) {
        const ds_bao_cao = (JSON.parse(localStorage.getItem('ds_bao_cao')) || []).filter(bc => bc.id !== id_bc);
        localStorage.setItem('ds_bao_cao', JSON.stringify(ds_bao_cao));
        tai_du_lieu_kiem_duyet();
    };

    window.xoa_noi_dung_bao_cao = function (id_bc) {
        const ds_bao_cao = JSON.parse(localStorage.getItem('ds_bao_cao')) || [];
        const bc = ds_bao_cao.find(item => item.id === id_bc);
        if (!bc) return;

        if (!confirm('Xác nhận xóa nội dung bị báo cáo này khỏi hệ thống?')) return;
        if (bc.loai === 'bai_viet') {
            const ds_bv = (JSON.parse(localStorage.getItem('ds_bv')) || []).filter(bv => bv.id !== bc.id_doi_tuong);
            localStorage.setItem('ds_bv', JSON.stringify(ds_bv));
        } else {
            const ds_tn = (JSON.parse(localStorage.getItem('ds_tai_nguyen')) || []).filter(tn => tn.id !== bc.id_doi_tuong);
            localStorage.setItem('ds_tai_nguyen', JSON.stringify(ds_tn));
        }

        const ds_con_lai = ds_bao_cao.filter(item => item.id_doi_tuong !== bc.id_doi_tuong);
        localStorage.setItem('ds_bao_cao', JSON.stringify(ds_con_lai));
        tai_du_lieu_kiem_duyet();
    };

    tai_du_lieu_kiem_duyet();
}
