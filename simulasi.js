/* =========================================================
   simulasi.js — halaman Simulasi TKA (simulasi.html)
   Menampilkan satu sesi 55 soal dengan batas waktu 70 menit.
   Tiap jawaban langsung disimpan, jadi menutup halaman tidak
   menghapus apa pun. Waktu dihitung dari batas akhir, bukan
   dari detik yang lewat di layar.
   ========================================================= */
(function () {
  'use strict';

  const T = window.OwlyTKA;
  const body = document.getElementById('tkaBody');
  if (!T || !body) return;

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const SUBJ = { ind: 'Bahasa Indonesia', mtk: 'Matematika' };

  const bar = document.querySelector('[data-tka-bar]');
  const kotakWaktu = document.querySelector('[data-timer]');
  const labelWaktu = document.querySelector('[data-sisa]');
  const tombolKumpul = document.querySelector('[data-kumpul]');

  let s = T.ambil();
  let i = 0;
  let detak = null;

  const pad = n => String(n).padStart(2, '0');
  const sisaTeks = () => {
    const d = Math.max(0, Math.ceil(T.sisaDetik(s)));
    return pad(Math.floor(d / 60)) + ':' + pad(d % 60);
  };

  function hentikanDetak() {
    if (detak) clearInterval(detak);
    detak = null;
  }

  function tampilkanBar(on) {
    if (tombolKumpul) tombolKumpul.hidden = !on;
    if (kotakWaktu) kotakWaktu.hidden = !on;
    if (bar) bar.classList.toggle('is-ujian', on);
  }

  function gambarWaktu() {
    if (!s) return;
    const d = T.sisaDetik(s);
    if (labelWaktu) labelWaktu.textContent = sisaTeks();
    if (kotakWaktu) {
      kotakWaktu.classList.toggle('is-dekat', d <= 600 && d > 300);
      kotakWaktu.classList.toggle('is-habis', d <= 300);
    }
  }

  function pasangDetak() {
    hentikanDetak();
    gambarWaktu();
    detak = setInterval(() => {
      if (!s || s.selesai) { hentikanDetak(); return; }
      gambarWaktu();
      if (T.sisaDetik(s) <= 0) kumpulkan(s.keluar ? 'keluar' : 'habis');
    }, 500);
  }

  /* ---------- Layar pembuka ---------- */
  function renderAwal() {
    hentikanDetak();
    s = null;
    i = 0;
    T.hapus();
    tampilkanBar(false);
    body.innerHTML =
      '<section class="tka__intro">' +
        '<h1>Mau simulasi mapel apa?</h1>' +
        '<div class="tka__pilih">' +
          '<button class="tka__pick" type="button" data-pilih="ind"><b>Bahasa Indonesia</b><span>30 soal · 70 menit</span></button>' +
          '<button class="tka__pick" type="button" data-pilih="mtk"><b>Matematika</b><span>25 soal · 70 menit</span></button>' +
          '<button class="tka__pick" type="button" data-pilih="hard"><b>Matematika · Hard</b><span>30 soal · 70 menit</span></button>' +
          '<button class="tka__pick" type="button" data-pilih="hardind"><b>Bahasa Indonesia · Hard</b><span>30 soal · 70 menit</span></button>' +
          '<button class="tka__pick" type="button" data-pilih="qrlit"><b>Literasi SMP</b><span>25 soal · 70 menit</span></button>' +
          '<button class="tka__pick" type="button" data-pilih="qrnum"><b>Numerasi SMP</b><span>35 soal · 70 menit</span></button>' +
        '</div>' +
        '<ul class="tka__aturan">' +
          '<li>Waktu terus berjalan walau halaman ditutup atau ponsel dimatikan.</li>' +
          '<li>Keluar di tengah ujian bukan berarti bebas: jawabanmu tetap tersimpan dan waktu tetap dihitung.</li>' +
          '<li>Saat waktu habis, jawaban dikumpulkan otomatis dan hasilnya muncul di notifikasi.</li>' +
        '</ul>' +
        '<div class="tka__aksi">' +
          '<a class="btn-act" href="latihan.html"><span>Kembali ke latihan</span></a>' +
        '</div>' +
      '</section>';
    body.querySelectorAll('[data-pilih]').forEach(b => {
      b.addEventListener('click', () => {
        s = T.mulai(b.dataset.pilih);
        i = 0;
        render();
      });
    });
  }

  /* ---------- Badan soal per jenis ---------- */
  function tabelHtml(q, dipilih) {
    const jawab = dipilih && typeof dipilih === 'object' && !Array.isArray(dipilih) ? dipilih : {};
    return '<div class="tka__tabelwrap"><table class="tka__tabel">' +
      '<thead><tr><th scope="col">Pernyataan</th>' +
        q.cols.map(c => '<th scope="col">' + c + '</th>').join('') +
      '</tr></thead><tbody>' +
      q.rows.map((r, k) =>
        '<tr><td>' + r.t + '</td>' +
          q.cols.map((c, j) =>
            '<td><button class="tka__pilihbulat' + (jawab[k] === j ? ' is-pilih' : '') + '" type="button" role="radio"' +
              ' aria-checked="' + (jawab[k] === j ? 'true' : 'false') + '"' +
              ' aria-label="' + c + ' untuk pernyataan ' + (k + 1) + '"' +
              ' data-baris="' + k + '" data-kolom="' + j + '"><i></i></button></td>').join('') +
        '</tr>').join('') +
      '</tbody></table></div>' +
      '<p class="tka__hint">Pilih satu kolom untuk tiap pernyataan.</p>';
  }

  function opsiHtml(q, dipilih) {
    if (q.type === 'multi') {
      const pilih = Array.isArray(dipilih) ? dipilih : [];
      return '<div class="tka__opts tka__opts--multi" role="group" aria-label="Pilihan jawaban, boleh lebih dari satu">' +
        q.options.map((o, k) =>
          '<button class="tka__opt' + (pilih.indexOf(k) >= 0 ? ' is-pilih' : '') + '" type="button" role="checkbox"' +
            ' aria-checked="' + (pilih.indexOf(k) >= 0 ? 'true' : 'false') + '" data-opt="' + k + '">' +
            '<b>' + LETTERS[k] + '</b><span>' + o + '</span></button>').join('') +
        '</div><p class="tka__hint">Boleh pilih lebih dari satu.</p>';
    }
    return '<div class="tka__opts" role="radiogroup" aria-label="Pilihan jawaban">' +
      q.options.map((o, k) =>
        '<button class="tka__opt' + (dipilih === k ? ' is-pilih' : '') + '" type="button" role="radio"' +
          ' aria-checked="' + (dipilih === k ? 'true' : 'false') + '" data-opt="' + k + '">' +
          '<b>' + LETTERS[k] + '</b><span>' + o + '</span></button>').join('') +
      '</div>';
  }

  /* ---------- Soal ---------- */
  function renderSoal() {
    const q = s.soal[i];
    const dipilih = s.jawab[i];

    body.innerHTML =
      '<section class="tka__que">' +
        '<div class="tka__meta">' +
          '<span class="chip">' + SUBJ[q.subject] + ' · ' + q.bab + '</span>' +
          '<span>Soal ' + (i + 1) + ' dari ' + s.soal.length + '</span>' +
        '</div>' +
        '<article class="tka__card">' +
          (q.stimulus ? '<div class="tka__stimulus">' + q.stimulus + '</div>' : '') +
          '<p class="tka__q">' + q.question + '</p>' +
          (q.type === 'table' ? tabelHtml(q, dipilih) : opsiHtml(q, dipilih)) +
        '</article>' +
        '<div class="tka__foot">' +
          '<button class="btn-act" type="button" data-prev' + (i === 0 ? ' disabled' : '') + '><span>Sebelumnya</span></button>' +
          '<details class="tka__info"><summary>Aturan singkat</summary>' +
            '<p>Waktu tidak bisa dijeda. Kalau halaman ditutup, hitungan tetap jalan dan notifikasi akan mengingatkanmu saat kembali.</p>' +
          '</details>' +
          '<button class="btn-act btn-act--red" type="button" data-next' +
            (i === s.soal.length - 1 ? ' disabled' : '') + '><span>Berikutnya</span></button>' +
        '</div>' +
      '</section>' +
      '<aside class="tka__nav">' +
        '<p class="tka__navlabel">Nomor soal</p>' +
        '<div class="tka__grid">' +
          s.soal.map((_, k) =>
            '<button class="tka__cell' + (T.terjawab(s.soal[k], s.jawab[k]) ? ' is-done' : '') + (k === i ? ' is-now' : '') +
            '" type="button" data-nav="' + k + '" aria-label="Soal ' + (k + 1) + '">' + (k + 1) + '</button>').join('') +
        '</div>' +
        '<p class="tka__legend"><i class="tka__legend-done"></i> sudah dijawab</p>' +
        '<p class="tka__legend"><i class="tka__legend-now"></i> sedang dibuka</p>' +
        '<button class="btn-act tka__kumpul" type="button" data-kumpul-kecil><span>Kumpulkan</span></button>' +
      '</aside>';

    body.querySelectorAll('[data-opt]').forEach(b => {
      b.addEventListener('click', () => pilihOpsi(Number(b.dataset.opt)));
    });
    body.querySelectorAll('[data-kolom]').forEach(b => {
      b.addEventListener('click', () => pilihTabel(Number(b.dataset.baris), Number(b.dataset.kolom)));
    });

    const prev = body.querySelector('[data-prev]');
    const next = body.querySelector('[data-next]');
    if (prev) prev.addEventListener('click', () => pindah(i - 1));
    if (next) next.addEventListener('click', () => pindah(i + 1));
    body.querySelectorAll('[data-nav]').forEach(b => {
      b.addEventListener('click', () => pindah(Number(b.dataset.nav)));
    });
    const kecil = body.querySelector('[data-kumpul-kecil]');
    if (kecil) kecil.addEventListener('click', tanyaKumpul);
  }

  function pindah(k) {
    if (!s || k < 0 || k >= s.soal.length) return;
    i = k;
    renderSoal();
    if (window.innerWidth < 900 && body.firstElementChild && body.firstElementChild.scrollIntoView) {
      body.firstElementChild.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function pilihOpsi(k) {
    if (!s || s.selesai) return;
    const q = s.soal[i];
    if (q.type === 'multi') {
      const kini = Array.isArray(s.jawab[i]) ? s.jawab[i].slice() : [];
      const pos = kini.indexOf(k);
      if (pos >= 0) kini.splice(pos, 1);
      else kini.push(k);
      s.jawab[i] = kini;
    } else {
      s.jawab[i] = k;
    }
    T.simpan(s);
    renderSoal();
  }

  function pilihTabel(baris, kolom) {
    if (!s || s.selesai) return;
    const lama = s.jawab[i];
    const kini = lama && typeof lama === 'object' && !Array.isArray(lama) ? Object.assign({}, lama) : {};
    kini[baris] = kolom;
    s.jawab[i] = kini;
    T.simpan(s);
    renderSoal();
  }

  /* ---------- Hasil ---------- */
  function barisRinci(nama, benar, total) {
    return '<div class="tka__rinci-row"><span>' + nama + '</span><b>' + benar + ' / ' + total + '</b></div>';
  }

  /* ---------- Pembahasan & kunci jawaban ---------- */
  const singkat = c => /^([\d.,\/]+|.)$/.test(String(c)) ? String(c) : String(c).charAt(0);

  function kunciSingkat(q) {
    if (q.type === 'table') return q.rows.map(r => singkat(q.cols[r.a])).join(' ');
    if (q.type === 'multi') return q.answer.map(k => LETTERS[k]).join(', ');
    return LETTERS[q.answer];
  }

  function statusSoal(q, v) {
    if (!T.terjawab(q, v)) return 'kosong';
    return T.benar(q, v) ? 'benar' : 'salah';
  }

  const NAMA_STATUS = { benar: 'Benar', salah: 'Salah', kosong: 'Tidak dijawab' };

  function kunciOpsi(q, v) {
    const kunci = [].concat(q.answer);
    const dipilih = v == null ? [] : [].concat(v).map(Number);
    return '<ul class="bahas__opts">' + q.options.map((o, k) => {
      const betul = kunci.indexOf(k) >= 0;
      const pilih = dipilih.indexOf(k) >= 0;
      return '<li class="' + (betul ? 'is-kunci' : pilih ? 'is-salah' : '') + '">' +
        '<b>' + LETTERS[k] + '</b><span>' + o + '</span>' +
        '<small>' + [betul ? 'Kunci' : '', pilih ? 'Jawabanmu' : ''].filter(Boolean).join(' · ') + '</small></li>';
    }).join('') + '</ul>';
  }

  function kunciTabel(q, v) {
    const jawab = v || {};
    return '<div class="tka__tabelwrap"><table class="tka__tabel bahas__tabel">' +
      '<thead><tr><th scope="col">Pernyataan</th><th scope="col">Kunci</th><th scope="col">Jawabanmu</th></tr></thead><tbody>' +
      q.rows.map((r, k) => {
        const ada = jawab[k] != null;
        return '<tr><td>' + r.t + '</td><td>' + q.cols[r.a] + '</td>' +
          '<td class="' + (ada && jawab[k] === r.a ? 'is-kunci' : 'is-salah') + '">' + (ada ? q.cols[jawab[k]] : '–') + '</td></tr>';
      }).join('') +
      '</tbody></table></div>';
  }

  function pembahasanHtml(st) {
    const status = st.soal.map((q, k) => statusSoal(q, st.jawab[k]));
    return '<section class="bahas">' +
      '<h2>Kunci jawaban</h2>' +
      '<p class="bahas__ket">Ketuk nomor untuk membuka pembahasannya.</p>' +
      '<div class="bahas__kunci">' +
        st.soal.map((q, k) =>
          '<button type="button" class="is-' + status[k] + '" data-buka="' + k + '"' +
            ' aria-label="Soal ' + (k + 1) + ', ' + NAMA_STATUS[status[k]] + ', kunci ' + kunciSingkat(q) + '">' +
            '<small>' + (k + 1) + '</small><b>' + kunciSingkat(q) + '</b></button>').join('') +
      '</div>' +
      '<div class="bahas__kepala"><h2>Pembahasan</h2>' +
        '<label><input type="checkbox" data-saring> Hanya yang salah atau kosong</label></div>' +
      st.soal.map((q, k) =>
        '<details class="bahas__item is-' + status[k] + '" data-item="' + k + '">' +
          '<summary><b>Soal ' + (k + 1) + '</b><span>' + NAMA_STATUS[status[k]] + '</span></summary>' +
          '<div class="bahas__isi">' +
            (q.stimulus ? '<div class="tka__stimulus">' + q.stimulus + '</div>' : '') +
            '<p class="tka__q">' + q.question + '</p>' +
            (q.type === 'table' ? kunciTabel(q, st.jawab[k]) : kunciOpsi(q, st.jawab[k])) +
            (q.explain ? '<div class="bahas__jelas"><b>Pembahasan</b><p>' + q.explain + '</p></div>' : '') +
          '</div>' +
        '</details>').join('') +
    '</section>';
  }

  function pasangPembahasan() {
    body.querySelectorAll('[data-buka]').forEach(b => {
      b.addEventListener('click', () => {
        const item = body.querySelector('[data-item="' + b.dataset.buka + '"]');
        item.hidden = false;
        item.open = true;
        item.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    const saring = body.querySelector('[data-saring]');
    saring.addEventListener('change', () => {
      body.querySelectorAll('.bahas__item').forEach(el => {
        el.hidden = saring.checked && el.classList.contains('is-benar');
      });
    });
  }

  function renderHasil(st) {
    hentikanDetak();
    const h = st.hasil;
    if (!h) return renderAwal();

    st.dilihat = true;
    T.simpan(st);
    tampilkanBar(false);

    const nilai = Math.round(h.benar / h.total * 100);
    body.innerHTML =
      '<section class="tka__hasil">' +
        '<p class="eyebrow eyebrow--olive">HASIL SIMULASI TKA</p>' +
        '<span class="tka__skor">' + h.benar + ' / ' + h.total + '</span>' +
        '<h1>' + (h.benar >= h.total * 0.7 ? 'Bekalmu sudah kuat.' : h.benar >= h.total * 0.4 ? 'Sudah ada dasarnya.' : 'Masih ada ruang untuk naik.') + '</h1>' +
        '<p class="tka__lead">' + T.pesanHasil(st) + '</p>' +
        '<div class="tka__rinci">' +
          (h.ind.total ? barisRinci('Bahasa Indonesia', h.ind.benar, h.ind.total) : '') +
          (h.mtk.total ? barisRinci('Matematika', h.mtk.benar, h.mtk.total) : '') +
          barisRinci('Soal dijawab', h.dijawab, h.total) +
        '</div>' +
        '<p class="tka__nilai">Nilai ' + nilai + ' dari 100.</p>' +
        '<div class="tka__aksi">' +
          '<button class="btn-act btn-act--red" type="button" data-ulang><span>Mulai simulasi baru</span></button>' +
          '<a class="btn-act" href="bank-soal.html"><span>Buka bank soal</span></a>' +
          '<a class="btn-act" href="latihan.html"><span>Kembali ke latihan</span></a>' +
        '</div>' +
      '</section>' +
      pembahasanHtml(st);

    pasangPembahasan();
    body.querySelector('[data-ulang]').addEventListener('click', () => {
      i = 0;
      renderAwal();
    });
  }

  /* ---------- Kumpulkan ---------- */
  function kumpulkan(alasan) {
    if (!s || s.selesai) return;
    hentikanDetak();
    s = T.selesaikan(s, alasan || 'kumpul');
    renderHasil(s);
  }

  function tanyaKumpul() {
    if (!s || s.selesai) return;
    const terjawab = s.soal.filter((q, k) => T.terjawab(q, s.jawab[k])).length;
    const kosong = s.soal.length - terjawab;

    const lapis = document.createElement('div');
    lapis.className = 'tka__ask';
    lapis.innerHTML =
      '<div class="tka__askbox" role="dialog" aria-modal="true" aria-labelledby="askJudul">' +
        '<h2 id="askJudul">Kumpulkan sekarang?</h2>' +
        '<p>' + terjawab + ' soal sudah dijawab, ' + kosong + ' masih kosong. Jawaban tidak bisa diubah setelah dikumpulkan.</p>' +
        '<div class="tka__aksi">' +
          '<button class="btn-act" type="button" data-batal><span>Lanjut mengerjakan</span></button>' +
          '<button class="btn-act btn-act--red" type="button" data-ya><span>Kumpulkan</span></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(lapis);

    const tutup = () => lapis.remove();
    lapis.querySelector('[data-batal]').addEventListener('click', tutup);
    lapis.querySelector('[data-ya]').addEventListener('click', () => { tutup(); kumpulkan('kumpul'); });
    lapis.addEventListener('click', e => { if (e.target === lapis) tutup(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key !== 'Escape') return;
      tutup();
      document.removeEventListener('keydown', esc);
    });
    lapis.querySelector('[data-ya]').focus();
  }

  /* ---------- Kerangka ---------- */
  function render() {
    if (!s) return renderAwal();
    if (s.selesai && s.hasil) return renderHasil(s);
    if (T.sisaDetik(s) <= 0) return kumpulkan(s.keluar ? 'keluar' : 'habis');

    s.keluar = false;
    T.simpan(s);
    tampilkanBar(true);
    renderSoal();
    pasangDetak();
  }

  if (tombolKumpul) tombolKumpul.addEventListener('click', tanyaKumpul);

  /* keluar dari halaman saat ujian berjalan tetap dihitung: waktunya jalan */
  window.addEventListener('pagehide', () => {
    if (s && !s.selesai) {
      s.keluar = true;
      T.simpan(s);
    }
  });

  if (!s) renderAwal();
  else if (s.selesai) renderHasil(s);
  else if (T.sisaDetik(s) <= 0) kumpulkan(s.keluar ? 'keluar' : 'habis');
  else render();
})();
