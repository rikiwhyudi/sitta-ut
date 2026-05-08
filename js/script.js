/* ============================================================
   script.js — JavaScript DOM & Logic untuk Aplikasi SITTA
   STSI4209 - Pemrograman Berbasis Web | Universitas Terbuka
   ============================================================
   Isi file ini:
   1. Fungsi Login & Autentikasi
   2. Fungsi Modal (pop-up)
   3. Fungsi Dashboard (greeting, stats)
   4. Fungsi Tracking Pengiriman
   5. Fungsi Stok Bahan Ajar (CRUD tabel)
   6. Inisialisasi Halaman (DOMContentLoaded)
   ============================================================ */


// ==============================================================
// BAGIAN 1: FUNGSI LOGIN
// ==============================================================

/**
 * Memvalidasi form login menggunakan data dari dataPengguna (data.js).
 * Jika cocok → simpan ke localStorage dan pindah ke dashboard.
 * Jika salah → tampilkan alert.
 */
function login() {
  var email    = document.getElementById('email').value.trim();
  var password = document.getElementById('password').value.trim();

  // Validasi 1: field kosong
  if (!email || !password) {
    tampilNotif('notifLogin', 'Email dan password tidak boleh kosong!', 'error');
    return;
  }

  // Validasi 2: format email dasar
  if (!email.includes('@') || !email.includes('.')) {
    tampilNotif('notifLogin', 'Format email tidak valid!', 'error');
    return;
  }

  // Cari user yang cocok di dataPengguna
  var userDitemukan = null;
  for (var i = 0; i < dataPengguna.length; i++) {
    if (dataPengguna[i].email === email && dataPengguna[i].password === password) {
      userDitemukan = dataPengguna[i];
      break;
    }
  }

  if (userDitemukan) {
    // Simpan sesi user ke localStorage (DOM API)
    localStorage.setItem('userLogin', JSON.stringify(userDitemukan));
    // Redirect ke halaman dashboard
    window.location.href = 'dashboard.html';
  } else {
    // Alert sesuai indikator: "email/password yang anda masukkan salah"
    alert('Email/password yang Anda masukkan salah!\n\nCoba: admin@ut.ac.id / admin123');
    tampilNotif('notifLogin', 'Email atau password salah. Periksa kembali!', 'error');
  }
}

/** Menghapus sesi user dari localStorage saat logout */
function logout() {
  localStorage.removeItem('userLogin');
}


// ==============================================================
// BAGIAN 2: FUNGSI MODAL (POP-UP)
// ==============================================================

/**
 * Membuka modal berdasarkan ID elemen.
 * Menambahkan class 'aktif' agar modal tampil (diatur di CSS).
 */
function bukaModal(idModal) {
  document.getElementById(idModal).classList.add('aktif');
  document.getElementById('modalBackdrop').classList.add('aktif');
}

/**
 * Menutup modal tertentu berdasarkan ID.
 */
function tutupModal(idModal) {
  document.getElementById(idModal).classList.remove('aktif');
  document.getElementById('modalBackdrop').classList.remove('aktif');
}

/**
 * Menutup semua modal yang sedang aktif.
 * Dipanggil saat user klik backdrop.
 */
function tutupSemuaModal() {
  var semuaModal = document.querySelectorAll('.modal');
  semuaModal.forEach(function(modal) {
    modal.classList.remove('aktif');
  });
  document.getElementById('modalBackdrop').classList.remove('aktif');
}

/**
 * Simulasi kirim email reset password.
 * Menggunakan alert() sesuai indikator tugas.
 */
function kirimReset() {
  var email = document.getElementById('emailReset').value.trim();
  if (!email) {
    alert('Masukkan email terlebih dahulu!');
    return;
  }
  alert('✅ Instruksi reset password telah dikirim ke:\n' + email + '\n\nPeriksa inbox email Anda.');
  document.getElementById('emailReset').value = '';
  tutupModal('modalLupaPassword');
}

