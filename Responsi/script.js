let pasien = [];
let obat = [];

let editIndexPasien = null;
let editIndexObat = null;

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(page).classList.add("active");
    updateDashboard();
}

function toggleMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('active');
    if (sidebar.classList.contains('active')) {
        overlay.classList.add('show');
    } else {
        overlay.classList.remove('show');
    }
}

function showOverlay() {
    const overlay = document.getElementById('sidebarOverlay');
    overlay.classList.add('show');
}

function hideOverlay() {
    const overlay = document.getElementById('sidebarOverlay');
    overlay.classList.remove('show');
}

function closeSidebarOnMobile() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
        overlay.classList.remove('show');
    }
}

window.addEventListener('resize', () => {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
        overlay.classList.remove('show');
    }
});

function openModal(id) {
    document.getElementById(id).classList.add("show");
}
function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}

function tambahPasien() {
    if (!p_nama.value.trim()) {
        alert("Nama tidak boleh kosong!");
        return;
    }
    if (p_nik.value.length < 16) {
        alert("NIK harus minimal 16 karakter!");
        return;
    }
    if (!p_lahir.value) {
        alert("Tanggal lahir tidak boleh kosong!");
        return;
    }
    if (!p_hp.value.trim()) {
        alert("No HP tidak boleh kosong!");
        return;
    }

    let data = {
        nama: p_nama.value,
        nik: p_nik.value,
        lahir: p_lahir.value,
        hp: p_hp.value
    };

    pasien.push(data);
    p_nama.value = "";
    p_nik.value = "";
    p_lahir.value = "";
    p_hp.value = "";
    closeModal("modalTambahPasien");
    renderPasien();
}

function renderPasien() {
    tabelPasien.innerHTML = "";

    pasien.forEach((p, i) => {
        tabelPasien.innerHTML += `
            <tr>
                <td>${p.nama}</td>
                <td>${p.nik}</td>
                <td>${p.lahir}</td>
                <td>${p.hp}</td>
                <td>
                    <button class="btn-edit" onclick="editPasien(${i})">Edit</button>
                    <button class="btn-delete" onclick="hapusPasien(${i})">Hapus</button>
                </td>
            </tr>
        `;
    });

    updateDashboard();
}


function editPasien(i) {
    editIndexPasien = i;
    let p = pasien[i];

    ep_nama.value = p.nama;
    ep_nik.value = p.nik;
    ep_lahir.value = p.lahir;
    ep_hp.value = p.hp;

    openModal("modalEditPasien");
}

function updatePasien() {
    pasien[editIndexPasien] = {
        nama: ep_nama.value,
        nik: ep_nik.value,
        lahir: ep_lahir.value,
        hp: ep_hp.value
    };

    closeModal("modalEditPasien");
    renderPasien();
}

function hapusPasien(i) {
    pasien.splice(i, 1);
    renderPasien();
}

function tambahObat() {
    if (!o_nama.value.trim()) {
        alert("Nama obat tidak boleh kosong!");
        return;
    }
    if (!o_stok.value || o_stok.value <= 0) {
        alert("Stok harus diisi dan lebih dari 0!");
        return;
    }
    if (!o_satuan.value) {
        alert("Satuan tidak boleh kosong!");
        return;
    }

    let data = {
        nama: o_nama.value,
        stok: o_stok.value,
        satuan: o_satuan.value
    };

    obat.push(data);
    o_nama.value = "";
    o_stok.value = "";
    o_satuan.value = "";
    closeModal("modalTambahObat");
    renderObat();
}

function renderObat() {
    tabelObat.innerHTML = "";

    obat.forEach((o, i) => {
        tabelObat.innerHTML += `
            <tr>
                <td>${o.nama}</td>
                <td>${o.stok}</td>
                <td>${o.satuan}</td>
                <td>
                    <button class="btn-edit" onclick="editObat(${i})">Edit</button>
                    <button class="btn-delete" onclick="hapusObat(${i})">Hapus</button>
                </td>
            </tr>
        `;
    });

    updateDashboard();
}


function editObat(i) {
    editIndexObat = i;
    let o = obat[i];

    eo_nama.value = o.nama;
    eo_stok.value = o.stok;
    eo_satuan.value = o.satuan;

    openModal("modalEditObat");
}

function updateObat() {
    obat[editIndexObat] = {
        nama: eo_nama.value,
        stok: eo_stok.value,
        satuan: eo_satuan.value
    };

    closeModal("modalEditObat");
    renderObat();
}

function hapusObat(i) {
    obat.splice(i, 1);
    renderObat();
}

function updateDashboard() {
    totalPasien.innerHTML = pasien.length;
    pasienHariIni.innerHTML = Math.floor(pasien.length / 2); // dummy
    stokMenipis.innerHTML = obat.filter(o => o.stok < 10).length;
}

showPage('dashboard');

function toggleMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

function closeSidebarOnMobile() {
    const sidebar = document.querySelector('.sidebar');
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}
