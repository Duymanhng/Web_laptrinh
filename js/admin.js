const DU_LIEU_MAC_DINH = {
    ds_nd: [
        { id: 'u1', ho_ten: 'Nguyễn Duy Mạnh', tk: 'manh', mk: '123456', vai_tro: 'user' },
        { id: 'u2', ho_ten: 'Phạm Hoài Nam', tk: 'nam', mk: '123456', vai_tro: 'user' },
        { id: 'u3', ho_ten: 'Quản Trị Viên', tk: 'admin', mk: '123456', vai_tro: 'mod' }
    ],
    ds_bai_viet: [
        { id: 'bv1', tieu_de: 'Hỏi về cách dùng localStorage trong JS', tac_gia: 'Nguyễn Duy Mạnh', pham_vi: 'Công khai' },
        { id: 'bv2', tieu_de: 'Tổng hợp đề cương Lập trình mạng', tac_gia: 'Quản Trị Viên', pham_vi: 'Công khai' }
    ],
    ds_tai_nguyen: [
        { id: 'tn1', tieu_de: 'Slide HTML/CSS cơ bản', mon_hoc: 'Lập trình Web', nguoi_chia_se: 'Nguyễn Duy Mạnh' },
        { id: 'tn2', tieu_de: 'Tài liệu ôn tập TCP/UDP', mon_hoc: 'Lập trình mạng', nguoi_chia_se: 'Quản Trị Viên' }
    ],
    ds_bao_cao: [
        {
            id: 'bc1',
            loai: 'bai_viet',
            doi_tuong_id: 'bv1',
            noi_dung: 'Hỏi về cách dùng localStorage trong JS',
            nguoi_bao_cao: 'manh',
            ly_do: 'Nội dung trùng lặp'
        }
    ]
};

function docDuLieu(key) {
    const raw = localStorage.getItem(key);
    if (raw) {
        try {
            return JSON.parse(raw);
        } catch (_) { }
    }
    const macDinh = DU_LIEU_MAC_DINH[key] || [];
    localStorage.setItem(key, JSON.stringify(macDinh));
    return macDinh;
}