/**
 * Simulasi pendaftaran akun baru.
 * Memvalidasi semua field dan konfirmasi password.
 */
function daftar() {
  var nama      = document.getElementById('regNama').value.trim();
  var email     = document.getElementById('regEmail').value.trim();
  var password  = document.getElementById('regPassword').value.trim();
  var konfirm   = document.getElementById('regKonfirmasi').value.trim();

  if (!nama || !email || !password || !konfirm) {
    alert('Semua field harus diisi!');
    return;
  }
  if (password.length < 6) {
    alert('Password minimal 6 karakter!');
    return;
  }
  if (password !== konfirm) {
    alert('Konfirmasi password tidak cocok!');
    return;
  }

  alert('🎉 Pendaftaran berhasil!\n\nSilakan login dengan akun baru Anda:\nEmail: ' + email);
  tutupModal('modalDaftar');
  // Reset field
  ['regNama','regEmail','regPassword','regKonfirmasi'].forEach(function(id) {
    document.getElementById(id).value = '';
  });
}


// ==============================================================
// BAGIAN 3: FUNGSI DASHBOARD
// ==============================================================

/**
 * Menampilkan greeting berdasarkan jam lokal.
 * Menggunakan objek Date() dari JavaScript.
 */
function tampilkanGreeting() {
  var jamSekarang = new Date().getHours();
  var salam = '';

  if      (jamSekarang >= 5  && jamSekarang < 12) { salam = '🌅 Selamat Pagi'; }
  else if (jamSekarang >= 12 && jamSekarang < 15) { salam = '☀️ Selamat Siang'; }
  else if (jamSekarang >= 15 && jamSekarang < 19) { salam = '🌇 Selamat Sore'; }
  else                                             { salam = '🌙 Selamat Malam'; }

  // Ambil nama dari localStorage
  var userData = JSON.parse(localStorage.getItem('userLogin') || 'null');
  var namaPengguna = userData ? userData.nama : 'Pengguna';
  var rolePengguna = userData ? userData.role + ' | ' + userData.lokasi : '';

  // DOM Manipulation: ubah isi elemen
  var elGreeting = document.getElementById('greeting');
  if (elGreeting) {
    elGreeting.textContent = salam + ', ' + namaPengguna + '!';
  }

  var elRole = document.getElementById('infoRole');
  if (elRole) {
    elRole.textContent = rolePengguna;
  }
}

/**
 * Menampilkan ringkasan stok dari dataBahanAjar ke dashboard.
 * Menggunakan createElement dan appendChild (DOM Manipulation).
 */
function tampilkanStats() {
  var container = document.getElementById('statsContainer');
  if (!container) return;

  container.innerHTML = ''; // Kosongkan dulu

  for (var i = 0; i < dataBahanAjar.length; i++) {
    var item = dataBahanAjar[i];

    // Buat elemen card secara dinamis
    var card = document.createElement('div');
    card.className = 'stat-card';

    // Tentukan warna berdasarkan jumlah stok
    var kelasStok = (item.stok < 200) ? 'stok-rendah' : 'stok-normal';
    var ikonStok  = (item.stok < 200) ? '⚠️' : '✅';

    // Isi konten card menggunakan innerHTML
    card.innerHTML =
      '<div class="stat-card-image">' +
        '<img src="' + item.cover + '" alt="Cover ' + item.namaBarang + '">' +
      '</div>' +
      '<div class="stat-number ' + kelasStok + '">' + item.stok + '</div>' +
      '<div class="stat-kode">' + item.kodeBarang + '</div>' +
      '<div class="stat-label">' + item.namaBarang + '</div>' +
      '<div style="font-size:0.75rem;margin-top:6px;">' + ikonStok + ' ' + item.kodeLokasi + '</div>';

    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.addEventListener('click', (function(index) {
      return function() {
        tampilkanDetailBahanAjar(index);
      };
    })(i));
    card.addEventListener('keypress', (function(index) {
      return function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          tampilkanDetailBahanAjar(index);
        }
      };
    })(i));

    container.appendChild(card);
  }
}

/**
 * Menampilkan detail bahan ajar pada modal saat user klik kartu.
 * @param {number} index - index item di dataBahanAjar
 */
function tampilkanDetailBahanAjar(index) {
  var item = dataBahanAjar[index];
  if (!item) return;

  var cover = document.getElementById('detailCover');
  var nama  = document.getElementById('detailNamaBarang');
  var kode  = document.getElementById('detailKodeBarang');
  var lokasi = document.getElementById('detailKodeLokasi');
  var jenis = document.getElementById('detailJenisBarang');
  var edisi = document.getElementById('detailEdisi');
  var stok  = document.getElementById('detailStok');

  if (cover) cover.src = item.cover;
  if (cover) cover.alt = 'Cover ' + item.namaBarang;
  if (nama) nama.textContent = item.namaBarang;
  if (kode) kode.textContent = item.kodeBarang;
  if (lokasi) lokasi.textContent = item.kodeLokasi;
  if (jenis) jenis.textContent = item.jenisBarang;
  if (edisi) edisi.textContent = item.edisi;
  if (stok) stok.textContent = item.stok;

  bukaModal('modalDetail');
}


/**
 * Mencari data tracking berdasarkan nomor DO.
 * Mengakses objek dataTracking dari data.js.
 */
function cariTracking() {
  var noDO = document.getElementById('inputNoDO').value.trim();

  if (!noDO) {
    alert('Masukkan Nomor Delivery Order terlebih dahulu!');
    return;
  }

  var elHasil          = document.getElementById('hasilTracking');
  var elTidakDitemukan = document.getElementById('pesanTidakDitemukan');

  // Sembunyikan hasil sebelumnya
  elHasil.style.display          = 'none';
  elTidakDitemukan.style.display = 'none';

  // Cari di dataTracking
  var data = dataTracking[noDO];

  if (data) {
    renderHasilTracking(data);
    elHasil.style.display = 'block';
  } else {
    elTidakDitemukan.style.display = 'block';
  }
}

/**
 * Merender data tracking ke halaman menggunakan DOM manipulation.
 */
function renderHasilTracking(data) {
  // Isi data utama ke elemen DOM
  document.getElementById('trackNama').textContent    = data.nama;
  document.getElementById('trackNomorDO').textContent = 'No. DO: ' + data.nomorDO;
  document.getElementById('trackEkspedisi').textContent = data.ekspedisi;
  document.getElementById('trackTanggal').textContent  = data.tanggalKirim;
  document.getElementById('trackPaket').textContent    = data.paket;
  document.getElementById('trackTotal').textContent    = data.total;

  // Status badge — tentukan class CSS berdasarkan status
  var elStatus = document.getElementById('trackStatus');
  elStatus.textContent = data.status;
  elStatus.className   = 'status-badge'; // reset class

  if      (data.status === 'Dikirim')            { elStatus.classList.add('status-dikirim'); }
  else if (data.status === 'Dalam Perjalanan')   { elStatus.classList.add('status-dalam-perjalanan'); }
  else                                           { elStatus.classList.add('status-default'); }

  // Render timeline perjalanan
  var containerTimeline = document.getElementById('timelineContainer');
  containerTimeline.innerHTML = ''; // Kosongkan dulu

  var perjalanan   = data.perjalanan;
  var totalLangkah = perjalanan.length;

  for (var i = 0; i < totalLangkah; i++) {
    var langkah = perjalanan[i];

    var item = document.createElement('div');
    item.className = 'timeline-item';

    // Tandai status tiap langkah timeline
    if (i < totalLangkah - 1) {
      item.classList.add('done');   // langkah sebelumnya sudah selesai
    } else {
      item.classList.add('latest'); // langkah terakhir = posisi terkini
    }

    item.innerHTML =
      '<div class="timeline-dot"></div>' +
      '<div class="tl-keterangan">' + langkah.keterangan + '</div>' +
      '<div class="tl-waktu">🕐 ' + langkah.waktu + '</div>';

    containerTimeline.appendChild(item);
  }
}