function luuDuLieu(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function escapeHTML(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}


function khoiTaoHeader(ndHienTai) {
    const btnMenu = document.getElementById('btn_menu_3gach');
    const bangMenu = document.getElementById('bang_menu_taikhoan');
    const btnDx = document.getElementById('btn_dx');
    const tenNd = document.getElementById('ten_nd');

    if (btnMenu && bangMenu) {
        btnMenu.onclick = function () {
            bangMenu.classList.toggle('an');
        };
        document.addEventListener('click', function (e) {
            if (!btnMenu.contains(e.target) && !bangMenu.contains(e.target)) {
                bangMenu.classList.add('an');
            }
        });
    }

    document.querySelectorAll('.quyen_khach').forEach(el => el.classList.toggle('an', Boolean(ndHienTai)));
    document.querySelectorAll('.quyen_tv').forEach(el => el.classList.toggle('an', !ndHienTai));
    document.querySelectorAll('.quyen_mod').forEach(el => el.classList.toggle('an', !(ndHienTai && ndHienTai.vai_tro === 'mod')));

    if (tenNd && ndHienTai) {
        tenNd.textContent = `${ndHienTai.ho_ten} (${ndHienTai.vai_tro})`;
    }

    if (btnDx) {
        btnDx.onclick = function () {
            localStorage.removeItem('nd_hien_tai');
            window.location.href = 'dangnhap.html';
        };
    }
}


function capNhatThongKe(dsNd, dsBv, dsTn, dsBc) {
    document.getElementById('tk_tong_nd').textContent = dsNd.length;
    document.getElementById('tk_tong_bv').textContent = dsBv.length;
    document.getElementById('tk_tong_tn').textContent = dsTn.length;
    document.getElementById('tk_tong_bc').textContent = dsBc.length;
}

function renderBaoCao(dsBc) {
    const tbody = document.getElementById('bang_bao_cao');
    if (dsBc.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Không có báo cáo vi phạm nào chờ xử lý.</td></tr>';
        return;
    }

    tbody.innerHTML = dsBc.map(bc => `
        <tr>
            <td>${bc.loai === 'tai_nguyen' ? 'Tài nguyên' : 'Bài viết'}</td>
            <td>${escapeHTML(bc.noi_dung)}</td>
            <td>${escapeHTML(bc.nguoi_bao_cao)}</td>
            <td>${escapeHTML(bc.ly_do)}</td>
            <td>
                <button type="button" class="nut nut_do" data-action="xu-ly-bc" data-id="${escapeHTML(bc.id)}">Xóa nội dung</button>
                <button type="button" class="nut" data-action="bo-qua-bc" data-id="${escapeHTML(bc.id)}">Bỏ qua</button>
            </td>
        </tr>
    `).join('');
}

function renderBaiViet(dsBv) {
    const tbody = document.getElementById('bang_bai_viet');
    if (dsBv.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">Chưa có bài thảo luận nào.</td></tr>';
        return;
    }

    tbody.innerHTML = dsBv.map(bv => `
        <tr>
            <td>${escapeHTML(bv.tieu_de)}</td>
            <td>${escapeHTML(bv.tac_gia)}</td>
            <td>${escapeHTML(bv.pham_vi || 'Công khai')}</td>
            <td>
                <button type="button" class="nut nut_do" data-action="xoa-bv" data-id="${escapeHTML(bv.id)}">Xóa</button>
            </td>
        </tr>
    `).join('');
}


function renderTaiNguyen(dsTn) {
    const tbody = document.getElementById('bang_tai_nguyen');
    if (dsTn.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">Chưa có tài nguyên nào.</td></tr>';
        return;
    }

    tbody.innerHTML = dsTn.map(tn => `
        <tr>
            <td>${escapeHTML(tn.tieu_de)}</td>
            <td>${escapeHTML(tn.mon_hoc)}</td>
            <td>${escapeHTML(tn.nguoi_chia_se)}</td>
            <td>
                <button type="button" class="nut nut_do" data-action="xoa-tn" data-id="${escapeHTML(tn.id)}">Xóa</button>
            </td>
        </tr>
    `).join('');
}

function renderThanhVien(dsNd, ndHienTai) {
    const tbody = document.getElementById('bang_thanh_vien');
    if (dsNd.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">Chưa có thành viên nào.</td></tr>';
        return;
    }

    tbody.innerHTML = dsNd.map(nd => {
        const laChinhMinh = ndHienTai && nd.id === ndHienTai.id;
        const nhanVaiTro = nd.vai_tro === 'mod' ? 'Quản trị viên (mod)' : 'Thành viên (user)';
        const nutThaoTac = laChinhMinh
            ? '<span>Đang đăng nhập</span>'
            : `
                <button type="button" class="nut" data-action="doi-vai-tro" data-id="${escapeHTML(nd.id)}">
                    ${nd.vai_tro === 'mod' ? 'Hạ xuống user' : 'Nâng lên mod'}
                </button>
                <button type="button" class="nut nut_do" data-action="xoa-nd" data-id="${escapeHTML(nd.id)}">Xóa</button>
            `;

        return `
            <tr>
                <td>${escapeHTML(nd.ho_ten)}</td>
                <td>${escapeHTML(nd.tk)}</td>
                <td>${nhanVaiTro}</td>
                <td>${nutThaoTac}</td>
            </tr>
        `;
    }).join('');
}

function renderTatCa(ndHienTai) {
    const dsNd = docDuLieu('ds_nd');
    const dsBv = docDuLieu('ds_bai_viet');
    const dsTn = docDuLieu('ds_tai_nguyen');
    const dsBc = docDuLieu('ds_bao_cao');

    capNhatThongKe(dsNd, dsBv, dsTn, dsBc);
    renderBaoCao(dsBc);
    renderBaiViet(dsBv);
    renderTaiNguyen(dsTn);
    renderThanhVien(dsNd, ndHienTai);
}


function ganSuKienBang(ndHienTai) {
    const khungQuanTri = document.getElementById('khung_quan_tri');
    if (!khungQuanTri) return;

    khungQuanTri.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;

        const action = btn.dataset.action;
        const id = btn.dataset.id;

        if (action === 'bo-qua-bc') {
            const dsBc = docDuLieu('ds_bao_cao').filter(item => item.id !== id);
            luuDuLieu('ds_bao_cao', dsBc);
        }

        if (action === 'xu-ly-bc') {
            if (!confirm('Xóa nội dung bị báo cáo và đóng báo cáo này?')) return;
            const dsBc = docDuLieu('ds_bao_cao');
            const bc = dsBc.find(item => item.id === id);
            if (bc) {
                if (bc.loai === 'tai_nguyen') {
                    luuDuLieu('ds_tai_nguyen', docDuLieu('ds_tai_nguyen').filter(tn => tn.id !== bc.doi_tuong_id));
                } else {
                    luuDuLieu('ds_bai_viet', docDuLieu('ds_bai_viet').filter(bv => bv.id !== bc.doi_tuong_id));
                }
            }
            luuDuLieu('ds_bao_cao', dsBc.filter(item => item.id !== id));
        }

        if (action === 'xoa-bv') {
            if (!confirm('Bạn có chắc muốn xóa bài thảo luận này?')) return;
            luuDuLieu('ds_bai_viet', docDuLieu('ds_bai_viet').filter(bv => bv.id !== id));
            luuDuLieu('ds_bao_cao', docDuLieu('ds_bao_cao').filter(bc => !(bc.loai === 'bai_viet' && bc.doi_tuong_id === id)));
        }

        if (action === 'xoa-tn') {
            if (!confirm('Bạn có chắc muốn xóa tài nguyên này?')) return;
            luuDuLieu('ds_tai_nguyen', docDuLieu('ds_tai_nguyen').filter(tn => tn.id !== id));
            luuDuLieu('ds_bao_cao', docDuLieu('ds_bao_cao').filter(bc => !(bc.loai === 'tai_nguyen' && bc.doi_tuong_id === id)));
        }

        if (action === 'doi-vai-tro') {
            const dsNd = docDuLieu('ds_nd').map(nd => {
                if (nd.id !== id) return nd;
                return { ...nd, vai_tro: nd.vai_tro === 'mod' ? 'user' : 'mod' };
            });
            luuDuLieu('ds_nd', dsNd);
        }

        if (action === 'xoa-nd') {
            if (ndHienTai && id === ndHienTai.id) return;
            if (!confirm('Bạn có chắc muốn xóa tài khoản thành viên này?')) return;
            luuDuLieu('ds_nd', docDuLieu('ds_nd').filter(nd => nd.id !== id));
        }

        renderTatCa(ndHienTai);
    });
}


document.addEventListener('DOMContentLoaded', function () {
    let ndHienTai = null;
    try {
        ndHienTai = JSON.parse(localStorage.getItem('nd_hien_tai'));
    } catch (_) {
        ndHienTai = null;
    }

    khoiTaoHeader(ndHienTai);

    const thongBaoQuyen = document.getElementById('thong_bao_quyen');
    const khungQuanTri = document.getElementById('khung_quan_tri');

    if (!ndHienTai || ndHienTai.vai_tro !== 'mod') {
        if (thongBaoQuyen) thongBaoQuyen.classList.remove('an');
        if (khungQuanTri) khungQuanTri.classList.add('an');
        return;
    }

    renderTatCa(ndHienTai);
    ganSuKienBang(ndHienTai);
});