/** Mengisi input nomor DO dengan contoh, lalu langsung mencari */
function isiContoh(nomor) {
  document.getElementById('inputNoDO').value = nomor;
  cariTracking();
  return false; // cegah default link
}


// ==============================================================
// BAGIAN 5: FUNGSI STOK BAHAN AJAR
// ==============================================================

// Variabel kerja — salinan dari dataBahanAjar agar bisa dimodifikasi
var dataBahanAjarAktif = [];

/**
 * Memuat dataBahanAjar dari data.js ke tabel HTML.
 * Dipanggil saat halaman stok.html selesai dimuat.
 */
function loadTabelBahanAjar() {
  // Salin array awal ke variabel kerja (agar data asli tidak berubah)
  dataBahanAjarAktif = dataBahanAjar.slice();
  renderTabel(dataBahanAjarAktif);
}

/**
 * Merender seluruh data ke dalam tabel menggunakan DOM manipulation.
 * @param {Array} data - array data bahan ajar yang akan ditampilkan
 */
function renderTabel(data) {
  var tbody = document.getElementById('tabelBody');
  if (!tbody) return;

  tbody.innerHTML = ''; // Bersihkan tabel

  if (data.length === 0) {
    var trKosong = document.createElement('tr');
    trKosong.innerHTML = '<td colspan="8" style="text-align:center;color:#999;padding:24px;">Tidak ada data yang ditemukan.</td>';
    tbody.appendChild(trKosong);
    return;
  }

  for (var i = 0; i < data.length; i++) {
    var item = dataBahanAjarAktif.indexOf(data[i]); // cari index asli untuk hapus
    var d    = data[i];

    var tr = document.createElement('tr');

    // Kelas stok: merah jika < 200, hijau jika >= 200
    var kelasStok = (d.stok < 200) ? 'stok-rendah' : 'stok-normal';

    tr.innerHTML =
      '<td>' + (i + 1) + '</td>' +
      '<td>' + d.kodeLokasi + '</td>' +
      '<td><strong>' + d.kodeBarang + '</strong></td>' +
      '<td>' + d.namaBarang + '</td>' +
      '<td><span class="badge-bmp">' + d.jenisBarang + '</span></td>' +
      '<td>' + d.edisi + '</td>' +
      '<td class="' + kelasStok + '">' + d.stok + '</td>' +
      '<td><button class="btn-danger" onclick="hapusBarang(' + item + ')">🗑 Hapus</button></td>';

    tbody.appendChild(tr);
  }
}

/**
 * Menambahkan data bahan ajar baru ke tabel menggunakan DOM.
 * Mengambil nilai dari form input, memvalidasi, lalu push ke array.
 */
function tambahBahanAjar() {
  // Ambil nilai dari input form
  var kodeLokasi = document.getElementById('inputKodeLokasi').value.trim().toUpperCase();
  var kodeBarang = document.getElementById('inputKodeBarang').value.trim().toUpperCase();
  var namaBarang = document.getElementById('inputNamaBarang').value.trim();
  var jenis      = document.getElementById('inputJenis').value.trim().toUpperCase();
  var edisi      = document.getElementById('inputEdisi').value.trim();
  var stokRaw    = document.getElementById('inputStok').value.trim();
  var stok       = parseInt(stokRaw);

  // Validasi: field tidak boleh kosong
  if (!kodeLokasi || !kodeBarang || !namaBarang || !jenis || !edisi || stokRaw === '') {
    alert('⚠️ Semua field harus diisi!');
    return;
  }

  // Validasi: stok harus angka positif
  if (isNaN(stok) || stok < 0) {
    alert('⚠️ Stok harus berupa angka positif!');
    return;
  }

  // Tambahkan ke array kerja (DOM manipulation via array)
  dataBahanAjarAktif.push({
    kodeLokasi: kodeLokasi,
    kodeBarang: kodeBarang,
    namaBarang: namaBarang,
    jenisBarang: jenis,
    edisi: edisi,
    stok: stok,
    cover: ''
  });

  // Re-render tabel dengan data terbaru
  renderTabel(dataBahanAjarAktif);

  // Kosongkan form input
  ['inputKodeLokasi','inputKodeBarang','inputNamaBarang','inputJenis','inputEdisi','inputStok']
    .forEach(function(id) { document.getElementById(id).value = ''; });

  // Tampilkan notifikasi sukses (DOM manipulation)
  var notif = document.getElementById('notifStok');
  if (notif) {
    notif.textContent = '✅ Data "' + namaBarang + '" berhasil ditambahkan!';
    notif.className = 'notif sukses';
    setTimeout(function() { notif.className = 'notif'; }, 3000);
  }
}

/**
 * Menghapus baris data dari tabel.
 * Menggunakan confirm() untuk konfirmasi penghapusan.
 * @param {number} index - index data di dataBahanAjarAktif
 */
function hapusBarang(index) {
  var namaBarang = dataBahanAjarAktif[index].namaBarang;

  // Gunakan confirm() — salah satu bentuk pop-up/interaksi UI
  var konfirmasi = confirm('Hapus data bahan ajar berikut?\n\n"' + namaBarang + '"');

  if (konfirmasi) {
    dataBahanAjarAktif.splice(index, 1); // Hapus dari array
    renderTabel(dataBahanAjarAktif);     // Re-render tabel

    var notif = document.getElementById('notifStok');
    if (notif) {
      notif.textContent = '🗑 Data "' + namaBarang + '" berhasil dihapus.';
      notif.className = 'notif error';
      setTimeout(function() { notif.className = 'notif'; }, 3000);
    }
  }
}

/**
 * Filter tabel berdasarkan keyword pencarian.
 * Dipanggil setiap kali user mengetik di kolom pencarian (oninput).
 */
function filterBarang() {
  var keyword = document.getElementById('searchBarang').value.toLowerCase().trim();

  var hasilFilter = dataBahanAjarAktif.filter(function(item) {
    return item.namaBarang.toLowerCase().includes(keyword) ||
           item.kodeBarang.toLowerCase().includes(keyword) ||
           item.kodeLokasi.toLowerCase().includes(keyword);
  });

  renderTabel(hasilFilter);
}


// ==============================================================
// UTILITAS
// ==============================================================

/**
 * Menampilkan notifikasi inline di elemen tertentu.
 */
function tampilNotif(idElemen, pesan, tipe) {
  var el = document.getElementById(idElemen);
  if (!el) return;
  el.textContent = pesan;
  el.className   = 'notif ' + tipe;
  setTimeout(function() { el.className = 'notif'; }, 4000);
}


// ==============================================================
// INISIALISASI HALAMAN (DOMContentLoaded)
// ==============================================================

/**
 * Dijalankan setelah seluruh DOM selesai dimuat.
 * Mendeteksi halaman yang sedang aktif dan memanggil fungsi yang sesuai.
 */
document.addEventListener('DOMContentLoaded', function() {

  var halaman = window.location.pathname;

  // ----- Halaman Login (index.html) -----
  if (halaman.includes('index') || halaman.endsWith('/') || halaman.endsWith('.html') === false) {
    var inputPass = document.getElementById('password');
    if (inputPass) {
      // Enter di field password = trigger login
      inputPass.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') login();
      });
    }
  }

  // ----- Halaman Dashboard -----
  if (halaman.includes('dashboard')) {
    tampilkanGreeting();
    tampilkanStats();
  }

  // ----- Halaman Stok -----
  if (halaman.includes('stok')) {
    loadTabelBahanAjar();
  }

});
