/* =========================================================
   soal-tka.js — NASKAH SOAL TKA DARI SEKOLAH
   Empat naskah asli, disimpan terpisah dari bank soal latihan
   (soal.js) supaya tidak tercampur dengan soal buatan Ωwly.

   Aturan penyimpanan:
   - Urutan soal sama persis dengan naskah asli (tidak diacak).
   - Jenis jawaban: pg (satu jawaban), multi (lebih dari satu),
     table (tabel pernyataan dengan dua kolom).
   - Naskah asli berisi 20 soal. Kekurangannya dilengkapi soal
     bergaya TKA sampai 30 soal (Bahasa Indonesia) atau 25 soal
     (Matematika). Soal tambahan diberi tanda pada "catatan".
   - Beberapa soal pada naskah Matematika aslinya berupa gambar.
     Bagian itu dituliskan sebagai teks agar tetap bisa dikerjakan.
   ========================================================= */

/* gambar soal TKA Hard */
const IMG = (n, alt) => '<img class="soal-gambar" src="soal/tka-hard/q' + n + '.png" alt="' + alt + '">';

const SOAL_TKA = [

/* ================================================================
   NASKAH 1 · PEMANTAPAN TKA — LITERASI PERIODE 1 (Bahasa Indonesia)
   ================================================================ */
{
  id: 'pemantapan-ind',
  nama: 'Pemantapan TKA · Literasi Periode 1',
  subject: 'ind',
  tanggal: 'Selasa, 27 Oktober 2026',
  asal: 'SMP Taruna Bakti Bandung',
  catatan: 'Naskah asli, urutan tidak diacak. Soal 21–30 ditambahkan bergaya TKA untuk melengkapi 30 soal.',
  soal: [
    {
      n: 1, type: 'table', cols: ['Sesuai', 'Tidak Sesuai'],
      stimulus: `<p>Kondisi lingkungan perkotaan Yogyakarta menghadapi tekanan signifikan akibat urbanisasi pesat, pertumbuhan populasi, dan keterbatasan lahan. Isu paling mendesak adalah pengelolaan sampah, yang telah mencapai tahap "darurat sampah" sejak penutupan permanen Tempat Pemrosesan Akhir (TPA) Piyungan. Kota ini menghasilkan sekitar 300 ton sampah per hari, melebihi kapasitas penanganan lokal, yang menyebabkan penumpukan sampah liar. Pemerintah kota berupaya mengatasi ini melalui pelarangan plastik sekali pakai dan mengoptimalkan pengolahan sampah dari sumbernya, tetapi tantangan logistik tetap besar.</p>
        <p>Selain sampah, masalah lingkungan lain yang menonjol adalah kualitas udara dan minimnya Ruang Terbuka Hijau (RTH). Tingkat polusi udara sering berada dalam kategori sedang karena padatnya aktivitas kendaraan bermotor. Di sisi lain, realisasi RTH publik di Yogyakarta baru mencapai sekitar 2,6 juta m², sangat jauh dari target minimal 30% yang diamanatkan undang-undang. Keterbatasan lahan menjadi penghalang utama dalam penyediaan ruang hijau yang diperlukan untuk menjaga keseimbangan ekologis kota.</p>`,
      question: 'Tentukan kesesuaian pernyataan berikut dengan isi teks tersebut!',
      rows: [
        { t: 'Penyediaan ruang terbuka hijau terkendala lahan yang terbatas.', a: 0 },
        { t: 'Kapasitas penanganan lokal mampu mengatasi masalah sampah.', a: 1 },
        { t: 'Urbanisasi dan pertumbuhan penduduk menyebabkan masalah lingkungan.', a: 0 }
      ],
      explain: 'RTH terhambat keterbatasan lahan (sesuai). Sampah 300 ton per hari melebihi kapasitas penanganan lokal (tidak sesuai). Urbanisasi dan pertumbuhan penduduk disebut sebagai penyebab tekanan lingkungan (sesuai).',
      tambahan: false
    },
    {
      n: 2, type: 'pg',
      stimulus: '<p>Bacalah kembali teks tentang kondisi lingkungan perkotaan Yogyakarta pada soal nomor 1.</p>',
      question: 'Gagasan pendukung paragraf pertama yang sesuai adalah ...',
      options: [
        'Realisasi RTH publik baru mencapai 2,6 juta m².',
        'Penumpukan sampah liar diakibatkan tingginya produksi sampah yang melebihi kapasitas penanganan lokal.',
        'Tingkat polusi udara sering berada dalam kategori sedang.',
        'Ketersediaan lahan yang semakin berkurang diakibatkan oleh banyaknya ruang terbuka hijau.'
      ],
      answer: 1,
      explain: 'Paragraf pertama membahas sampah: produksi 300 ton per hari melebihi kapasitas sehingga sampah menumpuk liar. Pilihan lain berasal dari paragraf kedua atau berisi hubungan sebab-akibat yang terbalik.',
      tambahan: false
    },
    {
      n: 3, type: 'multi',
      stimulus: `<h4>Cara Membuat Konten YouTube Shorts</h4>
        <p>YouTube Shorts merupakan fitur YouTube yang memungkinkan pengguna membagikan video pendek berdurasi singkat. Konten ini banyak diminati karena mudah dibuat, menarik, dan cepat menjangkau penonton. Oleh karena itu, diperlukan pemahaman yang tepat mengenai langkah-langkah pembuatannya agar hasil video sesuai dengan ketentuan.</p>
        <p><b>Langkah-langkah</b></p>
        <ol>
          <li>Pastikan Anda telah memiliki akun YouTube yang aktif dan aplikasi YouTube telah terpasang di perangkat yang digunakan.</li>
          <li>Siapkan ide atau konsep video yang akan dibuat agar isi konten lebih terarah dan mudah dipahami penonton.</li>
          <li>Rekam video menggunakan kamera ponsel dengan posisi vertikal atau rasio 9:16.</li>
          <li>Pastikan durasi video tidak lebih dari 60 detik agar sesuai dengan ketentuan YouTube Shorts.</li>
          <li>Setelah merekam, buka aplikasi YouTube di ponsel yang digunakan.</li>
          <li>Tekan ikon tanda tambah (+) yang berada di bagian bawah layar.</li>
          <li>Pilih menu Buat Short atau Upload video sesuai kebutuhan.</li>
          <li>Jika memilih unggah video, pastikan kembali format video sudah vertikal.</li>
          <li>Tambahkan judul yang menarik dan relevan dengan isi video agar penonton tertarik.</li>
          <li>Sertakan tagar #Shorts pada judul atau deskripsi agar video terdeteksi sebagai YouTube Shorts.</li>
          <li>Atur audiens video menjadi privat, kemudian pilih untuk anak-anak atau umum, sesuai sasaran penonton.</li>
          <li>Periksa kembali seluruh bagian video sebelum dipublikasikan.</li>
          <li>Tekan tombol Upload untuk mengunggah video ke YouTube.</li>
          <li>Tunggu hingga proses unggahan selesai dengan sempurna.</li>
          <li>Setelah proses selesai, YouTube Shorts siap ditonton oleh pengguna lain.</li>
        </ol>
        <p>Dengan mengikuti langkah-langkah tersebut secara berurutan, siapa pun dapat membuat dan membagikan konten YouTube Shorts secara mudah, aman, dan praktis. (Sumber: support.google.com/youtube)</p>`,
      question: 'Istilah media sosial yang terdapat pada teks tersebut adalah ...',
      options: ['upload', 'relevan', 'konsep', 'Audiens'],
      answer: [0, 3],
      explain: '“Upload” dan “audiens” adalah istilah yang lazim dipakai dalam media sosial. “Relevan” dan “konsep” adalah kosakata umum, bukan istilah media sosial.',
      tambahan: false
    },
    {
      n: 4, type: 'multi',
      stimulus: `<h4>Saatnya Para Pelari Bercerita</h4>
        <p>Pelari di Tangerang 10K tidak hanya berlomba. Sekitar 2.500 peserta juga akan melintasi titik-titik menarik di Kota Tangerang. Dengan berlari, mereka berbagi cerita tentang apa saja, mulai dari ambisi berdiri di podium hingga harapan tentang kota yang terus bertumbuh. Aneka kisah itu dituangkan dalam Tangerang 10K, ajang lari yang bakal diikuti 2.500 peserta dari berbagai daerah, Minggu (7/12/2025).</p>
        <p>Antusiasme pelari untuk berbagi cerita itu tampak saat pengambilan race pack Tangerang 10K di Pasific Garden, Kota Tangerang, Banten, Sabtu (6/12). Sejak pukul 10.00 WIB, para peserta bergantian menuliskan pesan hingga harapan di papan "Whats your running story?".</p>
        <p>Beberapa tulisan itu mengandung harapan, seperti "semoga podium ya" atau "wong mbatu (orang Batu) ke Tangerang 10K, podium yuk". Ada juga yang lucu, seperti "lari pagi itu sehat, lari dari kenyataan itu tidak sehat, jujurly (jujur), aku mls (malas) sekali lari, tp (tapi) okelah".</p>
        <p>Meskipun beragam, berbagai coretan itu menunjukkan antusiasme pelari mengikuti ajang yang digelar Pemerintah Kota Tangerang bersama harian Kompas (Kompas.id) dan Bank BJB.</p>
        <p>Joliansyah (24) dan Wandi Agustian (25), misalnya, sengaja terbang dari Belitung Timur, Bangka Belitung, Jumat (5/12). "Sebenarnya kami bertiga, tetapi yang satu lagi baru berangkat hari ini. Makanya, race pack-nya saya ambilkan," ucap Joliansyah yang menenteng dua tas race pack berisi jersei, nomor BIB atau nomor dada, dan produk pendukung lainnya. Demi Tangerang 10K, ia juga menyewa penginapan setempat. (Kompas, 7 Desember 2025, dengan penyesuaian)</p>`,
      question: 'Pernyataan yang sesuai dengan isi teks berita di atas adalah ...',
      options: [
        'Jumlah pelari yang mengikuti Tangerang 10K sekitar 2.500 dan berasal dari berbagai daerah dan negara.',
        'Tangerang 10K dilaksanakan pada hari Minggu, 7 Desember 2025 di Pasific Garden, Kota Tangerang, Banten.',
        'Penyelenggara Tangerang 10K adalah Pemerintah Kota Tangerang bersama harian Kompas (Kompas.id) dan Bank BJB.',
        'Para peserta Tangerang 10K menuliskan pesan hingga harapan di papan "Whats your running story?".'
      ],
      answer: [2, 3],
      explain: 'Teks menyebut peserta berasal dari berbagai daerah (bukan negara) dan Pasific Garden adalah tempat pengambilan race pack, bukan lokasi lomba. Pernyataan tentang penyelenggara (Pemkot, Kompas, Bank BJB) dan papan cerita sesuai teks.',
      tambahan: false
    },
    {
      n: 5, type: 'multi',
      stimulus: '<p>Bacalah kembali teks berita tentang Tangerang 10K pada soal nomor 4.</p>',
      question: 'Berdasarkan teks berita di atas, hal yang dapat dilakukan pihak-pihak nonpemerintah untuk menggiatkan olahraga di masyarakat adalah ...',
      options: [
        'melakukan kegiatan olahraga yang menguntungkan secara finansial',
        'mendirikan kelompok-kelompok olahraga yang berbiaya murah atau gratis',
        'menjadi sponsor penyelenggaraan kegiatan olahraga yang bersifat massal',
        'melaksanakan kegiatan olahraga jika didanai oleh pemerintah'
      ],
      answer: [1, 2],
      explain: 'Pihak nonpemerintah dapat membuka akses olahraga lewat kelompok murah/gratis dan menjadi sponsor acara massal. Menjadikan olahraga alat mencari untung atau menunggu dana pemerintah tidak menggiatkan partisipasi.',
      tambahan: false
    },
    {
      n: 6, type: 'pg',
      stimulus: '<p>Bacalah kembali teks berita tentang Tangerang 10K pada soal nomor 4.</p>',
      question: 'Berdasarkan teks berita di atas, apa yang membuat teks tersebut belum memuat unsur-unsur berita secara lengkap?',
      options: [
        'Teks tersebut belum memuat peristiwa apa yang diberitakan.',
        'Tempat pelaksanaan kegiatan belum dibahas dalam teks tersebut.',
        'Teks tersebut belum menjelaskan siapa saja yang terlibat dalam peristiwa.',
        'Alasan penyelenggaraan kegiatan belum disampaikan dalam teks tersebut.'
      ],
      answer: 3,
      explain: 'Peristiwa, tempat, dan tokoh sudah ada. Yang belum dijelaskan adalah alasan atau latar belakang mengapa Tangerang 10K digelar.',
      tambahan: false
    },
    {
      n: 7, type: 'pg',
      stimulus: `<p>Bencana banjir bandang dan tanah longsor yang melanda Sumatra Barat, Sumatra Utara dan Aceh pada akhir November lalu terjadi karena beberapa penyebab seperti curah hujan tinggi. Namun juga ada alasan lain yakni kerusakan ekosistem hutan di hulu Daerah Aliran Sungai (DAS) karena deforestasi.</p>
        <p>Menurut Peneliti Hidrologi Hutan dan Konservasi DAS UGM, Hatma Suryatmojo, hutan di wilayah DAS memiliki peranan seperti penyangga hidrologis. Ini bisa menjadi spons untuk menyerap air hujan ke dalam tanah, seraya menahannya untuk tidak langsung masuk ke sungai.</p>
        <p>Dari hasil berbagai penelitian di hutan tropis alami Kalimantan dan Sumatera, kemampuan hutan di wilayah tersebut menahan dan menampung air hujan di tajuk mencapai 15-35% dari hujan. Dengan permukaan tanah yang tidak terganggu bisa memasukkan air ke dalam tanah mencapai 55%, jadi limpasan permukaan ke badan sungai hanya 10-20% saja. Sementara itu, kemampuan hutan mengembalikan air ke atmosfer lewat proses evapotranspirasi mencapai 25 hingga 40 persen dari total hujan. (cnbcindonesia.com)</p>`,
      question: 'Berdasarkan teks tersebut yang dapat menjadi spons untuk menyerap air ke dalam tanah seraya menahan untuk tidak langsung masuk ke sungai menunjuk pada ...',
      options: [
        'hutan di wilayah DAS',
        'hutan tropis Kalimantan',
        'hutan tropis Sumatera',
        'hutan hasil deforestasi'
      ],
      answer: 0,
      explain: 'Kalimat “hutan di wilayah DAS memiliki peranan seperti penyangga hidrologis … bisa menjadi spons” menjadi rujukan langsung jawaban.',
      tambahan: false
    },
    {
      n: 8, type: 'pg',
      stimulus: '<p>Bacalah kembali teks tentang banjir bandang dan kerusakan DAS pada soal nomor 7.</p>',
      question: 'Tindakan yang tepat bagi kita untuk mencegah peristiwa tersebut terulang adalah ...',
      options: [
        'mencintai lingkungan dengan berperan serta pada kegiatan pelestarian lingkungan.',
        'mengusulkan pada yang berwenang untuk menghukum pelaku deforestasi hutan.',
        'mendukung agar pembelajaran terkait lingkungan hidup termuat pada kurikulum.',
        'merancang undang-undang tentang pentingnya menjaga ekosistem hutan.'
      ],
      answer: 0,
      explain: 'Tindakan yang bisa langsung dilakukan pelajar adalah ikut serta dalam kegiatan pelestarian lingkungan. Pilihan lain berupa kebijakan yang bukan kewenangan kita sehari-hari.',
      tambahan: false
    },
    {
      n: 9, type: 'pg',
      stimulus: '<p>"Nada, minggu depan kita harus pindah ke Jogjakarta. Ayah dipindahtugaskan di sana." Bagaikan petir di siang bolong menyambar Nada yang seketika itu langsung diam mematung.</p>',
      question: 'Makna simbol petir di siang bolong pada kutipan cerpen tersebut adalah ...',
      options: ['merasa sedih', 'merasa bingung', 'sangat terkejut', 'merasa heran'],
      answer: 2,
      explain: 'Ungkapan “petir di siang bolong” menggambarkan kabar yang datang tiba-tiba dan mengejutkan, diperkuat oleh reaksi Nada yang diam mematung.',
      tambahan: false
    },
    {
      n: 10, type: 'table', cols: ['Benar', 'Salah'],
      stimulus: `<h4>Film Na Willa: Mengungkap Cerita di Balik Keindahan</h4>
        <p>Film Na Willa menjadi sorotan karena memadukan alur drama yang emosional dengan sinematografi yang kuat. Ceritanya berpusat pada Willa, seorang wanita muda yang berjuang menghadapi berbagai kesulitan hidup sambil mencari jati diri dan tujuan. Perjalanan Willa memperlihatkan konflik batin, keberanian, keraguan, serta ketekunan untuk tetap melangkah meskipun penuh ketidakpastian.</p>
        <p>Kekuatan film ini terletak pada visual yang tertata rapi, permainan warna dan cahaya yang membangun suasana, serta musik yang menyatu dengan emosi setiap adegan. Karakter pendukung - keluarga, teman, hingga antagonis - menambah lapisan konflik dan dinamika cerita.</p>
        <p>Akting para pemain, terutama pemeran Willa, terasa autentik dan natural. Penyutradaraan yang detail membuat setiap adegan memiliki makna, menghadirkan ketegangan, kehangatan, dan refleksi personal. Tema utama film ini adalah pencarian jati diri serta keteguhan hati menghadapi tantangan hidup, disertai pesan tentang arti hubungan manusia: dukungan, kasih sayang, dan konflik yang membentuk karakter.</p>
        <p>Dengan narasi yang mendalam, tak mudah ditebak, dan kaya emosi, Na Willa bukan hanya hiburan, tetapi pengalaman yang menginspirasi dan relevan dengan kehidupan nyata. (tradisifilm.com)</p>`,
      question: 'Tentukan kebenaran opini penulis berikut berdasarkan teks tersebut!',
      rows: [
        { t: 'Film Na Willa menjadi sorotan karena memadukan alur drama yang emosional dengan sinematografi yang kuat.', a: 0 },
        { t: 'Akting para pemain, terutama pemeran Willa, terasa autentik dan natural.', a: 0 },
        { t: 'Tokoh utamanya bernama Willa, seorang wanita muda yang berjuang menghadapi berbagai kesulitan hidup.', a: 0 }
      ],
      explain: 'Ketiga pernyataan adalah pendapat penulis yang dinyatakan langsung di dalam teks ulasan, sehingga ketiganya benar menurut teks.',
      tambahan: false
    },
    {
      n: 11, type: 'pg',
      stimulus: '<p>Bacalah kembali teks ulasan film Na Willa pada soal nomor 10.</p>',
      question: 'Simpulan paling akurat yang merangkum keseluruhan teks adalah ...',
      options: [
        'Na Willa menekankan konflik batin tokoh utama sehingga aspek lain menjadi kurang menonjol.',
        'Na Willa menggabungkan unsur cerita, visual, musik, dan akting untuk menghadirkan pengalaman menonton yang bermakna.',
        'Na Willa terutama ingin menunjukkan pentingnya karakter pendukung dalam membangun alur cerita.',
        'Na Willa berhasil karena sutradaranya fokus pada sinematografi dan mengabaikan emosi tokoh.'
      ],
      answer: 1,
      explain: 'Teks memuji cerita, visual, musik, dan akting secara seimbang, lalu menyebut film ini sebagai pengalaman yang menginspirasi.',
      tambahan: false
    },
    {
      n: 12, type: 'pg',
      stimulus: '<p>Bacalah kembali teks ulasan film Na Willa pada soal nomor 10.</p>',
      question: 'Alasan yang paling tepat mengapa judul tersebut sesuai dengan isi teks adalah ...',
      options: [
        'Karena film Na Willa hanya menampilkan keindahan visual dan kurang mementingkan karakter cerita tokohnya.',
        'Karena teks menjelaskan bahwa penonton lebih memperhatikan keindahan musik dibandingkan rangkaian ceritanya.',
        'Karena teks menunjukkan bahwa di balik sinematografi yang indah terdapat konflik, pesan moral, dan perjalanan tokoh yang penuh makna.',
        'Karena judul ingin menegaskan bahwa sebuah film drama selalu menyajikan keindahan sinematografi dan sekaligus menginspirasi.'
      ],
      answer: 2,
      explain: 'Judul “Mengungkap Cerita di Balik Keindahan” sejalan dengan isi: keindahan visual menyimpan konflik batin, pesan moral, dan perjalanan tokoh.',
      tambahan: false
    },
    {
      n: 13, type: 'table', cols: ['Sesuai', 'Tidak Sesuai'],
      stimulus: `<h4>Cahaya di Tengah Puing-Puing</h4>
        <p>Di sebuah kota kecil yang dikelilingi oleh pegunungan hijau, tinggallah seorang anak bernama Maya. Maya adalah gadis yang sangat peduli terhadap lingkungan sekitarnya. Ia selalu terpesona oleh keindahan alam sekitar dan berusaha keras untuk menjaga kebersihan dan keindahan kota tempat tinggalnya.</p>
        <p>Suatu hari, kota mereka dilanda badai besar. Angin kencang dan hujan deras merobohkan pohon-pohon dan merusak banyak bangunan di sekitar. Setelah badai mereda, Maya melihat banyaknya sampah dan puing-puing yang tersebar di mana-mana.</p>
        <p>Tak lama setelah badai, Maya bersama teman-temannya memutuskan untuk melakukan aksi bersih-bersih. Dengan semangat yang tinggi, mereka mengumpulkan sampah-sampah dan merapikan puing-puing yang berserakan.</p>
        <p>Saat mereka membersihkan lingkungan, Maya menyadari betapa pentingnya menjaga alam. Ia mengajak teman-temannya untuk membuat kotak-kotak sampah di berbagai sudut kota, memasang spanduk tentang pentingnya daur ulang.</p>`,
      question: 'Tentukan sesuai atau tidak sesuai terkait peristiwa yang mungkin terjadi dari cerita tersebut!',
      rows: [
        { t: 'Banyak warga yang mengikuti kegiatan peduli lingkungan yang dilakukan Maya dan teman-temannya.', a: 0 },
        { t: 'Maya diusir dari kota tersebut karena membuat repot warga yang masih dilanda kesusahan.', a: 1 },
        { t: 'Maya mendapatkan apresiasi dari warga karena upayanya dalam peduli lingkungan.', a: 0 }
      ],
      explain: 'Maya mengajak warga menjaga lingkungan, sehingga dukungan warga wajar terjadi. Pengusiran bertentangan dengan watak dan isi cerita.',
      tambahan: false
    },
    {
      n: 14, type: 'pg',
      stimulus: `<p>(1) Awan warna-warni adalah fenomena optik atmosfer yang dapat Anda amati warna-warna cerah dan berubah pada awan tertentu. (2) Awan warna warni tak kalah indahnya dengan penampakan pelangi selepas hujan. (3) Namun, berbeda dengan pelangi yang merupakan hasil pembiasan cahaya pada titik-titik air hujan, awan warna-warni terbentuk karena adanya difraksi dan gangguan cahaya ketika melewati partikel kecil air atau kristal es. (4) Fenomena ini terjadi terutama di awan Altocumulus, Cirrocumulus dan Cirrostratus, yang halus dan terdiri dari tetesan air atau kristal es yang sangat kecil. (5) Agar warna-warni dapat terjadi, partikel awan harus memiliki ukuran serupa yang memungkinkan cahaya menyebar secara merata.</p>`,
      question: 'Kalimat yang menyatakan hubungan pertentangan dan penggabungan ditunjukkan nomor ...',
      options: ['1 dan 2', '2 dan 3', '3 dan 4', '4 dan 5'],
      answer: 2,
      explain: 'Kalimat (3) memakai “Namun” sebagai penanda pertentangan, sedangkan kalimat (4) memakai “dan” untuk menggabungkan beberapa unsur.',
      tambahan: false
    },
    {
      n: 15, type: 'pg',
      stimulus: `<p><b>Teks I</b><br>Laki-laki itu berusia setengah baya. Perawakannya tidak terlalu tinggi juga tidak terlalu pendek. Sedang-sedang saja. Kulitnya seperti rata-rata kulit orang Indonesia, sawo matang. Wajahnya biasa, tidak terlalu ganteng, berambut biasa, berbaju dan bercelana biasa, mengenakan sepatu yang juga biasa-biasa saja. Tapi, ada satu yang luar biasa, sinar matanya. Ya, sinar matanya tajam, tapi meneduhkan.</p>
        <p><b>Teks II</b><br>Malam makin larut. Embusan sang bayu terasa dingin menyentuh kulit. Rembulan tampak bersinar lembut dalam dekapan kelam awan malam. Jeritan binatang malam seakan tengah memainkan sonata. Melahirkan irama lembut yang menggelayut hingga melengking nyaring. Namun, malam ini terasa suram. Suram dalam dekapan nada sendu. Segalanya tampak hitam. Sunyi menyelimuti hati. Duka merasuki jiwa.</p>`,
      question: 'Perbedaan pola pengembangan kedua kutipan teks tersebut adalah melalui ...',
      options: [
        'urutan tokoh / urutan waktu',
        'urutan karakter tokoh / urutan peristiwa',
        'pengenalan fisik / pengenalan latar suasana',
        'pengenalan karakter tokoh / pengenalan latar waktu'
      ],
      answer: 2,
      explain: 'Teks I menguraikan ciri fisik tokoh dari atas ke bawah, sedangkan Teks II membangun latar malam yang sunyi dan sendu.',
      tambahan: false
    },
    {
      n: 16, type: 'multi',
      stimulus: `<h4>Sepenggal Senja di Teras Rumah</h4>
        <p>Setiap sore, Pak Wiryo duduk di teras rumahnya yang menghadap sawah. Mata tuanya menatap nanar ke arah mentari yang perlahan tenggelam. Di tangannya, terselip surat dari anaknya yang merantau ke kota. Sudah tiga tahun ia tidak pulang.</p>
        <p>"Bapak sehat, kan? Maaf belum sempat pulang," begitu isi surat yang dibacanya hampir setiap hari. Pak Wiryo hanya tersenyum. Senyum yang sama setiap kali senja datang, senyum yang menahan rindu dan harapan bahwa suatu hari, anaknya akan kembali.</p>
        <p>Suara azan magrib berkumandang. Pak Wiryo bangkit perlahan, melipat surat itu, dan berjalan masuk ke rumah.</p>
        <p>Di langit, warna jingga mulai memudar, tapi dalam hati Pak Wiryo, harapan belum pernah benar-benar padam.</p>`,
      question: 'Pernyataan yang sesuai dengan teks cerpen di atas adalah ...',
      options: [
        'Pak Wiryo duduk di teras rumahnya yang menghadap ke jalan raya.',
        'Anak Pak Wiryo sudah pulang ke rumah setelah tiga tahun merantau.',
        'Pak Wiryo masuk ke rumah setelah matahari terbenam.',
        'Pak Wiryo membaca surat dari anaknya hampir setiap hari.'
      ],
      answer: [2, 3],
      explain: 'Teras menghadap sawah, bukan jalan raya, dan anaknya belum pulang. Pak Wiryo masuk setelah azan magrib dan warna jingga memudar, serta membaca surat itu hampir setiap hari.',
      tambahan: false
    },
    {
      n: 17, type: 'pg',
      stimulus: `<p><b>Teks 1</b><br>Indonesia punya menu ayam goreng yang rasanya sangat lezat. Yaitu, ayam goreng Kalasan. Ayam goreng Kalasan ini rasanya sangat gurih. Ada bumbu kriuk yang selalu setia menemani ayam goreng kampung ini. Salah satu perbedaan yang paling penting ayam goreng Kalasan menggunakan ayam kampung. Ayam Kalasan ini dimasak dengan aneka bumbu khas Indonesia. Pasti lebih sehat karena tanpa penyedap rasa yang berlebihan.</p>
        <p><b>Teks 2</b><br>Rendang adalah masakan tradisional bersantan dengan daging sapi sebagai bahan utamanya. Masakan khas dari Sumatera Barat ini sangat digemari semua kalangan. Tidak saja masyarakat Indonesia bahkan luar negeri pun menggemarinya. Selain daging sapi, rendang juga menggunakan kelapa. Rendang menggunakan bumbu khas Indonesia. Bumbu tersebut yaitu cabai, lengkuas, serai, bawang dan aneka bumbu lain.</p>`,
      question: 'Persamaan ide kedua artikel tersebut adalah ...',
      options: [
        'Masakan Indonesia yang digemari masyarakat luar negeri',
        'Masakan yang tidak menggunakan penyedap rasa',
        'Masakan menggunakan bumbu khas Indonesia',
        'Wisata kuliner'
      ],
      answer: 2,
      explain: 'Kedua teks sama-sama menyebut bahwa masakannya menggunakan bumbu khas Indonesia. Penyedap dan luar negeri hanya disebut pada salah satu teks.',
      tambahan: false
    },
    {
      n: 18, type: 'multi',
      stimulus: '<p>(1) Badan Pertahanan Nasional menyatakan ada 73 hektare lahan terlantar. (2) Lahan jutaan hektare tersebut selayaknya tidak dibiarkan terlantar. (3) Undang-undang agraria menyebutkan semua hak atas tanah mempunyai fungsi sosial. (4) Pemerintah dituntut memiliki kebijakan dan strategi pertanahan nasional, membagi dengan jelas peruntukan lahan pertanian, industri, permukiman, dan hutan. (5) Hal itu akan menjamin kepastian hukum sehingga setiap orang dapat bekerja dan berproduksi dengan tenang.</p>',
      question: 'Kalimat fakta terdapat pada kutipan teks di atas terdapat pada nomor ...',
      options: ['(1)', '(2)', '(3)', '(4)'],
      answer: [0, 2],
      explain: 'Kalimat (1) memuat data yang dapat dicek dan kalimat (3) merujuk isi undang-undang; keduanya fakta. Kalimat (2) dan (4) berisi anjuran atau tuntutan sehingga berupa opini.',
      tambahan: false
    },
    {
      n: 19, type: 'pg',
      stimulus: `<p><b>Proses Pembuatan Kartu Pelajar di Sekolah.</b></p>
        <p>(1) Datanglah ke kantor TU di sekolah Anda!<br>(2) Mintalah blangko untuk kartu pelajar kepada petugas yang berjaga!<br>(3) ....<br>(4) Setelah blangko selesai Anda isi, serahkan kepada petugas yang berjaga!<br>(5) Setelah itu, Anda akan memasuki ruang pengambilan foto!<br>(6) Setelah berfoto, kartu pelajar akan selesai kurang lebih 2 minggu.</p>`,
      question: 'Kalimat yang tepat untuk melengkapi teks tersebut adalah ...',
      options: [
        'Anda boleh memfotokopi blangko yang sudah diisi',
        'Isilah blangko dengan data yang benar dan jujur!',
        'Tempelkan foto di tempat yang telah disediakan.',
        'Pergilah ke kepala sekolah untuk meminta tanda tangan!'
      ],
      answer: 1,
      explain: 'Langkah (4) menyebut blangko yang “selesai Anda isi”, jadi langkah (3) harus berisi perintah mengisi blangko.',
      tambahan: false
    },
    {
      n: 20, type: 'pg',
      stimulus: '<p>Sampah plastik menjadi salah satu penyumbang terbesar pencemaran lingkungan. Banyak hewan laut yang mati akibat menelan plastik yang mengapung di laut. Untuk mengatasi masalah ini, masyarakat diminta mengurangi penggunaan plastik sekali pakai dan beralih ke bahan yang ramah lingkungan.</p>',
      question: 'Bagan yang tepat berdasarkan isi teks di atas adalah ...',
      options: [
        '1. Sampah organik mencemari lingkungan / 2. Hewan laut memakan sampah organik / 3. Gunakan plastik ramah lingkungan',
        '1. Sampah plastik mencemari lingkungan / 2. Hewan laut mati karena plastik / 3. Kurangi penggunaan plastik sekali pakai',
        '1. Limbah rumah tangga meningkat / 2. Sungai tercemar / 3. Pemerintah menutup pabrik',
        '1. Laut tercemar karena limbah / 2. Solusi: buang sampah sembarangan / 3. Hewan laut tumbuh dengan baik'
      ],
      answer: 1,
      explain: 'Bagan harus mengikuti alur teks: penyebab (sampah plastik) → akibat (hewan laut mati) → solusi (kurangi plastik sekali pakai).',
      tambahan: false
    },

    /* ---------- Soal tambahan 21–30 (bergaya TKA) ---------- */
    {
      n: 21, type: 'pg', tambahan: true,
      stimulus: '<p>Program "Gerakan Stop Boros Pangan" yang diluncurkan Dinas Ketahanan Pangan Kota Bandung berhasil menekan jumlah makanan layak konsumsi yang terbuang. Selama enam bulan, 120 hotel dan restoran menyalurkan 8,5 ton makanan berlebih ke 14 panti asuhan. Namun, jangkauan program masih terbatas karena belum tersedia armada berpendingin untuk mengangkut makanan ke daerah pinggiran.</p>',
      question: 'Gagasan utama paragraf tersebut adalah ...',
      options: [
        'Jumlah panti asuhan di Kota Bandung',
        'Upaya menekan makanan terbuang melalui penyaluran makanan berlebih',
        'Harga makanan di hotel dan restoran',
        'Kegagalan program karena tidak ada relawan'
      ],
      answer: 1,
      explain: 'Seluruh kalimat membahas program penyaluran makanan berlebih untuk mengurangi makanan terbuang; kendala armada hanya detail pendukung.'
    },
    {
      n: 22, type: 'table', cols: ['Sesuai', 'Tidak Sesuai'], tambahan: true,
      stimulus: `<p>Literasi digital bukan sekadar kemampuan mengoperasikan gawai. Literasi digital mencakup kecakapan menilai kebenaran informasi, menjaga data pribadi, dan berperilaku santun di ruang maya. Sekolah yang membiasakan siswa memeriksa sumber berita sebelum membagikannya membantu menekan penyebaran hoaks. Pembiasaan itu perlu didukung guru dan orang tua, bukan hanya oleh pelajaran TIK.</p>`,
      question: 'Tentukan kesesuaian pernyataan berikut dengan isi teks!',
      rows: [
        { t: 'Literasi digital hanya berarti mampu mengoperasikan gawai.', a: 1 },
        { t: 'Memeriksa sumber berita sebelum membagikan dapat menekan hoaks.', a: 0 },
        { t: 'Pembiasaan literasi digital cukup dilakukan oleh guru TIK saja.', a: 1 }
      ],
      explain: 'Teks menegaskan literasi digital lebih luas dari kemampuan teknis, dan pembiasaan perlu dukungan guru serta orang tua.'
    },
    {
      n: 23, type: 'multi', tambahan: true,
      stimulus: `<p><b>Cara Menyimpan Dokumen di Awan</b></p>
        <p>(1) Masuk ke akun penyimpanan awan yang kamu miliki.<br>(2) Tekan tombol Unggah, lalu pilih berkas dari perangkat.<br>(3) Tunggu proses unggah selesai sampai muncul tanda centang.<br>(4) Periksa kembali berkas di daftar untuk memastikan nama dan ukurannya benar.</p>`,
      question: 'Pernyataan yang sesuai dengan teks prosedur tersebut adalah ...',
      options: [
        'Berkas boleh dihapus dari perangkat sebelum proses unggah selesai.',
        'Tanda centang menandakan proses unggah telah selesai.',
        'Nama dan ukuran berkas perlu diperiksa setelah diunggah.',
        'Prosedur diawali dengan menekan tombol Unggah.'
      ],
      answer: [1, 2],
      explain: 'Langkah (3) menjelaskan tanda centang, langkah (4) memerintahkan pemeriksaan nama dan ukuran. Prosedur diawali dengan masuk ke akun, bukan menekan Unggah.'
    },
    {
      n: 24, type: 'pg', tambahan: true,
      stimulus: `<p>Pagi menabur embun di daun padi<br>Burung gereja berdecit di atap seng<br>Petani melangkah pelan membawa cangkul<br>Mentari menyibak kabut di ufuk timur</p>`,
      question: 'Citraan yang dominan pada puisi tersebut adalah ...',
      options: ['auditori', 'visual', 'taktil', 'olfaktori'],
      answer: 1,
      explain: 'Larik-lariknya membangun gambaran yang dapat dilihat: embun, atap seng, petani, mentari, dan kabut.'
    },
    {
      n: 25, type: 'pg', tambahan: true,
      question: 'Kalimat yang paling efektif adalah ...',
      options: [
        'Para siswa-siswa mengikuti upacara dengan khidmat.',
        'Para siswa mengikuti upacara dengan khidmat.',
        'Siswa semuanya pada mengikuti upacara dengan khidmat.',
        'Upacara diikuti oleh para siswa-siswa dengan sangat khidmat sekali.'
      ],
      answer: 1,
      explain: '“Para” sudah bermakna jamak sehingga tidak perlu “siswa-siswa”, dan pilihan kedua tidak memuat kata mubazir.'
    },
    {
      n: 26, type: 'table', cols: ['Benar', 'Salah'], tambahan: true,
      stimulus: '<p>Menurut saya, jam belajar di sekolah sebaiknya dimulai pukul 08.00. Data Dinas Pendidikan menunjukkan 62 persen siswa berangkat sebelum pukul 06.00. Sayangnya, kebijakan itu belum diterapkan di kota ini.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut!',
      rows: [
        { t: 'Kalimat "Data Dinas Pendidikan menunjukkan 62 persen siswa berangkat sebelum pukul 06.00" berupa fakta.', a: 0 },
        { t: 'Kalimat "Menurut saya, jam belajar sebaiknya dimulai pukul 08.00" berupa fakta.', a: 1 },
        { t: 'Kata "sebaiknya" menandai kalimat opini.', a: 0 }
      ],
      explain: 'Kalimat berdata dapat diverifikasi (fakta). Kalimat yang memuat “menurut saya” dan “sebaiknya” adalah pendapat (opini).'
    },
    {
      n: 27, type: 'multi', tambahan: true,
      stimulus: '<p>Pertunjukan tari "Angin di Ladang" memikat penonton lewat koreografi yang lincah dan tata cahaya yang hangat. Sayangnya, durasi bagian pembuka terasa terlalu panjang sehingga beberapa penonton tampak gelisah. Musik pengiring yang dimainkan langsung menambah kekuatan suasana.</p>',
      question: 'Kelebihan pertunjukan tersebut menurut teks adalah ...',
      options: [
        'Koreografi yang lincah',
        'Durasi pembuka yang panjang',
        'Tata cahaya yang hangat',
        'Musik pengiring yang dimainkan langsung'
      ],
      answer: [0, 2, 3],
      explain: 'Tiga hal itu disebut sebagai kekuatan. Durasi pembuka yang panjang justru dikritik karena membuat penonton gelisah.'
    },
    {
      n: 28, type: 'pg', tambahan: true,
      question: 'Kata baku terdapat pada pilihan ...',
      options: ['analisa', 'praktik', 'ijin', 'merubah'],
      answer: 1,
      explain: 'Bentuk baku adalah “praktik”; “analisis”, “izin”, dan “mengubah” adalah bentuk baku untuk kata lainnya.'
    },
    {
      n: 29, type: 'pg', tambahan: true,
      stimulus: '<p>Kebiasaan membaca nyaring bersama anak setiap malam terbukti memperkaya kosakata. Anak yang rutin mendengarkan cerita lebih percaya diri ketika bercerita ulang. Orang tua tidak perlu waktu lama; lima belas menit setiap malam sudah cukup.</p>',
      question: 'Simpulan paragraf tersebut adalah ...',
      options: [
        'Membaca nyaring setiap malam bermanfaat bagi kosakata dan kepercayaan diri anak.',
        'Anak yang sering bercerita tidak perlu membaca.',
        'Orang tua harus menyediakan satu jam setiap malam.',
        'Kosakata anak hanya bertambah di sekolah.'
      ],
      answer: 0,
      explain: 'Simpulan menyatukan manfaat kosakata dan kepercayaan diri, sesuai isi paragraf.'
    },
    {
      n: 30, type: 'table', cols: ['Benar', 'Salah'], tambahan: true,
      stimulus: '<p>Sejak pagi Rani menimbang beras di warung ibunya. Angka di timbangan itu selalu ia catat di buku bersampul kain. "Ketelitian kecil hari ini menentukan kepercayaan besok," kata ibunya sambil tersenyum.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan tentang cerpen tersebut!',
      rows: [
        { t: 'Latar tempat cerpen tersebut adalah warung.', a: 0 },
        { t: 'Tokoh Rani digambarkan sebagai anak yang ceroboh.', a: 1 },
        { t: 'Amanat cerpen tersebut adalah ketelitian membangun kepercayaan.', a: 0 }
      ],
      explain: 'Rani mencatat setiap angka dengan teliti di warung; itu kebalikan dari ceroboh, dan amanatnya tersurat pada kalimat ibu.'
    }
  ]
},

/* ================================================================
   NASKAH 2 · PRE-TEST TKA 2026-2027 — LITERASI (Bahasa Indonesia)
   ================================================================ */
{
  id: 'pretest-ind',
  nama: 'Pre-Test TKA 2026/2027 · Literasi',
  subject: 'ind',
  tanggal: 'Selasa, 20 Oktober 2026',
  asal: 'SMP Taruna Bakti Bandung',
  catatan: 'Naskah asli, urutan tidak diacak. Soal 21–30 ditambahkan bergaya TKA untuk melengkapi 30 soal.',
  soal: [
    {
      n: 1, type: 'multi', tambahan: false,
      stimulus: `<p><b>Infografik: Peta Ekonomi Indonesia 2025</b> (isi gambar dituliskan sebagai teks)</p>
        <ul>
          <li>Diagram lingkaran "Kontribusi UMKM dan Koperasi terhadap PDB": UMKM 63%, Koperasi 5%.</li>
          <li>Grafik garis "Progres Digitalisasi Koperasi": naik dari sekitar 30% ke sekitar 60%.</li>
          <li>Grafik batang "5 Provinsi dengan Pertumbuhan Ekonomi Tertinggi": Bali 4,0%, NTB 4,0%, Kaltara 3,7%, Sulsel 3,2%, Jateng 4,0%.</li>
          <li>Label: FINTECH, UMKM, WIRAUSAHA MUDA.</li>
        </ul>
        <p><b>Ekonomi Indonesia Tahun 2025 Diprediksi Tumbuh Stabil, Tapi Siapa Pemain Utamanya?</b><br>Tahun 2025 akan menjadi momentum penting bagi perekonomian Indonesia. Banyak pihak memprediksi bahwa tahun ini menjadi tonggak pemulihan total pascapandemi dan awal penguatan ekonomi berbasis digital dan sektor domestik.</p>`,
      question: 'Berikut ini pernyataan yang sesuai dengan infografik di atas adalah ...',
      options: [
        'Bali, NTT, Kaltara, Sulsel, dan Jateng merupakan lima provinsi dengan pertumbuhan ekonomi tertinggi.',
        'UMKM mempunyai kontribusi yang besar terhadap PDB.',
        'Digitalisasi koperasi meningkat secara stabil selama beberapa tahun terakhir.',
        'Fintech, UMKM, dan wirausaha muda merupakan unsur-unsur penting dalam mengembangkan perekonomian Indonesia.'
      ],
      answer: [1, 2, 3],
      explain: 'Infografik menulis NTB, bukan NTT, sehingga pernyataan pertama tidak sesuai. Kontribusi UMKM 63%, garis digitalisasi naik stabil, dan ketiga label tersebut muncul pada infografik.'
    },
    {
      n: 2, type: 'multi', tambahan: false,
      stimulus: '<p>Perhatikan kembali infografik "Peta Ekonomi Indonesia 2025" pada soal nomor 1.</p>',
      question: 'Kekurangan dari infografik di atas adalah ...',
      options: [
        'Ketidaksesuaian grafik batang sehingga membingungkan pembaca',
        'Alur baca yang membingungkan',
        'Ikon yang tidak menggambarkan isi teks',
        'Banyak logo yang ditulis tanpa konteks yang jelas'
      ],
      answer: [0, 1, 3],
      explain: 'Grafik batang tidak konsisten dengan data (Jateng 4,0% digambar lebih rendah dari Sulsel 3,2%), alur baca tidak jelas, dan beberapa label/logo muncul tanpa keterangan.'
    },
    {
      n: 3, type: 'pg', tambahan: false,
      stimulus: `<p>Berdiri aku di senja senyap<br>Camar melayang menepis buih<br>Merpati putih terbang meniti<br>Menuju dara di balik bukit<br>...<br>Riak rindu mendatangkan rindu<br>Terkenangkan tuan aduhai puteri.</p>`,
      question: 'Berdasarkan puisi di atas, imaji yang dominan adalah ...',
      options: ['visual', 'taktil', 'kinestetik', 'auditori'],
      answer: 0,
      explain: 'Larik-lariknya melukiskan pemandangan yang dapat dilihat: senja, camar, buih, merpati putih, dan bukit.'
    },
    {
      n: 4, type: 'pg', tambahan: false,
      stimulus: '<p>Bacalah kembali puisi pada soal nomor 3.</p>',
      question: 'Larik "Riak rindu mendatangkan rindu" memiliki makna ...',
      options: [
        'Rasa kehilangan yang amat dalam',
        'Ingatan kecil yang memicu rindu',
        'Perasaan rindu yang datang bertubi-tubi',
        'Ingatan masa kecil yang berubah menjadi kenangan'
      ],
      answer: 2,
      explain: 'Kata “riak” menggambarkan gelombang kecil yang terus muncul, sehingga rindu yang datang berulang-ulang.'
    },
    {
      n: 5, type: 'pg', tambahan: false,
      stimulus: '<p>Bacalah kembali puisi pada soal nomor 3.</p>',
      question: 'Dilihat dari jenisnya, puisi tersebut tergolong puisi ...',
      options: ['naratif', 'epik', 'balada', 'lirik'],
      answer: 3,
      explain: 'Puisi tersebut mengungkap perasaan penulis (rindu) secara langsung, ciri puisi lirik.'
    },
    {
      n: 6, type: 'pg', tambahan: false,
      stimulus: `<p>Pak Kades tersenyum, lalu pamit. Asis berdiri di depan pintu, menatap punggung Pak Kades yang tidak berotot itu. Ia teringat bisik-bisiknya salah satu warga di waktu coblosan kemarin. Katanya, Pak Kades yang sekarang ini tidak pernah sekolah. Dan sebelumnya memang sempat terdengar desas-desus bahwa Pak Kades itu sebenarnya tidak lolos administrasi pencalonan. Asis sudah mulai curiga, dan tidak yakin dengan Pak Kades.</p>
        <p>Sebelum hari benar-benar gelap, Asis pergi ke kebun singkongnya yang berjarak dua puluh meter dari rumahnya. Ia berjalan kaki sambil membawa karung, dan pikiran tentang Pak Kades. Di tengah perjalanan, ia sesekali mencium bau asin pekat yang dibawa angin dari pantai. Setelah sampai di kebun, Asis mulai mencabut satu per satu batang singkong, kemudian mengusap tanah liat yang masih menempel. Karena karung bekas beras bulog itu sudah penuh dan cahaya matahari sudah padam, Asis bergegas pulang. Kali ini, ia mengambil lebih banyak daripada biasanya setelah mengetahui Pak Kades ternyata doyan sekali sama keripik singkong buatannya. Ah, tentang keripik singkong.</p>`,
      question: 'Pola pengembangan kutipan cerpen di atas menggunakan cara ...',
      options: ['pemunculan masalah', 'aksi tokoh', 'latar belakang', 'pengenalan tokoh'],
      answer: 1,
      explain: 'Kutipan bergerak melalui tindakan Asis: berdiri di pintu, berjalan ke kebun, mencabut singkong, lalu pulang.'
    },
    {
      n: 7, type: 'multi', tambahan: false,
      stimulus: '<p>Bacalah kembali kutipan cerpen tentang Asis pada soal nomor 6.</p>',
      question: 'Peristiwa berikut yang relevan dengan isi penggalan cerpen di atas adalah ...',
      options: [
        'Asis memanen singkong di kebunnya.',
        'Asis mengetahui Pak Kades sangat suka keripik singkong.',
        'Pak Bajuri mencuri hasil panen tetangga.',
        'Bu Ratna dipilih menjadi kepala desa karena dia punya pengalaman yang mendukung'
      ],
      answer: [0, 1],
      explain: 'Dua peristiwa pertama terdapat dalam kutipan. Nama Pak Bajuri dan Bu Ratna tidak ada dalam teks.'
    },
    {
      n: 8, type: 'pg', tambahan: false,
      stimulus: '<p>Bacalah kembali kutipan cerpen tentang Asis pada soal nomor 6.</p>',
      question: 'Cara pengarang menggambarkan watak Pak Kades adalah ...',
      options: ['tanggapan tokoh lain', 'secara langsung', 'pikiran tokoh', 'tindakan tokoh'],
      answer: 0,
      explain: 'Watak Pak Kades diketahui dari bisik-bisik warga dan kecurigaan Asis, bukan dari penjelasan langsung pengarang.'
    },
    {
      n: 9, type: 'pg', tambahan: false,
      stimulus: `<p>Saat ini, polusi udara menjadi [...] serius yang sedang dihadapi (1)Indonesia. Menurut data dari (2)Kementerian Lingkungan Hidup dan Kehutanan tahun 2023, tercatat (3)Indeks Kualitas Udara di beberapa kota besar mencapai kategori tidak sehat. Polusi udara tersebut didominasi oleh asap kendaraan, industri, dan pembakaran. Banyaknya polusi udara yang belum mampu [...] dengan baik menjadi ancaman kesehatan masyarakat. Menghirup udara kotor sama dengan menghirup racun. Selain itu, polusi udara yang tidak terkendali akan menyebabkan gangguan pernapasan. Gangguan pernapasan dapat menyebabkan penyakit seperti asma dan (4)ISPA yang berbahaya serta berkontribusi pada pemanasan global.</p>`,
      question: 'Kata berimbuhan yang tepat untuk mengisi teks rumpang tersebut adalah ...',
      options: [
        'permasalahan, dikendalikan',
        'menyoalkan, terkelola',
        'dipersoalkan, pengelolaan',
        'mempermasalahkan, mengelola'
      ],
      answer: 0,
      explain: '“Menjadi permasalahan serius” dan “belum mampu dikendalikan dengan baik” sesuai dengan konteks kalimat.'
    },
    {
      n: 10, type: 'pg', tambahan: false,
      stimulus: '<p>Bacalah kembali teks tentang polusi udara pada soal nomor 9.</p>',
      question: 'Penulisan huruf kapital yang salah ditunjukkan dengan nomor ...',
      options: ['(1)', '(2)', '(3)', '(4)'],
      answer: 0,
      explain: 'Kata “Indonesia” pada nomor (1) berada di tengah kalimat setelah kata “dihadapi”, sehingga tidak perlu huruf kapital.',
      tambahan: false
    },
    {
      n: 11, type: 'pg', tambahan: false,
      stimulus: '<p>Banyak faktor yang menyebabkan kesulitan belajar atau kesulitan dalam memahami pelajaran. Salah satunya, minimnya alur belajar yang sistematis dan kurangnya motivasi. Gangguan konsentrasi, kurang tidur, dan lingkungan belajar yang tidak kondusif juga menjadi penyebab kesulitan belajar. Kesulitan belajar dapat didominasi dengan meningkatkan metode belajar dan menjadikan belajar berkelompok sebagai kebiasaan.</p>',
      question: 'Perbaikan kata pada teks tersebut adalah ...',
      options: [
        'Kata alur diganti metode, kata didominasi diganti diantisipasi',
        'Kata alur diganti cara, kata didominasi diganti diklasifikasi',
        'Kata lingkungan diganti suasana, kata motivasi diganti semangat',
        'Kata lingkungan diganti kondisi, kata motivasi diganti keinginan'
      ],
      answer: 0,
      explain: '“Alur belajar” kurang tepat untuk konteks ini sehingga diganti “metode”, dan “didominasi” salah makna sehingga diganti “diantisipasi”.',
      tambahan: false
    },
    {
      n: 12, type: 'pg', tambahan: false,
      stimulus: '<p>Bacalah kembali teks tentang kesulitan belajar pada soal nomor 11.</p>',
      question: 'Ide pokok paragraf tersebut adalah ...',
      options: [
        'Banyak faktor yang menyebabkan kesulitan belajar atau kesulitan memahami pelajaran',
        'Minimnya alur belajar yang sistematis dan kurangnya motivasi merupakan faktor penyebab kesulitan belajar',
        'Kesulitan belajar didominasi dengan meningkatkan metode belajar',
        'Gangguan kosentrasi dan gangguan tidur merupakan faktor penyebab kesulitan belajar.'
      ],
      answer: 0,
      explain: 'Kalimat pertama bersifat umum dan kalimat berikutnya merinci faktor-faktornya, sehingga kalimat pertama adalah ide pokok.',
      tambahan: false
    },
    {
      n: 13, type: 'pg', tambahan: false,
      stimulus: '<p>(1) Lukisan karya Vincent van Gogh menggambarkan potret pemandangan alam yang indah. (2) Lukisannya berbentuk persegi dengan lebar sekitar tiga kaki atau sekitar 0,9 meter. (3) Lukisan itu dikenal dengan nama Starry Night. (4) Lukisan pelukis yang terkenal itu dijual dengan harga tinggi.</p>',
      question: 'Alasan ketidakefektifan kalimat nomor (4) adalah ...',
      options: [
        'penggunaan kata berlebihan',
        'struktur kalimat tidak jelas',
        'imbuhan tidak sejajar',
        'multitafsir (ambigu)'
      ],
      answer: 3,
      explain: 'Frasa “pelukis yang terkenal” dapat berarti lukisannya atau pelukisnya, sehingga kalimat menjadi ambigu.',
      tambahan: false
    },
    {
      n: 14, type: 'table', cols: ['Sesuai', 'Tidak Sesuai'], tambahan: false,
      stimulus: `<p><b>Teks 1</b><br>Mangga adalah buah tropis yang mengandung vitamin, karbohidrat, protein, serat, hingga mineral yang baik untuk kesehatan. Kandungan gizi ini dapat membantu memenuhi kebutuhan gizi harian. Buah ini juga memiliki banyak manfaat untuk kesehatan tubuh seperti menjaga kesehatan pencernaan, meningkatkan imunitas tubuh, menjaga kesehatan mata, dan mencegah penyakit jantung. Di balik khasiatnya, buah mangga yang dikonsumsi secara berlebihan dapat menimbulkan risiko alergi kulit. Risiko ini dapat berupa gatal-gatal, kulit kemerahan, ruam kulit, dan bengkak di area wajah. Jika gejala-gejala tersebut terjadi, coba hindari sejenak mengonsumsi mangga.</p>
        <p><b>Teks 2</b><br>Jahe merah atau dalam bahasa Latin dikenal dengan nama Zingiber officinale var. rubrum merupakan jenis tanaman rimpang yang mudah dikenali dari ukuran rimpangnya yang kecil dan warna merah keunguan. Tidak hanya itu, jahe merah juga mudah tumbuh pada tanah yang gembur. Sejak dahulu, jahe merah sudah digunakan untuk pengobatan tradisional. Faktanya, jahe merah memang banyak mengandung zat yang bermanfaat untuk tubuh. Tak heran BPOM menobatkan jahe merah sebagai herbal unggulan setelah menemukan manfaat penting jahe merah. Selain itu, rimpangnya bermanfaat untuk meningkatkan daya tahan tubuh. Lebih dari 800 studi, artikel, dan laporan telah menjelaskan tentang manfaat jahe merah dalam penyembuhan penyakit.</p>`,
      question: 'Tentukan pernyataan yang sesuai dan tidak sesuai berdasarkan teks di atas!',
      rows: [
        { t: 'Mangga dan jahe merah memiliki banyak manfaat untuk kesehatan tubuh.', a: 0 },
        { t: 'Jahe merah harus ditanam di tanah yang tandus.', a: 1 },
        { t: 'Vitamin, karbohidrat, dan protein terkandung dalam buah mangga.', a: 0 }
      ],
      explain: 'Kedua teks memuji manfaat kesehatannya. Jahe merah tumbuh baik di tanah gembur, bukan tandus.'
    },
    {
      n: 15, type: 'pg', tambahan: false,
      stimulus: '<p>Bacalah kembali Teks 1 tentang mangga pada soal nomor 14.</p>',
      question: 'Simpulan yang paling tepat dari teks 1 adalah ...',
      options: [
        'Buah mangga dapat dikonsumsi oleh siapa saja',
        'Buah mangga sangat baik untuk kesehatan tubuh dan tidak memiliki kekurangan.',
        'Buah mangga mempunyai khasiat yang baik untuk tubuh jika dikonsumsi secukupnya atau tidak berlebihan',
        'Buah mangga memiliki banyak manfaat.'
      ],
      answer: 2,
      explain: 'Teks menyebut manfaat sekaligus risiko bila berlebihan, sehingga simpulan yang tepat adalah manfaat dengan syarat tidak berlebihan.'
    },
    {
      n: 16, type: 'multi', tambahan: false,
      stimulus: `<p><b>Teks 1 — Museum Tsunami Aceh</b><br>Indonesia pernah mengalami sebuah bencana dahsyat berupa gempa tsunami yang mengguncang Aceh pada tanggal 26 Desember 2004. Sebagai bentuk mengenang para korban dari musibah gempa dan tsunami tersebut maka dibuat Museum Tsunami Aceh. Banyak korban jiwa dalam bencana ini, bahkan sampai menyentuh pada angka 170.000 jiwa.</p>
        <p>Museum ini berdiri pada tanggal 23 Februari 2009. Perancang museum ini adalah Ridwan Kamil. Beliau membuat desain yang memenangkan sayembara tingkat internasional pada tahun 2007 dalam rangka memperingati peristiwa tsunami tahun 2004.</p>
        <p>Museum Tsunami ini menyimpan sekitar 6.038 koleksi. Koleksi tersebut dibagi ke dalam beberapa jenis. Pengelola museum merotasi koleksi setiap enam bulan sekali. Dalam satu pameran, terdapat sekitar 1.300 koleksi yang tersebar di tiga titik, yaitu rumah Aceh, pameran temporer, dan ruang pameran tetap. Ketika memasuki ruangan museum, kalian akan melewati sebuah lorong kecil dengan pencahayaan minim. Lorong ini membuat emosi pengunjung campur aduk. Setelah itu ada ruang bernama The Light of God yang terdapat ratusan ribu nama korban dari bencana Tsunami Aceh.</p>
        <p><b>Teks 2 — Museum Sisa Hartaku</b><br>Museum Sisa Hartaku adalah sebuah museum mini yang terletak di Yogyakarta. Nama museum ini berarti "sisa harta saya" yang merujuk pada koleksi pribadi pemilik museum yang terdiri dari barang-barang antik dan benda lainnya. Museum ini merupakan destinasi wisata populer dan sering dikunjungi oleh mereka yang tertarik dengan sejarah dan budaya. Museum ini terkenal dengan koleksi uniknya yang terdiri dari sisa-sisa barang yang sudah rusak akibat erupsi Merapi, termasuk motor tua, rangka hewan, dan foto-foto lama.</p>
        <p>Museum Mini Sisa Hartaku, juga dikenal sebagai The House of Memory, adalah sebuah museum mini yang terletak di Dusun Kepung, Desa Kepuharjo, Cangkringan, Sleman, Yogyakarta. Museum ini didirikan oleh Sriyanto, seorang warga setempat yang selamat dari erupsi gunung Merapi pada tahun 2010. Setelah erupsi, Sriyanto memutuskan untuk mengumpulkan sisa-sisa barang yang selamat dari rumahnya dan memajangnya di museum mini yang ia dirikan. Museum Sisa Hartaku menyimpan sisa-sisa letusan gunung Merapi pada tahun 2010. Selain itu, museum ini juga menampilkan foto dan video tentang erupsi gunung Merapi silam. Letusan Merapi pada tahun 2010 menyebabkan kerugian yang besar, termasuk korban jiwa dan kerusakan properti. Letusan ini mengakibatkan sedikitnya 353 orang tewas.</p>`,
      question: 'Apa saja persamaan informasi yang dimuat dari kedua teks tersebut?',
      options: [
        'Pendeskripsian museum',
        'Pendiri museum',
        'Tata letak dalam museum',
        'Penyebab pendirian museum'
      ],
      answer: [0, 1, 3],
      explain: 'Kedua teks mendeskripsikan museum, menyebut tokoh di balik pendirian/perancangannya, dan alasan pendiriannya (tsunami dan erupsi). Tata letak hanya dirinci pada Teks 1.'
    },
    {
      n: 17, type: 'pg', tambahan: false,
      stimulus: '<p>Bacalah kembali kedua teks museum pada soal nomor 16.</p>',
      question: 'Bagaimanakah ciri khas objek wisata dalam dua teks tersebut?',
      options: [
        'Kemenarikan ilustrasi yang dipakai',
        'Penggunaan fasilitas wisata',
        'Tema museum berupa wisata kelam',
        'Manfaat mengunjungi wisata'
      ],
      answer: 2,
      explain: 'Kedua museum mengangkat peristiwa bencana yang memilukan (tsunami dan erupsi Merapi), sehingga bertema wisata kelam.'
    },
    {
      n: 18, type: 'table', cols: ['Tepat', 'Tidak Tepat'], tambahan: false,
      stimulus: '<p>Perhatikan kata bercetak tebal pada kedua teks museum soal nomor 16: <b>dasyat</b> dan <b>temporer</b> (Teks 1), serta <b>populer</b> dan <b>properti</b> (Teks 2).</p>',
      question: 'Bagaimanakah penulisan kata pada kedua teks tersebut? Tentukan Tepat atau Tidak Tepat untuk setiap pernyataan berikut!',
      rows: [
        { t: 'dasyat', a: 1 },
        { t: 'temporer', a: 0 },
        { t: 'populer', a: 0 },
        { t: 'properti', a: 0 }
      ],
      explain: 'Bentuk baku adalah “dahsyat”, sedangkan “temporer”, “populer”, dan “properti” sudah baku.'
    },
    {
      n: 19, type: 'table', cols: ['Benar', 'Salah'], tambahan: false,
      stimulus: `<p>Setelah membaca kedua teks museum tersebut, Egi dan Fera mengutarakan pendapatnya.</p>
        <p>Egi : Menurutku, teks 1 lebih dapat menggambarkan teks deskripsi dengan baik.<br>Fera : Menurutku, lebih tepat teks 2 daripada teks 1.</p>`,
      question: 'Mengapa pernyataan Egi lebih tepat menggambarkan keunggulan teks deskripsi 1 daripada teks 2? Tentukan Benar atau Salah untuk setiap pernyataan berikut!',
      rows: [
        { t: 'Gaya penyajian teks menggunakan sapaan orang kedua sehingga lebih interaktif.', a: 0 },
        { t: 'Penyajian gambar pada teks terlalu kecil membuat pembaca kurang tertarik membaca.', a: 1 },
        { t: 'Akhir teks dilengkapi kalimat ajakan pada pembaca untuk mengunjungi museum.', a: 1 }
      ],
      explain: 'Teks 1 menyapa pembaca dengan “kalian”. Teks 1 tidak membahas ukuran gambar dan tidak diakhiri kalimat ajakan.'
    },
    {
      n: 20, type: 'table', cols: ['Benar', 'Salah'], tambahan: false,
      stimulus: '<p>Perhatikan kalimat berikut pada Teks 2 paragraf kedua: "Museum Mini Sisa Hartaku, juga dikenal sebagai The House of Memory, adalah sebuah museum mini yang terletak di Dusun Kepung, Desa Kepuharjo, Cangkringan, Sleman, Yogyakarta … menyimpan sisa-sisa letusan gunung Merapi pada tahun 2010."</p>',
      question: 'Bagaimanakah penggunaan huruf kapital pada teks kedua paragraf kedua tersebut? Tentukan Benar atau Salah untuk setiap penggunaan berikut!',
      rows: [
        { t: 'Museum Mini Sisa Hartaku', a: 0 },
        { t: 'sebagai The House of Memory', a: 0 },
        { t: 'di Dusun Kepung', a: 0 },
        { t: 'erupsi gunung Merapi', a: 1 }
      ],
      explain: 'Nama diri dan nama tempat ditulis dengan huruf kapital. Kata “gunung” pada “Gunung Merapi” seharusnya berhuruf kapital karena bagian dari nama geografi.'
    },

    /* ---------- Soal tambahan 21–30 (bergaya TKA) ---------- */
    {
      n: 21, type: 'pg', tambahan: true,
      stimulus: '<p>Batik bukan sekadar kain bermotif. Setiap motif menyimpan pesan tentang alam, kehidupan sosial, dan harapan pembuatnya. Motif parang, misalnya, dahulu hanya boleh dipakai keluarga keraton sebagai lambang kekuasaan. Kini batik dipakai siapa saja, tetapi para perajin tetap menjaga makna di balik setiap goresan canting. Bagi mereka, melestarikan batik berarti merawat cerita, bukan hanya menjual kain.</p>',
      question: 'Ide pokok paragraf tersebut adalah ...',
      options: [
        'Harga kain batik di pasaran',
        'Batik menyimpan makna sehingga pelestariannya berarti merawat cerita',
        'Motif parang paling disukai wisatawan',
        'Keluarga keraton masih memakai batik'
      ],
      answer: 1,
      explain: 'Paragraf menekankan makna motif dan pelestarian sebagai upaya merawat cerita, bukan sekadar menjual kain.'
    },
    {
      n: 22, type: 'table', cols: ['Sesuai', 'Tidak Sesuai'], tambahan: true,
      stimulus: `<p>Gerhana matahari terjadi ketika bulan berada di antara bumi dan matahari sehingga cahaya matahari tertutup. Karena orbit bulan tidak sejajar dengan orbit bumi, gerhana tidak terjadi setiap bulan. Gerhana matahari total hanya dapat disaksikan dari jalur sempit di permukaan bumi. Menatap matahari secara langsung saat gerhana tetap berbahaya karena dapat merusak retina.</p>`,
      question: 'Tentukan kesesuaian pernyataan berikut dengan isi teks!',
      rows: [
        { t: 'Gerhana matahari terjadi karena bumi berada di antara bulan dan matahari.', a: 1 },
        { t: 'Gerhana tidak terjadi setiap bulan karena orbit bulan tidak sejajar dengan orbit bumi.', a: 0 },
        { t: 'Melihat gerhana matahari secara langsung aman bagi mata.', a: 1 }
      ],
      explain: 'Teks menyebut bulan berada di antara bumi dan matahari, serta menegaskan menatap matahari langsung berbahaya bagi retina.'
    },
    {
      n: 23, type: 'multi', tambahan: true,
      stimulus: '<p>Pemerintah Kota Yogyakarta menambah tiga jalur sepeda baru sepanjang 7,4 kilometer pada awal tahun ini. Penambahan itu dilakukan setelah survei menunjukkan kenaikan pesepeda sebesar 42 persen dalam dua tahun. Meski begitu, sebagian pesepeda mengeluhkan jalur yang terputus di persimpangan dan sering dipakai kendaraan bermotor. Dinas Perhubungan berjanji menambah rambu serta mengevaluasi jalur setiap tiga bulan.</p>',
      question: 'Pernyataan yang sesuai dengan teks berita tersebut adalah ...',
      options: [
        'Jalur sepeda baru sepanjang 7,4 kilometer ditambahkan di Yogyakarta.',
        'Jumlah pesepeda turun 42 persen dalam dua tahun.',
        'Sebagian jalur terputus di persimpangan dan dipakai kendaraan bermotor.',
        'Dinas Perhubungan menolak mengevaluasi jalur sepeda.'
      ],
      answer: [0, 2],
      explain: 'Teks menyebut kenaikan 42 persen (bukan penurunan) dan janji evaluasi tiap tiga bulan (bukan penolakan).'
    },
    {
      n: 24, type: 'pg', tambahan: true,
      stimulus: '<p>Hujan mengetuk atap sepanjang malam,<br>menyusun huruf-huruf di jendela.<br>Angin membawa kabar dari ladang<br>yang lama tidak kudatangi.</p>',
      question: 'Majas yang dominan pada kutipan puisi tersebut adalah ...',
      options: ['hiperbola', 'personifikasi', 'metafora', 'litotes'],
      answer: 1,
      explain: 'Hujan “mengetuk” dan “menyusun huruf”, serta angin “membawa kabar” — benda mati diberi sifat manusia.',
      tambahan: true
    },
    {
      n: 25, type: 'pg', tambahan: true,
      question: 'Kalimat yang tidak efektif adalah ...',
      options: [
        'Panitia menyiapkan lima ratus kursi untuk tamu.',
        'Para hadirin sekalian dipersilakan duduk kembali.',
        'Rapat dimulai tepat pukul delapan pagi.',
        'Siswa wajib membawa kartu ujian.'
      ],
      answer: 1,
      explain: '“Para” dan “sekalian” sama-sama bermakna jamak sehingga pemakaiannya berlebihan.',
      tambahan: true
    },
    {
      n: 26, type: 'table', cols: ['Benar', 'Salah'], tambahan: true,
      stimulus: '<p>Kebijakan ganjil-genap diberlakukan untuk menekan kemacetan. Menurut catatan dinas perhubungan, kecepatan rata-rata kendaraan naik 12 persen pada jam sibuk. Namun, kebijakan ini dinilai memberatkan warga yang bekerja di luar jalur ganjil-genap. Sebaiknya pemerintah menyediakan angkutan pengumpan sebelum memperluas kebijakan.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut!',
      rows: [
        { t: 'Kecepatan rata-rata kendaraan naik 12 persen pada jam sibuk.', a: 0 },
        { t: 'Pernyataan "sebaiknya pemerintah menyediakan angkutan pengumpan" berupa fakta.', a: 1 },
        { t: 'Teks tersebut memuat kritik terhadap kebijakan ganjil-genap.', a: 0 }
      ],
      explain: 'Data kecepatan adalah fakta, kalimat “sebaiknya” adalah saran (opini), dan teks memuat kritik warga.'
    },
    {
      n: 27, type: 'multi', tambahan: true,
      stimulus: '<p><b>Cara Menanam Cabai di Pot</b><br>(1) Siapkan pot berdiameter minimal 30 cm dan lubang drainase. (2) Isi pot dengan campuran tanah, kompos, dan sekam dengan perbandingan 1:1:1. (3) Tanam bibit cabai sedalam 5 cm, lalu padatkan tanah di sekelilingnya. (4) Siram secukupnya pada pagi atau sore hari. (5) Letakkan pot di tempat yang mendapat sinar matahari minimal enam jam sehari.</p>',
      question: 'Pernyataan yang sesuai dengan teks prosedur tersebut adalah ...',
      options: [
        'Pot harus memiliki lubang drainase.',
        'Bibit ditanam sedalam 5 cm.',
        'Penyiraman dilakukan pada tengah hari saat matahari terik.',
        'Pot diletakkan di tempat tanpa sinar matahari.'
      ],
      answer: [0, 1],
      explain: 'Langkah (1) dan (3) menyebut drainase dan kedalaman 5 cm. Penyiraman pagi/sore dan kebutuhan sinar matahari bertentangan dengan langkah (4) dan (5).'
    },
    {
      n: 28, type: 'pg', tambahan: true,
      question: 'Kata yang penulisannya sesuai dengan kaidah bahasa Indonesia adalah ...',
      options: ['kongkret', 'aktivitas', 'propinsi', 'tehnik'],
      answer: 1,
      explain: 'Bentuk baku adalah “konkret”, “provinsi”, dan “teknik”; “aktivitas” sudah baku.'
    },
    {
      n: 29, type: 'pg', tambahan: true,
      stimulus: '<p>Koperasi sekolah tidak hanya menjual alat tulis. Sejak tahun lalu, koperasi membuka layanan penitipan bekal dan ruang baca kecil. Layanan itu membantu siswa yang datang terlalu pagi. Penjualan alat tulis tetap berjalan, tetapi suasana koperasi kini lebih ramai karena siswa betah berlama-lama di sana.</p>',
      question: 'Simpulan paragraf tersebut adalah ...',
      options: [
        'Koperasi sekolah menambah layanan sehingga menjadi lebih ramai.',
        'Koperasi sekolah berhenti menjual alat tulis.',
        'Ruang baca membuat siswa malas belajar.',
        'Siswa dilarang membawa bekal dari rumah.'
      ],
      answer: 0,
      explain: 'Paragraf menjelaskan layanan tambahan dan akibatnya: koperasi lebih ramai, sementara penjualan alat tulis tetap berjalan.'
    },
    {
      n: 30, type: 'table', cols: ['Benar', 'Salah'], tambahan: true,
      stimulus: '<p>setiap pagi, Ibu Sari membuka warung sebelum matahari terbit. Ia menyusun dagangan dengan rapi dan mencatat setiap pembelian di buku kecil. "Uang sedikit yang tercatat lebih baik daripada uang banyak yang hilang," katanya kepada anaknya yang membantu di warung.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan tentang cerpen tersebut!',
      rows: [
        { t: 'Latar waktu cerita adalah pagi hari.', a: 0 },
        { t: 'Tokoh Ibu Sari digambarkan sebagai orang yang teliti dalam mencatat.', a: 0 },
        { t: 'Watak Ibu Sari digambarkan melalui tindakan tokoh lain.', a: 1 }
      ],
      explain: 'Cerita berlatar pagi. Ketelitian Ibu Sari tampak dari tindakannya sendiri, bukan dari tindakan tokoh lain.'
    }
  ]
},

/* ================================================================
   NASKAH 3 · PRE-TEST TKA 2026-2027 — NUMERASI (Matematika)
   Catatan: beberapa soal aslinya memakai gambar. Gambar itu
   dituliskan sebagai keterangan teks supaya tetap bisa dikerjakan.
   ================================================================ */
{
  id: 'pretest-mtk',
  nama: 'Pre-Test TKA 2026/2027 · Numerasi',
  subject: 'mtk',
  tanggal: 'Senin, 12 Oktober 2026',
  asal: 'SMP Taruna Bakti Bandung',
  catatan: 'Naskah asli, urutan tidak diacak. Gambar pada naskah dituliskan sebagai keterangan teks. Soal 21–25 ditambahkan bergaya TKA untuk melengkapi 25 soal.',
  soal: [
    {
      n: 1, type: 'pg', tambahan: false,
      stimulus: `<p>Buah merupakan salah satu sumber vitamin C. Buah yang banyak mengandung vitamin C biasanya mempunyai rasa asam, berwarna cerah dan mengandung banyak air. Namun apakah semua itu benar? Apakah semakin besar dan semakin berair buah tersebut banyak mengandung vitamin C? Untuk mengetahui hal tersebut seorang peneliti akan menguji kandungan vitamin C yang dimiliki suatu buah dengan kandungan air dan berat yang beragam.</p>
        <p>Berikut disajikan data dari hasil penelitian yang dilakukan pada 4 buah.</p>
        <table><thead><tr><th>Buah</th><th>Kandungan Air (ml)</th><th>Berat Buah (gr)</th></tr></thead><tbody>
          <tr><td>Buah A</td><td>96,3</td><td>118,4</td></tr>
          <tr><td>Buah B</td><td>150</td><td>130,7</td></tr>
          <tr><td>Buah C</td><td>140</td><td>130,55</td></tr>
          <tr><td>Buah D</td><td>118,15</td><td>96,255</td></tr>
        </tbody></table>
        <p>Karena keterbatasan waktu penelitian, pada hari pertama hanya satu buah yang diteliti yaitu buah dengan kandungan air terbesar dan buah yang terberat.</p>`,
      question: 'Buah yang diteliti adalah ...',
      options: ['Buah A', 'Buah B', 'Buah C', 'Buah D'],
      answer: 1,
      explain: 'Kandungan air terbesar 150 ml pada Buah B, dan berat terbesar 130,7 gr juga pada Buah B.',
      tambahan: false
    },
    {
      n: 2, type: 'table', cols: ['Fungsi', 'Bukan Fungsi'], tambahan: false,
      stimulus: `<p>Perhatikan tiga diagram panah dari himpunan A = {5, 9, 13, 17} ke himpunan B = {p, q, r, s}. Karena gambar tidak terbaca, isi panahnya dituliskan sebagai berikut.</p>
        <ul>
          <li>Diagram 1: 5 → p, 9 → q, 13 → r, 17 → s.</li>
          <li>Diagram 2: 5 → p, 5 → q, 9 → q, 13 → r, 17 → s.</li>
          <li>Diagram 3: 5 → p, 9 → q, 13 → r, sedangkan 17 tidak memiliki pasangan.</li>
        </ul>`,
      question: 'Berdasarkan diagram tersebut, isilah tabel berikut!',
      rows: [
        { t: 'Diagram 1', a: 0 },
        { t: 'Diagram 2', a: 1 },
        { t: 'Diagram 3', a: 1 }
      ],
      explain: 'Diagram 1 memasangkan setiap anggota A tepat satu kali. Diagram 2 bukan fungsi karena 5 punya dua pasangan. Diagram 3 bukan fungsi karena 17 tidak punya pasangan.',
      tambahan: false
    },
    {
      n: 3, type: 'pg', tambahan: false,
      stimulus: `<p><b>Jajanan Tradisional</b><br>Jajanan tradisional merupakan jajanan khas dari nenek moyang dan biasanya dipakai untuk acara atau tradisi. Seiring berjalannya waktu, jajanan tradisional bisa ditemukan setiap waktu tidak hanya pada acara tertentu saja. Berikut merupakan harga jajanan tradisional kue putu mayang dan kue pancong pada suatu bazar makanan.</p>
        <p>Keterangan gambar: tumpukan pertama berisi 3 kotak kue putu mayang dan 2 kotak kue pancong dengan harga Rp58.000,00. Tumpukan kedua berisi 2 kotak kue putu mayang dan 3 kotak kue pancong dengan harga Rp62.000,00.</p>`,
      question: 'Harga 3 kotak Kue Putu Mayang dan 1 kotak Kue Pancong adalah ...',
      options: ['Rp10.000', 'Rp14.000', 'Rp44.000', 'Rp52.000'],
      answer: 2,
      explain: '3p + 2k = 58.000 dan 2p + 3k = 62.000. Kalikan pertama dengan 3 dan kedua dengan 2: 9p + 6k = 174.000 dan 4p + 6k = 124.000, sehingga 5p = 50.000 dan p = 10.000. Lalu 3(10.000) + 2k = 58.000, jadi k = 14.000. Maka 3p + k = 30.000 + 14.000 = 44.000.',
      tambahan: false
    },
    {
      n: 4, type: 'pg', tambahan: false,
      stimulus: `<p>Rino, Tiko dan Bayu pergi ke toko alat tulis membeli buku dan pulpen untuk keperluan sekolah. Rino membeli 4 buku tulis dan 3 pulpen. Tiko membeli dua kali lipat dari masing-masing jumlah buku dan pulpen yang dibeli Rino. Bayu membeli tiga kali lipat dari masing-masing jumlah buku dan pulpen yang dibeli Rino.</p>`,
      question: 'Jika harga buku disimbolkan oleh "x" dan harga pulpen disimbolkan oleh "y", maka kalimat matematika yang menyatakan total harga yang harus dibayarkan oleh ketiga anak tersebut adalah ...',
      options: ['24x + 18y', '20x + 15y', '12x + 9y', '4x + 3y'],
      answer: 0,
      explain: 'Buku: 4 + 8 + 12 = 24. Pulpen: 3 + 6 + 9 = 18. Jadi totalnya 24x + 18y.',
      tambahan: false
    },
    {
      n: 5, type: 'pg', tambahan: false,
      stimulus: `<p>Suatu kompleks X memiliki kebiasaan yang unik yaitu membuat pagar rumah dengan desain yang unik dan sama. Pagar disusun dengan 2 bentuk batu bata yaitu segitiga dan persegi panjang. Susunannya: tingkat 1 = 1 segitiga di atas 2 persegi panjang; tingkat 2 = 2 segitiga di atas 3 persegi panjang; tingkat 3 = 3 segitiga di atas 4 persegi panjang; dan seterusnya.</p>`,
      question: 'Jika seorang warga akan membuat sampai 10 tingkat, banyaknya batu bata (segitiga maupun persegi panjang) yang dibutuhkan pada tingkat ke-10 adalah ... batu bata',
      options: ['10', '11', '20', '21'],
      answer: 3,
      explain: 'Tingkat ke-n memakai n segitiga dan n + 1 persegi panjang. Tingkat 10 membutuhkan 10 + 11 = 21 batu bata.',
      tambahan: false
    },
    {
      n: 6, type: 'table', cols: ['Benar', 'Salah'], tambahan: false,
      stimulus: '<p>Dua pagar akan dibuat sama persis dengan masing-masing 9 tingkat. Setiap tingkat ke-n tersusun dari n batu bata segitiga dan n + 1 batu bata persegi panjang. Persediaan yang ada sebanyak 60 batu bata segitiga dan 80 batu bata persegi panjang.</p>',
      question: 'Isilah tabel berikut sesuai dengan pernyataan di atas!',
      rows: [
        { t: 'Diperlukan tambahan 15 batu bata segitiga', a: 1 },
        { t: 'Diperlukan tambahan 28 batu bata persegi panjang', a: 0 },
        { t: 'Diperlukan tambahan total 43 batu bata segitiga maupun persegi panjang', a: 1 }
      ],
      explain: 'Satu pagar 9 tingkat memerlukan 45 segitiga dan 54 persegi panjang. Dua pagar: 90 segitiga dan 108 persegi panjang. Tambahan yang perlu: 30 segitiga dan 28 persegi panjang, totalnya 58.',
      tambahan: false
    },
    {
      n: 7, type: 'pg', tambahan: false,
      stimulus: '<p>Perhatikan jaring-jaring prisma segitiga berikut. Keterangan gambar: terdapat empat bagian bernomor 1 (persegi panjang), 2 (segitiga), 3 (persegi panjang), dan 4 (persegi). Sisi tutup prisma adalah sisi ABC, dengan titik A berada pada tepi sisi nomor 1.</p>',
      question: 'Rusuk AC pada sisi tutup akan berhimpit dengan rusuk pada sisi tegak prisma nomor ...',
      options: ['1', '2', '3', '4'],
      answer: 2,
      explain: 'Pada jaring-jaring prisma segitiga, rusuk AC berhimpit dengan rusuk sisi tegak yang terletak di antara sisi AB dan BC, yaitu sisi tegak nomor 3.',
      tambahan: false
    },
    {
      n: 8, type: 'pg', tambahan: false,
      stimulus: '<p>Perhatikan gambar berikut. Keterangan: sebuah segitiga memiliki sudut 68° pada sudut kiri atas dan 46° pada sudut kanan. Dua garis sejajar p dan q memotong segitiga tersebut, dan sudut b° berada pada perpotongan garis p dengan sisi atas segitiga.</p>',
      question: 'Nilai b adalah ...',
      options: ['46', '68', '112', '134'],
      answer: 2,
      explain: 'Sudut segitiga yang lain = 180° − 68° − 46° = 66°. Karena garis p sejajar q, sudut b berpelurus dengan sudut 68° pada posisi dalam berseberangan, sehingga b = 180° − 68° = 112°.',
      tambahan: false
    },
    {
      n: 9, type: 'pg', tambahan: false,
      stimulus: `<p><b>Pagar Tangga</b><br>Pak Anton baru saja membangun rumah. Salah satu bagian yang belum terpasang adalah pagar tangga. Gambar garis putus-putus merupakan rancangan untuk pagar tangga. Setiap anak tangga memiliki tinggi yang sama yaitu 25 cm, sedangkan panjang dasar tangga 150 cm dengan 8 anak tangga.</p>
        <p>Tersedia 4 jenis bahan pagar tangga: kayu jati 6 meter, meranti 4 meter, besi 5,5 meter, dan aluminium 4,5 meter.</p>`,
      question: 'Bahan pagar apa yang harus diambil Pak Anton supaya cukup dan mempunyai sisa paling sedikit?',
      options: ['Kayu Jati', 'Meranti', 'Besi', 'Alumunium'],
      answer: 3,
      explain: 'Tinggi total tangga = 8 × 25 cm = 200 cm. Panjang pagar = √(150² + 200²) = √62.500 = 250 cm = 2,5 m. Bahan terpendek yang masih cukup adalah aluminium 4,5 m, sehingga sisanya paling sedikit.',
      tambahan: false
    },
    {
      n: 10, type: 'pg', tambahan: false,
      stimulus: '<p>Naura menggunakan operator seluler "Nusantara Mobile". Naura menuliskan pilihan paket kuota dan harganya dalam bentuk pasangan berurutan: {(5, 14.000), (10, 23.000), (20, 41.000), (25, 50.000)}. Pasangan (x, harga) berarti paket x GB dikenakan harga sebesar harga tersebut.</p>',
      question: 'Jika x adalah paket kuota dalam GB, rumus fungsi f(x) yang menyatakan harga kuota internet adalah ...',
      options: ['f(x) = 2.000x + 4.000', 'f(x) = 2.000x + 1.000', 'f(x) = 1.800x + 9.000', 'f(x) = 1.800x + 5.000'],
      answer: 3,
      explain: 'Selisih harga tiap kenaikan 5 GB adalah 9.000, sehingga gradiennya 1.800. Dengan (5, 14.000): 14.000 = 1.800(5) + c, maka c = 5.000. Jadi f(x) = 1.800x + 5.000.',
      tambahan: false
    },
    {
      n: 11, type: 'pg', tambahan: false,
      stimulus: '<p>Perhatikan gambar berikut. Keterangan: pada bidang koordinat terdapat segitiga PQR di kiri sumbu-y dan segitiga KLM di kanan sumbu-y. Titik Q berimpit dengan titik K. Segitiga PQR ditranslasi oleh T(−4, −2).</p>',
      question: 'Bayangan segitiga PQR dan segitiga KLM akan saling ...',
      options: ['Tegak lurus', 'Berpotongan', 'Sejajar', 'Berhimpit'],
      answer: 2,
      explain: 'Translasi tidak mengubah bentuk dan ukuran, hanya memindahkan. Sisi-sisi bayangan tetap sejajar dengan sisi segitiga asal dan segitiga KLM yang kongruen.',
      tambahan: false
    },
    {
      n: 12, type: 'pg', tambahan: false,
      stimulus: '<p>Perhatikan gambar juring pada lingkaran berikut. Keterangan: lingkaran berjari-jari 14 cm. Juring B bersudut 90° (seperempat lingkaran), juring A bersudut 70°, dan juring C bersudut 35°.</p>',
      question: 'Pernyataan berikut yang benar terkait luas juring A, B dan C adalah ...',
      options: [
        'Luas juring B dua kali dari luas juring C',
        'Luas juring C setengah dari luas juring A',
        'Luas juring A tiga kali dari luas juring B',
        'Luas juring B dua kali dari luas juring A'
      ],
      answer: 1,
      explain: 'Luas juring sebanding dengan sudutnya. Sudut C 35° tepat setengah dari sudut A 70°, jadi luas juring C setengah luas juring A.',
      tambahan: false
    },
    {
      n: 13, type: 'pg', tambahan: false,
      stimulus: '<p>Perhatikan dua persegi panjang yang sebangun. Persegi panjang besar memiliki sisi tegak 20 cm dan luas 320 cm², sedangkan persegi panjang kecil memiliki sisi tegak 5 cm.</p>',
      question: 'Keliling persegi panjang yang kecil adalah ... cm',
      options: ['9', '18', '20', '72'],
      answer: 1,
      explain: 'Lebar persegi panjang besar = 320 ÷ 20 = 16 cm. Faktor skala 5/20 = 1/4, sehingga lebar kecil 4 cm. Kelilingnya 2(5 + 4) = 18 cm.',
      tambahan: false
    },
    {
      n: 14, type: 'multi', tambahan: false,
      stimulus: '<p>Pak Dodi adalah pemasok minyak goreng curah. Minyak jenis B ditampung pada tangki berukuran 8 dm × 2,2 m × 1 m. Tangki berisi penuh, lalu sebagian dikemas ke 300 botol berukuran 2 liter. Sisa minyak dikemas ke jeriken berukuran 5 liter.</p>',
      question: 'Jawaban yang benar sesuai informasi di atas adalah ...',
      options: [
        'Jumlah kemasan botol lebih banyak daripada jeriken',
        'Total kemasan botol dan jeriken adalah 532',
        'Sisa minyak di tangki cukup untuk mengisi 1 kemasan botol',
        'Banyak kemasan jeriken yang terisi minyak adalah 332'
      ],
      answer: [0, 1],
      explain: 'Volume tangki = 0,8 × 2,2 × 1 = 1,76 m³ = 1.760 liter. Botol mengisi 600 liter, sisa 1.160 liter = 232 jeriken. Jadi botol (300) lebih banyak dari jeriken (232), dan totalnya 532.',
      tambahan: false
    },
    {
      n: 15, type: 'table', cols: ['Mungkin', 'Tidak Mungkin'], tambahan: false,
      stimulus: '<p>Tangki minyak jenis A berisi 960 liter dan tangki jenis B berisi 1.760 liter. Semua minyak terjual kepada Pak Angga dan Bu Susi tanpa sisa. Jeriken Pak Angga berukuran 25 liter, jeriken Bu Susi berukuran 30 liter.</p>',
      question: 'Tentukan mungkin atau tidak mungkin pada pernyataan berikut!',
      rows: [
        { t: 'Bu Susi membawa pulang sebanyak 32 jeriken minyak jenis A dan 22 jeriken minyak jenis B', a: 0 },
        { t: 'Pak Angga membawa pulang sebanyak 24 jeriken minyak jenis A dan 44 jeriken minyak jenis B', a: 0 },
        { t: 'Bu Susi membawa 21 jeriken minyak jenis A dan Pak Angga membawa 40 jeriken minyak jenis B', a: 1 }
      ],
      explain: 'Total minyak 2.720 liter. Pernyataan 1 memakai 1.460 liter, sisa 1.260 liter = 42 jeriken 30 liter (mungkin). Pernyataan 2 memakai 1.920 liter, sisa 800 liter = 32 jeriken 25 liter (mungkin). Pernyataan 3 memakai 1.725 liter, sisa 995 liter yang tidak habis dibagi 25 atau 30 liter (tidak mungkin).',
      tambahan: false
    },
    {
      n: 16, type: 'pg', tambahan: false,
      stimulus: '<p>Suatu paket terdiri dari 20 kotak misteri berisi patung figur Saka dan Kirana. Dalam satu paket terdapat 8 figur Saka dan 12 figur Kirana. Riana mengambil 3 kotak misteri secara acak dan terambil 1 Saka dan 2 Kirana. Kemudian, Santi mengambil 1 kotak misteri dari sisa paket.</p>',
      question: 'Peluang terambilnya Saka oleh Santi adalah ...',
      options: ['7/20', '8/20', '8/17', '7/17'],
      answer: 3,
      explain: 'Setelah 3 kotak diambil (1 Saka, 2 Kirana), sisa 17 kotak berisi 7 Saka dan 10 Kirana. Peluang Saka = 7/17.',
      tambahan: false
    },
    {
      n: 17, type: 'pg', tambahan: false,
      stimulus: '<p>Perhatikan operasi bilangan berpangkat berikut: (7³ × 7⁻⁴) ÷ 7²</p>',
      question: 'Hasil dari operasi bilangan berpangkat tersebut adalah ...',
      options: ['7⁻⁹', '7⁻⁶', '7⁻³', '7'],
      answer: 2,
      explain: '7³ × 7⁻⁴ = 7⁻¹. Lalu 7⁻¹ ÷ 7² = 7⁻¹⁻² = 7⁻³.',
      tambahan: false
    },
    {
      n: 18, type: 'pg', tambahan: false,
      stimulus: '<p>Perhatikan gambar berikut. Keterangan: garis lurus AB dengan titik Q di tengahnya, ditarik sinar QP sehingga ∠PQA = 72° dan ∠PQB = (4x + 12)°.</p>',
      question: 'Besar sudut PQB adalah ... derajat',
      options: ['24', '108', '96', '86'],
      answer: 1,
      explain: '∠PQA dan ∠PQB berpelurus: 72 + (4x + 12) = 180, sehingga 4x = 96 dan x = 24. Maka ∠PQB = 4(24) + 12 = 108°.',
      tambahan: false
    },
    {
      n: 19, type: 'table', cols: ['Benar', 'Salah'], tambahan: false,
      stimulus: '<p>Diketahui bentuk aljabar: 2ab − b² + 3a²b + ab² − 5</p>',
      question: 'Berdasarkan informasi tersebut, manakah pernyataan berikut yang benar?',
      rows: [
        { t: 'Terdapat dua variabel yaitu a dan b', a: 0 },
        { t: 'Konstanta pada bentuk aljabar itu adalah 5', a: 1 },
        { t: 'Bilangan 2, −1, 3, dan 1 merupakan koefisien', a: 0 }
      ],
      explain: 'Variabelnya a dan b. Konstantanya −5, bukan 5. Angka 2, −1, 3, dan 1 adalah koefisien dari masing-masing suku.',
      tambahan: false
    },
    {
      n: 20, type: 'pg', tambahan: false,
      stimulus: `<p>Karet dan kelapa sangat penting bagi banyak industri di dunia, mulai dari ban hingga makanan. Berikut data produksi karet dan kelapa di Indonesia (dalam juta ton).</p>
        <table><thead><tr><th>Tahun</th><th>Karet</th><th>Kelapa</th></tr></thead><tbody>
          <tr><td>2018</td><td>3,68</td><td>2,83</td></tr>
          <tr><td>2019</td><td>3,50</td><td>2,83</td></tr>
          <tr><td>2020</td><td>3,30</td><td>2,81</td></tr>
          <tr><td>2021</td><td>3,12</td><td>2,85</td></tr>
          <tr><td>2022</td><td>2,95</td><td>2,86</td></tr>
          <tr><td>2023</td><td>2,75</td><td>2,90</td></tr>
          <tr><td>2024</td><td>2,60</td><td>2,89</td></tr>
        </tbody></table>
        <p>Semua pilihan jawaban berupa diagram garis berjudul "Data Produksi Karet dan Kelapa Tahun 2018-2024".</p>`,
      question: 'Berdasarkan data di atas, diagram garis manakah yang menunjukkan penyajian data dari salah satu hasil produksi karet atau kelapa di Indonesia?',
      options: [
        'Garis turun terus dari sekitar 6,5 (2018) ke sekitar 5,5 (2024) dengan sumbu y 5,4–6,6.',
        'Mulai sekitar 6,5 (2018), turun tajam ke sekitar 5,5 (2019), lalu naik bertahap ke sekitar 6,3 (2024).',
        'Bentuk sama seperti pilihan B, hanya gambarnya lebih buram.',
        'Garis turun bertahap dari sekitar 3,7 (2018) ke sekitar 2,6 (2024) dengan sumbu y 0–4.'
      ],
      answer: 3,
      explain: 'Produksi karet turun bertahap dari 3,68 menjadi 2,60 juta ton, sesuai pilihan D. Pilihan lain memakai angka yang tidak ada pada tabel.',
      tambahan: false
    },

    /* ---------- Soal tambahan 21–25 (bergaya TKA) ---------- */
    {
      n: 21, type: 'pg', tambahan: true,
      question: 'Hasil dari (2⁵ × 2⁻³) ÷ 2⁴ adalah ...',
      options: ['1/4', '1/2', '2', '4'],
      answer: 0,
      explain: '2⁵ × 2⁻³ = 2². Lalu 2² ÷ 2⁴ = 2⁻² = 1/4.'
    },
    {
      n: 22, type: 'pg', tambahan: true,
      stimulus: '<p>Di koperasi sekolah, 2 buku dan 3 pensil dijual seharga Rp26.000, sedangkan 3 buku dan 2 pensil seharga Rp34.000.</p>',
      question: 'Harga satu buku adalah ...',
      options: ['Rp8.000', 'Rp9.000', 'Rp10.000', 'Rp12.000'],
      answer: 2,
      explain: '2b + 3p = 26.000 dan 3b + 2p = 34.000. Kalikan pertama dengan 3 dan kedua dengan 2: 6b + 9p = 78.000 dan 6b + 4p = 68.000, jadi 5p = 10.000 dan p = 2.000. Maka 2b + 6.000 = 26.000 sehingga b = 10.000.'
    },
    {
      n: 23, type: 'table', cols: ['Benar', 'Salah'], tambahan: true,
      stimulus: '<p>Sebuah segitiga memiliki sudut (2x + 10)°, (3x − 20)°, dan (x + 40)°.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut!',
      rows: [
        { t: 'Nilai x adalah 25.', a: 0 },
        { t: 'Sudut terbesar pada segitiga tersebut adalah 65°.', a: 0 },
        { t: 'Segitiga tersebut merupakan segitiga sama sisi.', a: 1 }
      ],
      explain: 'Jumlah sudut 180°: 6x + 30 = 180, jadi x = 25. Sudutnya 60°, 55°, dan 65°, sehingga bukan segitiga sama sisi.'
    },
    {
      n: 24, type: 'pg', tambahan: true,
      stimulus: '<p>Nilai lima ulangan Rani adalah 7, 8, 6, 9, dan 10.</p>',
      question: 'Rata-rata nilai ulangan Rani adalah ...',
      options: ['7', '8', '8,5', '9'],
      answer: 1,
      explain: 'Jumlah nilai 40 dibagi 5 sama dengan 8.'
    },
    {
      n: 25, type: 'multi', tambahan: true,
      stimulus: '<p>Sebuah dadu bersisi enam dilempar satu kali.</p>',
      question: 'Pernyataan yang benar tentang peluang hasil pelemparan dadu tersebut adalah ...',
      options: [
        'Peluang muncul bilangan prima adalah 1/2.',
        'Peluang muncul angka lebih dari 4 adalah 1/3.',
        'Peluang muncul angka 7 adalah 0.',
        'Peluang muncul bilangan genap adalah 1/3.'
      ],
      answer: [0, 1, 2],
      explain: 'Bilangan prima pada dadu: 2, 3, 5 → 3/6 = 1/2. Lebih dari 4: 5, 6 → 2/6 = 1/3. Angka 7 tidak ada → peluang 0. Bilangan genap ada 3 → peluangnya 1/2, bukan 1/3.'
    }
  ]
},

/* ================================================================
   NASKAH 4 · PERSIAPAN 1 TKA — MATEMATIKA
   Catatan: beberapa angka pada naskah asli tidak terbaca. Bagian
   yang hilang dilengkapi dengan angka yang konsisten dengan pilihan
   jawaban yang tercetak.
   ================================================================ */
{
  id: 'persiapan-mtk',
  nama: 'Persiapan 1 TKA 2026/2027 · Matematika',
  subject: 'mtk',
  tanggal: 'Senin, 26 Oktober 2026',
  asal: 'SMP Taruna Bakti Bandung',
  catatan: 'Naskah asli, urutan tidak diacak. Angka yang tidak terbaca pada naskah dilengkapi agar soal tetap dapat dikerjakan. Soal 21–25 ditambahkan bergaya TKA untuk melengkapi 25 soal.',
  soal: [
    {
      n: 1, type: 'multi', tambahan: false,
      stimulus: '<p>Sebuah resep adonan membutuhkan 1½ cangkir tepung untuk membuat 10 buah donat. Ibu ingin mengubah jumlah donat yang dibuat.</p>',
      question: 'Manakah takaran berikut yang sesuai dengan perbandingan resep asli?',
      options: [
        '3 cangkir tepung terigu untuk membuat 20 donat',
        '3/4 cangkir tepung terigu untuk membuat 5 donat',
        '4 cangkir tepung terigu untuk membuat 30 donat',
        '4½ cangkir tepung terigu untuk membuat 30 donat'
      ],
      answer: [0, 1, 3],
      explain: 'Resep asli 1,5 cangkir untuk 10 donat sama dengan 0,15 cangkir per donat. Pilihan a (3/20), b (0,75/5), dan d (4,5/30) bernilai 0,15. Pilihan c bernilai 0,133.',
      tambahan: false
    },
    {
      n: 2, type: 'pg', tambahan: false,
      stimulus: `<p><b>Program Sembako Murah "Berkah" untuk Masyarakat</b></p>
        <p>Toko "Berkah" mendapat kepercayaan dari pemerintah untuk menyalurkan program sembako murah bagi masyarakat kurang mampu. Toko menyediakan dua jenis paket sembako:</p>
        <ul><li>Paket A: 3 kg beras + 2 kg gula = Rp65.000</li><li>Paket B: 5 kg beras + 4 kg gula = Rp115.000</li></ul>`,
      question: 'Jika harga 1 kg beras = x dan 1 kg gula = y, sistem persamaan linear yang sesuai adalah ...',
      options: [
        '3x + 2y = 65.000 dan 5x + 4y = 115.000',
        '2x + 3y = 65.000 dan 4x + 5y = 115.000',
        '3x + 2y = 115.000 dan 5x + 4y = 65.000',
        '2x + 3y = 115.000 dan 4x + 5y = 65.000'
      ],
      answer: 0,
      explain: 'Paket A berisi 3 kg beras dan 2 kg gula seharga 65.000, paket B berisi 5 kg beras dan 4 kg gula seharga 115.000.',
      tambahan: false
    },
    {
      n: 3, type: 'multi', tambahan: false,
      stimulus: '<p>Diketahui 3x + 2y = 65.000 dan 5x + 4y = 115.000. Harga pasar beras Rp18.000/kg dan gula Rp16.000/kg.</p>',
      question: 'Manakah pernyataan berikut yang BENAR berdasarkan analisis harga di toko "Berkah"?',
      options: [
        'Harga 1 kg beras di toko "Berkah" lebih murah Rp3.000 dari harga pasar.',
        'Harga 1 kg gula di toko "Berkah" lebih murah Rp2.000 dari harga pasar.',
        'Dengan membeli Paket A, masyarakat menghemat Rp7.000 dibanding membeli satuan di pasar.',
        'Dengan membeli Paket B, masyarakat menghemat Rp19.000 dibanding membeli satuan di pasar.',
        'Jika pemerintah ingin memberikan subsidi Rp5.000 per paket A, harga yang dibayar masyarakat menjadi Rp60.000.'
      ],
      answer: [0, 4],
      explain: 'Dari sistem diperoleh x = 15.000 dan y = 10.000. Beras lebih murah 3.000 dari pasar (benar), gula lebih murah 6.000 (bukan 2.000). Paket A di pasar 86.000 sehingga hemat 21.000; Paket B di pasar 154.000 sehingga hemat 39.000. Subsidi 5.000 membuat Paket A menjadi 60.000 (benar).',
      tambahan: false
    },
    {
      n: 4, type: 'table', cols: ['Benar', 'Salah'], tambahan: false,
      stimulus: '<p>Harga beras di toko "Berkah" Rp15.000/kg dan gula Rp10.000/kg, sedangkan harga pasar beras Rp18.000/kg dan gula Rp16.000/kg.</p>',
      question: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
      rows: [
        { t: 'Harga beras di toko "Berkah" lebih murah dari harga pasar.', a: 0 },
        { t: 'Harga gula di toko "Berkah" lebih murah dari harga pasar.', a: 0 },
        { t: 'Program sembako murah ini berhasil menekan harga di bawah harga pasar.', a: 0 }
      ],
      explain: 'Kedua harga di toko lebih rendah daripada harga pasar, sehingga program berhasil menekan harga.',
      tambahan: false
    },
    {
      n: 5, type: 'pg', tambahan: false,
      stimulus: '<p>Pak Andi memiliki lahan jagung berbentuk persegi panjang dengan panjang (x + 2) meter dan lebar (3x² − 2x + 1) meter.</p>',
      question: 'Bentuk aljabar yang menyatakan luas lahan jagung adalah ...',
      options: [
        '3x³ − 2x² + x + 6x² − 4x + 2',
        '3x³ + 6x² − x + 2',
        '3x³ + 4x² − 3x + 2',
        '3x³ − 2x² + 7x − 2'
      ],
      answer: 2,
      explain: 'Luas = (x + 2)(3x² − 2x + 1) = 3x³ − 2x² + x + 6x² − 4x + 2 = 3x³ + 4x² − 3x + 2.',
      tambahan: false
    },
    {
      n: 6, type: 'table', cols: ['Benar', 'Salah'], tambahan: false,
      stimulus: '<p>Luas lahan jagung adalah (x + 2)(3x² − 2x + 1) m² dan luas lahan kedelai adalah (x² + 9x + 2) m². Diketahui x = 5.</p>',
      question: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
      rows: [
        { t: 'Luas lahan jagung adalah 462 m².', a: 0 },
        { t: 'Luas lahan kedelai adalah 72 m².', a: 0 },
        { t: 'Total luas lahan gabungan adalah 520 m².', a: 1 }
      ],
      explain: 'Jagung: (7)(75 − 10 + 1) = 7 × 66 = 462. Kedelai: 25 + 45 + 2 = 72. Totalnya 534 m², bukan 520 m².',
      tambahan: false
    },
    {
      n: 7, type: 'multi', tambahan: false,
      stimulus: '<p>Pak Andi mencatat hasil panen jagung selama 5 tahun berturut-turut: 25 ton, 30 ton, 35 ton, 40 ton, dan 45 ton. Peningkatan hasil panen setiap tahun mengikuti pola yang tetap.</p>',
      question: 'Manakah pernyataan berikut yang BENAR?',
      options: [
        'Hasil panen tahun ke-10 adalah 70 ton.',
        'Hasil panen tahun ke-15 adalah 90 ton.',
        'Pola peningkatan hasil panen setiap tahun membentuk barisan geometri.',
        'Total hasil panen selama 10 tahun adalah 475 ton.'
      ],
      answer: [0, 3],
      explain: 'Barisan aritmetika dengan a = 25 dan b = 5. U₁₀ = 25 + 9(5) = 70 ton. U₁₅ = 25 + 14(5) = 95 ton. Jumlah 10 suku = 10/2 × (25 + 70) = 475 ton.',
      tambahan: false
    },
    {
      n: 8, type: 'pg', tambahan: false,
      stimulus: '<p>Hasil dari operasi bilangan berpangkat berikut adalah ...<br>(7³ × 7⁻⁴) ÷ 7²</p>',
      question: 'Nilai dari operasi tersebut adalah ...',
      options: ['7⁻⁹', '7⁻⁶', '7⁻³', '7'],
      answer: 2,
      explain: '7³ × 7⁻⁴ = 7⁻¹, lalu dibagi 7² menjadi 7⁻³.',
      tambahan: false
    },
    {
      n: 9, type: 'multi', tambahan: false,
      stimulus: '<p>Perusahaan ekspedisi "Lynk Express" mengenakan biaya administrasi awal Rp10.000 dan biaya Rp5.000 per kg. Rumus total biaya = biaya administrasi + (berat × biaya per kg).</p>',
      question: 'Pilih pernyataan yang benar pada setiap pernyataan berikut.',
      options: [
        'Total biaya pengiriman untuk paket 8 kg adalah Rp50.000.',
        'Jika tanpa biaya administrasi, biaya pengiriman untuk 8 kg adalah Rp40.000.',
        'Total biaya pengiriman untuk paket 12 kg adalah Rp70.000.',
        'Total biaya pengiriman untuk paket 12 kg adalah Rp100.000.'
      ],
      answer: [0, 1, 2],
      explain: '8 kg: 10.000 + 40.000 = 50.000. Tanpa administrasi: 40.000. 12 kg: 10.000 + 60.000 = 70.000.',
      tambahan: false
    },
    {
      n: 10, type: 'pg', tambahan: false,
      stimulus: '<p>Pemerintah Desa Maju Jaya merencanakan renovasi gedung serbaguna yang ditargetkan selesai dalam 24 hari dengan melibatkan 20 pekerja. Karena keterbatasan anggaran, kontraktor hanya bisa merekrut 16 pekerja.</p>',
      question: 'Berapa hari keterlambatan yang terjadi akibat berkurangnya jumlah pekerja?',
      options: ['6 hari', '8 hari', '10 hari', '12 hari'],
      answer: 0,
      explain: 'Total pekerjaan = 20 × 24 = 480 hari-pekerja. Dengan 16 pekerja: 480 ÷ 16 = 30 hari. Keterlambatan 30 − 24 = 6 hari.',
      tambahan: false
    },
    {
      n: 11, type: 'pg', tambahan: false,
      stimulus: '<p>Sebuah drone pengiriman dibekali baterai 5.000 mAh. Setiap menit penerbangan, baterai berkurang rata-rata 45 mAh. Drone terbang selama 90 menit.</p>',
      question: 'Estimasi sisa kapasitas baterai yang paling mendekati adalah ...',
      options: ['950 mAh', '1.050 mAh', '1.150 mAh', '1.250 mAh'],
      answer: 0,
      explain: 'Pemakaian = 45 × 90 = 4.050 mAh. Sisa = 5.000 − 4.050 = 950 mAh.',
      tambahan: false
    },
    {
      n: 12, type: 'pg', tambahan: false,
      stimulus: '<p>Ardi dan Ari merencanakan pembangunan jembatan yang dapat diselesaikan oleh 12 pekerja dalam 20 hari. Karena deadline mendesak, kontraktor ingin menyelesaikan proyek dalam 15 hari. Produktivitas semua pekerja dianggap sama.</p>',
      question: 'Berapa tambahan pekerja yang harus direkrut?',
      options: ['4 orang', '6 orang', '8 orang', '16 orang'],
      answer: 0,
      explain: 'Total pekerjaan = 12 × 20 = 240. Untuk 15 hari: 240 ÷ 15 = 16 pekerja. Tambahan = 16 − 12 = 4 orang.',
      tambahan: false
    },
    {
      n: 13, type: 'pg', tambahan: false,
      stimulus: '<p>Sebuah pabrik roti beroperasi 24 jam dengan tiga kelompok pekerja: Shift A bekerja 4 jam lalu istirahat 2 jam, Shift B bekerja 3 jam lalu istirahat 1 jam, dan Shift C bekerja 6 jam lalu istirahat 3 jam. Ketiga shift memulai siklusnya bersamaan pada pukul 08.00.</p>',
      question: 'Pada pukul berapa ketiga shift akan memulai siklus baru secara bersamaan lagi?',
      options: ['Pukul 14.00', 'Pukul 16.00', 'Pukul 20.00', 'Pukul 22.00'],
      answer: 2,
      explain: 'Satu siklus A 6 jam, B 4 jam, dan C 9 jam. KPK dari 6, 4, dan 9 adalah 36 jam. Pukul 08.00 + 36 jam = pukul 20.00 keesokan harinya.',
      tambahan: false
    },
    {
      n: 14, type: 'table', cols: ['Benar', 'Salah'], tambahan: false,
      stimulus: '<p>Jarak Bumi ke Matahari sekitar 150.000.000 km. Cahaya merambat dengan kecepatan 3 × 10⁵ km/detik.</p>',
      question: 'Tentukan kebenaran pernyataan berikut mengenai waktu tempuh cahaya Matahari ke Bumi!',
      rows: [
        { t: 'Waktu tempuh cahaya adalah 500 detik.', a: 0 },
        { t: 'Dalam notasi ilmiah, waktu tempuhnya adalah 5 × 10³ detik.', a: 1 },
        { t: 'Jika kecepatan cahaya menjadi setengahnya, waktu tempuhnya menjadi 1.000 detik.', a: 0 }
      ],
      explain: 't = 150.000.000 ÷ 300.000 = 500 detik = 5 × 10² detik, bukan 5 × 10³. Jika kecepatan menjadi setengah, waktu menjadi dua kali lipat (1.000 detik).',
      tambahan: false
    },
    {
      n: 15, type: 'multi', tambahan: false,
      stimulus: '<p>Sebuah kereta api bergerak dari Stasiun A menuju Stasiun B. Pada peta digital berskala 1:250.000, jarak pada peta 8 cm. Kereta berangkat pukul 06.30 dan tiba pukul 07.06, tetapi berhenti 4 menit karena perbaikan rel.</p>',
      question: 'Manakah pernyataan berikut yang BENAR tentang perjalanan kereta tersebut?',
      options: [
        'Jarak sebenarnya antara Stasiun A dan Stasiun B adalah 20 km.',
        'Total waktu perjalanan kereta adalah 40 menit.',
        'Waktu bergerak kereta (tanpa berhenti) adalah 32 menit.',
        'Kecepatan rata-rata kereta saat bergerak adalah 37,5 km/jam.',
        'Jika tidak berhenti, kereta akan tiba pukul 07.02.'
      ],
      answer: [0, 2, 3, 4],
      explain: 'Jarak = 8 × 250.000 = 2.000.000 cm = 20 km. Total waktu 06.30–07.06 = 36 menit (bukan 40). Waktu bergerak 36 − 4 = 32 menit. Kecepatan = 20 ÷ (32/60) = 37,5 km/jam. Tanpa berhenti tiba 06.30 + 32 menit = 07.02.',
      tambahan: false
    },
    {
      n: 16, type: 'multi', tambahan: false,
      stimulus: '<p>Iklan GadgetZone menawarkan smartphone seharga Rp2.500.000,00 dengan dua promo. Promo A: diskon langsung 15%. Promo B: cashback Rp300.000 yang diberikan setelah pembelian.</p>',
      question: 'Manakah pernyataan berikut yang BENAR mengenai strategi pembelian Rina?',
      options: [
        'Jika memilih Promo A, Rina membayar Rp2.125.000,00.',
        'Jika memilih Promo B, Rina membayar Rp2.200.000,00.',
        'Promo A lebih menguntungkan daripada Promo B sebesar Rp75.000,00.'
      ],
      answer: [0, 1, 2],
      explain: 'Promo A: 85% × 2.500.000 = 2.125.000. Promo B: 2.500.000 − 300.000 = 2.200.000. Selisih keduanya 75.000.',
      tambahan: false
    },
    {
      n: 17, type: 'pg', tambahan: false,
      stimulus: '<p>Seorang petani hidroponik mengamati pertumbuhan tinggi tanaman selada. Minggu ke-1 tinggi 5 cm, dan tumbuh 3 cm setiap minggu berikutnya.</p>',
      question: 'Tinggi tanaman pada minggu ke-6 adalah ...',
      options: ['14 cm', '16 cm', '18 cm', '20 cm'],
      answer: 3,
      explain: 'U₆ = 5 + (6 − 1) × 3 = 5 + 15 = 20 cm.',
      tambahan: false
    },
    {
      n: 18, type: 'pg', tambahan: false,
      stimulus: '<p>Seorang arsitek merancang taman berbentuk persegi panjang dengan panjang (2x + 3) meter dan lebar (x − 1) meter. Keliling taman 34 meter. Setelah selesai, dibuat jalur setapak selebar 1 meter di sekeliling luar taman.</p>',
      question: 'Berapakah luas total taman beserta jalur setapaknya?',
      options: ['70 m²', '80 m²', '90 m²', '100 m²'],
      answer: 2,
      explain: '34 = 2((2x + 3) + (x − 1)) = 6x + 4, sehingga x = 5. Panjang 13 m dan lebar 4 m. Dengan jalur 1 m: 15 m × 6 m = 90 m².',
      tambahan: false
    },
    {
      n: 19, type: 'pg', tambahan: false,
      stimulus: '<p>Seorang pustakawan menata buku dengan pola: rak 1 berisi 1 buku tebal dan 1 buku tipis, rak 2 berisi 2 buku tebal dan 2 buku tipis, rak 3 berisi 3 buku tebal dan 3 buku tipis, dan seterusnya.</p>',
      question: 'Jika pustakawan menata hingga rak ke-10, berapakah jumlah total buku yang ada pada rak ke-10?',
      options: ['10 buku', '11 buku', '20 buku', '21 buku'],
      answer: 2,
      explain: 'Rak ke-10 berisi 10 buku tebal + 10 buku tipis = 20 buku.',
      tambahan: false
    },
    {
      n: 20, type: 'pg', tambahan: false,
      stimulus: `<p><b>Mesin Tetas Telur</b><br>Mesin tetas telur membantu proses penetasan tanpa induk dengan lampu pijar dan motor untuk meratakan pemanasan. Penetasan berlangsung 18 hari sejak telur dimasukkan. Berikut usia telur di mesin saat ini.</p>
        <table><thead><tr><th>Usia Telur</th><th>Banyak Telur</th></tr></thead><tbody>
          <tr><td>2 hari</td><td>20</td></tr>
          <tr><td>4 hari</td><td>35</td></tr>
          <tr><td>6 hari</td><td>30</td></tr>
          <tr><td>8 hari</td><td>15</td></tr>
        </tbody></table>
        <p>Telur diletakkan secara acak di dalam mesin.</p>`,
      question: 'Jika dilakukan pengamatan khusus pada satu telur yang dipilih secara acak, peluang telur tersebut akan menetas dalam 10 hari ke depan adalah ...',
      options: ['3/20', '1/15', '1/5', '3/10'],
      answer: 0,
      explain: 'Total telur 100. Menetas dalam 10 hari berarti usia telur minimal 8 hari, yaitu 15 telur. Peluangnya 15/100 = 3/20.',
      tambahan: false
    },

    /* ---------- Soal tambahan 21–25 (bergaya TKA) ---------- */
    {
      n: 21, type: 'pg', tambahan: true,
      stimulus: '<p>Empat buku tulis dijual seharga Rp48.000,00.</p>',
      question: 'Harga tujuh buku tulis yang sama adalah ...',
      options: ['Rp72.000', 'Rp80.000', 'Rp84.000', 'Rp96.000'],
      answer: 2,
      explain: 'Harga satu buku 48.000 ÷ 4 = 12.000. Tujuh buku = 7 × 12.000 = 84.000.',
      tambahan: true
    },
    {
      n: 22, type: 'pg', tambahan: true,
      stimulus: '<p>Pada sebuah barisan aritmetika, suku ke-3 adalah 11 dan suku ke-7 adalah 23.</p>',
      question: 'Suku ke-10 barisan tersebut adalah ...',
      options: ['29', '32', '35', '38'],
      answer: 1,
      explain: 'Beda = (23 − 11) ÷ (7 − 3) = 3. Suku pertama = 11 − 2(3) = 5. U₁₀ = 5 + 9(3) = 32.',
      tambahan: true
    },
    {
      n: 23, type: 'table', cols: ['Benar', 'Salah'], tambahan: true,
      stimulus: '<p>Sebuah balok berukuran panjang 8 cm, lebar 5 cm, dan tinggi 4 cm.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut!',
      rows: [
        { t: 'Volume balok tersebut adalah 160 cm³.', a: 0 },
        { t: 'Luas permukaan balok tersebut adalah 184 cm².', a: 0 },
        { t: 'Volume balok tersebut adalah 180 cm³.', a: 1 }
      ],
      explain: 'Volume = 8 × 5 × 4 = 160 cm³. Luas permukaan = 2(40 + 32 + 20) = 184 cm².',
      tambahan: true
    },
    {
      n: 24, type: 'multi', tambahan: true,
      stimulus: '<p>Diketahui sistem persamaan x + y = 10 dan x − y = 4.</p>',
      question: 'Pernyataan yang benar tentang penyelesaian sistem tersebut adalah ...',
      options: ['x = 7', 'y = 3', 'x − y = 4', '2x + y = 20'],
      answer: [0, 1, 2],
      explain: 'Dengan eliminasi diperoleh x = 7 dan y = 3. Maka x − y = 4 benar, sedangkan 2x + y = 17, bukan 20.',
      tambahan: true
    },
    {
      n: 25, type: 'pg', tambahan: true,
      stimulus: '<p>Sebuah peta berskala 1:500.000. Jarak dua kota pada peta 6 cm.</p>',
      question: 'Jarak sebenarnya dua kota tersebut adalah ...',
      options: ['3 km', '12 km', '30 km', '300 km'],
      answer: 2,
      explain: 'Jarak sebenarnya = 6 × 500.000 = 3.000.000 cm = 30 km.',
      tambahan: true
    }
  ]
},

/* ================================================================
   NASKAH 5 · TKA HARD — MATEMATIKA (30 soal)
   Dipindai dari buku latihan. Gambar ada di soal/tka-hard/.
   ================================================================ */
{
  id: 'tka-hard-mtk',
  nama: 'TKA Hard · Matematika',
  subject: 'mtk',
  tanggal: 'Latihan',
  asal: 'Buku latihan TKA Matematika SMP/MTs',
  catatan: 'Urutan sesuai naskah. Soal 26: pilihan 4.000 diganti 4.200 karena jawaban yang benar tidak ada di pilihan naskah.',
  soal: [
    { n: 1, type: 'pg', stimulus: '',
      question: 'Jika operasi ⊕ berarti kurangkan bilangan kedua dengan dua kali bilangan pertama, maka hasil dari 9 ⊕ 7 adalah ...',
      options: ['11', '0', '−9', '−11'], answer: 3,
      explain: '9 ⊕ 7 = 7 − 2 × 9 = −11.' },
    { n: 2, type: 'pg',
      stimulus: '<p>Diketahui tiga bilangan memiliki faktorisasi prima sebagai berikut.</p><ul><li>A = 2<sup>4</sup> × 3<sup>2</sup> × 5</li><li>B = 2<sup>3</sup> × 3<sup>3</sup> × 7</li><li>C = 2<sup>5</sup> × 3 × 5</li></ul>',
      question: 'Faktor persekutuan terbesar dari ketiga bilangan di atas adalah ...',
      options: ['120', '72', '48', '24'], answer: 3,
      explain: 'Ambil faktor yang sama dengan pangkat terkecil: 2³ × 3 = 24.' },
    { n: 3, type: 'pg', stimulus: '',
      question: 'Dalam setahun, suatu kabupaten memproduksi 1.427 ton kopi robusta. Tahun selanjutnya, produksi menurun sebesar 15%. Penaksiran banyaknya produksi kopi robusta pada tahun selanjutnya adalah ... ton.',
      options: ['300', '1.200', '1.600', '1.700'], answer: 1,
      explain: '85% × 1.427 = 1.212,95, ditaksir 1.200 ton.' },
    { n: 4, type: 'pg', stimulus: '',
      question: 'Suatu peta memiliki skala 1 : 50.000. Jarak dua kecamatan pada peta tersebut adalah 3,6 cm. Karena terjadi kesalahan pencetakan, panjang pada peta menyusut menjadi 90% dari ukuran seharusnya. Jarak sebenarnya kedua kecamatan tersebut adalah ...',
      options: ['1,62 km', '1,8 km', '2,0 km', '2,25 km'], answer: 2,
      explain: 'Panjang seharusnya 3,6 : 90% = 4 cm. Jarak = 4 × 50.000 cm = 2 km.' },
    { n: 5, type: 'table', cols: ['Benar', 'Salah'],
      stimulus: '<p>Suatu miniatur gedung mempunyai ukuran panjang 20 cm, lebar 15 cm, dan tinggi 48 cm. Panjang gedung sebenarnya adalah 120 m.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
      rows: [ { t: 'Skala miniatur gedung tersebut adalah 1 : 250.', a: 1 }, { t: 'Lebar gedung sebenarnya adalah 90 m.', a: 0 }, { t: 'Tinggi gedung sebenarnya adalah 288 m.', a: 0 } ],
      explain: 'Skala = 20 cm : 12.000 cm = 1 : 600. Lebar = 15 × 600 cm = 90 m, tinggi = 48 × 600 cm = 288 m.' },
    { n: 6, type: 'pg', stimulus: '',
      question: 'Jarak kota A dan kota B pada peta berskala 1 : 1.000.000 adalah 5 cm. Jika seorang pengendara motor menempuh jarak dua kota tersebut dalam waktu 1 jam 15 menit, maka kecepatan rata-ratanya adalah ...',
      options: ['40 km/jam', '60 km/jam', '80 km/jam', '100 km/jam'], answer: 0,
      explain: 'Jarak = 50 km, waktu = 1,25 jam. Kecepatan = 50 : 1,25 = 40 km/jam.' },
    { n: 7, type: 'pg',
      stimulus: '<p>Suatu percetakan mencetak buku. Banyak buku yang dicetak berbanding lurus dengan waktu kerja mesin. Namun, waktu penyelesaian pekerjaan berbanding terbalik dengan banyak mesin yang digunakan.</p>',
      question: 'Pernyataan berikut ini yang benar adalah ...',
      options: ['Hubungan banyak buku dan waktu adalah berbalik nilai.', 'Hubungan waktu dan banyak mesin adalah senilai.', 'Hubungan banyak mesin dan waktu adalah berbalik nilai.', 'Semua hubungan adalah senilai.'], answer: 2,
      explain: 'Makin banyak mesin, makin singkat waktunya: berbalik nilai.' },
    { n: 8, type: 'pg', stimulus: '',
      question: 'Suatu pekerjaan selesai dalam waktu 18 hari oleh sejumlah pekerja. Jika jumlah pekerja ditambah 6 orang, maka pekerjaan akan selesai dalam waktu 12 hari. Banyak pekerja mula-mula adalah ...',
      options: ['6 orang', '9 orang', '12 orang', '18 orang'], answer: 2,
      explain: '18n = 12(n + 6), sehingga 6n = 72 dan n = 12.' },
    { n: 9, type: 'table', cols: ['Setuju', 'Tidak Setuju'],
      stimulus: '<p>Di kota X terdapat dua perusahaan taksi, A dan B, dengan tarif (Rp) sebagai berikut.</p><table><thead><tr><th>Jarak (km)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>…</th><th>15</th></tr></thead><tbody><tr><td>A</td><td>7.000</td><td>9.500</td><td>12.000</td><td>14.500</td><td>…</td><td>…</td></tr><tr><td>B</td><td>10.000</td><td>12.000</td><td>14.000</td><td>16.000</td><td>…</td><td>…</td></tr></tbody></table><p>Yuni ingin pergi ke kantor yang berjarak 15 km dari rumahnya.</p>',
      question: 'Tentukan Setuju atau Tidak Setuju untuk setiap pernyataan berikut.',
      rows: [ { t: 'Yuni memilih taksi A karena tarifnya lebih murah Rp5.000,00 daripada taksi B.', a: 1 }, { t: 'Tarif yang harus dibayar Yuni untuk naik taksi B adalah Rp40.000,00.', a: 0 }, { t: 'Jika Yuni hanya membawa uang Rp50.000,00, maka uangnya cukup untuk naik taksi A.', a: 0 } ],
      explain: 'Tarif A = 7.000 + 15 × 2.500 = 44.500. Tarif B = 10.000 + 15 × 2.000 = 40.000.' },
    { n: 10, type: 'pg', stimulus: '',
      question: 'Jika keliling suatu persegi panjang tidak lebih dari 30 cm, maka pernyataan yang pasti benar adalah ...',
      options: ['Ukuran panjangnya harus lebih panjang daripada ukuran lebarnya.', 'Ukuran panjang dan lebar harus berupa bilangan bulat.', 'Jumlah panjang dan lebar tidak boleh lebih dari 15 cm.', 'Luas persegi panjang tersebut tidak kurang dari 225 cm².'], answer: 2,
      explain: '2(p + l) ≤ 30, jadi p + l ≤ 15.' },
    { n: 11, type: 'multi',
      stimulus: '<p>Pak Yuda adalah penjual buah di pasar. Dia memiliki 6 keranjang apel. Pada setiap keranjang terdapat m apel merah dan h apel hijau.</p>',
      question: 'Pilih kalimat matematika yang menyatakan banyaknya apel dalam seluruh keranjang.',
      options: ['6 + (m × h)', '6 × (m + h)', '(6 + m) × (6 + h)', '(6 × m) + (6 × h)'], answer: [1, 3],
      explain: 'Tiap keranjang berisi m + h apel, jadi 6(m + h) = 6m + 6h.' },
    { n: 12, type: 'pg', stimulus: IMG(12, 'Trapesium dengan sisi sejajar (2x + 1) cm dan (4x + 3) cm serta jarak (x + 2) cm'),
      question: 'Bentuk sederhana dari luas bangun datar tersebut adalah ...',
      options: ['(3x² + 7x + 3) cm²', '(3x² + 8x + 4) cm²', '(3x² + 8x + 5) cm²', '(6x² + 10x + 4) cm²'], answer: 1,
      explain: 'Luas = ½ × (2x + 1 + 4x + 3) × (x + 2) = (3x + 2)(x + 2) = 3x² + 8x + 4.' },
    { n: 13, type: 'multi', stimulus: '<p>Diketahui fungsi f : A → B yang dinyatakan oleh diagram panah berikut.</p>' + IMG(13, 'Diagram panah: a ke 7, b ke 3, c ke 5, d ke 7'),
      question: 'Pilih pernyataan yang benar.',
      options: ['Domain f = {a, b, c, d}.', 'Kodomain f = {3, 5, 7}.', 'Range f = {1, 3, 5, 7, 9}.', 'Himpunan pasangan berurutan f = {(a, 7), (b, 3), (c, 5), (d, 7)}.'], answer: [0, 3],
      explain: 'Kodomain = {1, 3, 5, 7, 9}, sedangkan range = {3, 5, 7}.' },
    { n: 14, type: 'multi',
      stimulus: '<p>Tomi dan adiknya bermain teka-teki matematika. Salah satu pertanyaan Tomi yang sulit dijawab adiknya adalah berapa jumlah semua bilangan asli antara 1 dan 200 yang habis dibagi 3.</p>',
      question: 'Pilih pernyataan yang benar.',
      options: ['Banyaknya bilangan asli antara 1 dan 200 yang habis dibagi 3 adalah 66 bilangan.', 'Jumlah bilangan tersebut dapat ditulis sebagai 3 + 6 + 12 + 18 + 24 + 42 + 54 + 162 + 198.', 'Jumlah bilangan asli antara 1 dan 200 yang habis dibagi 3 adalah 6.633.', 'Karena merupakan kelipatan 3, maka rasio dari deret bilangan asli tersebut adalah 3.'], answer: [0, 2],
      explain: 'Ada 66 bilangan (3 sampai 198), jumlahnya 66/2 × (3 + 198) = 6.633. Deretnya aritmetika dengan beda 3, bukan rasio 3.' },
    { n: 15, type: 'table', cols: ['Benar', 'Salah'], stimulus: IMG(15, 'Garis FG sejajar HI dipotong garis AB, BC, dan CE'),
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
      rows: [ { t: 'Besar ∠ABC adalah (7a − 1)°.', a: 0 }, { t: 'Sudut ABC sama besarnya dengan sudut BCD.', a: 0 }, { t: 'Jika ∠EDG mempunyai penyiku, maka besarnya (2a)°.', a: 1 } ],
      explain: '10a + 15 + 65 = 180, jadi a = 10. ∠ABC = 115° − 46° = 69° dan ∠BCD = 180° − 46° − 65° = 69°. ∠EDG = 65°, penyikunya 25°, bukan 20°.' },
    { n: 16, type: 'pg', stimulus: '<p>Gambar berikut adalah persegi PQRS.</p>' + IMG(16, 'Persegi PQRS dengan pusat O'),
      question: 'Transformasi geometri yang memetakan titik P ke S adalah ...',
      options: ['rotasi 90° dengan pusat R', 'rotasi −90° dengan pusat R', 'rotasi 90° dengan pusat O', 'rotasi −90° dengan pusat O'], answer: 3,
      explain: 'P ke S terhadap O adalah putaran 90° searah jarum jam, yaitu −90°.' },
    { n: 17, type: 'pg', stimulus: '<p>Pada persegi panjang ABCD berikut, garis BE dan CE membagi persegi panjang menjadi tiga segitiga.</p>' + IMG(17, 'Persegi panjang ABCD dengan titik E pada AD'),
      question: 'Misalkan DE = 7 cm, BE = 26 cm, dan CE = 25 cm. Panjang BC adalah ...',
      options: ['10 cm', '15 cm', '17 cm', '24 cm'], answer: 2,
      explain: 'DC = √(25² − 7²) = 24. AE = √(26² − 24²) = 10. BC = AD = 10 + 7 = 17 cm.' },
    { n: 18, type: 'pg', stimulus: '',
      question: 'Suatu foto berbentuk persegi panjang ditempel pada karton berukuran 45 cm × 60 cm. Sisa karton di kiri dan kanan foto masing-masing 6 cm, sedangkan sisa di bagian atas 4 cm. Jika foto dan karton sebangun, maka lebar sisa karton bagian bawah adalah ...',
      options: ['6 cm', '8 cm', '10 cm', '12 cm'], answer: 3,
      explain: 'Lebar foto 33 cm, tingginya 33 × 60/45 = 44 cm. Sisa bawah = 60 − 44 − 4 = 12 cm.' },
    { n: 19, type: 'pg', stimulus: IMG(19, 'Segitiga siku-siku ABC dan DEF'),
      question: 'Diketahui △ABC kongruen dengan △DEF. Jika AC = DF = 5 cm, ∠ABC = ∠DEF = 90°, dan ∠BAC = 52°, maka besar ∠DFE adalah ...',
      options: ['36°', '38°', '52°', '54°'], answer: 1,
      explain: '∠DFE = ∠ACB = 180° − 90° − 52° = 38°.' },
    { n: 20, type: 'pg', stimulus: IMG(20, 'Delapan kotak bernomor 1 sampai 8'),
      question: 'Agar terbentuk jaring-jaring kubus, maka kotak yang harus dibuang adalah kotak nomor ...',
      options: ['1 dan 5', '5 dan 6', '1 dan 2', '2 dan 8'], answer: 2,
      explain: 'Tanpa kotak 1 dan 2, enam kotak sisanya dapat dilipat menjadi kubus tanpa sisi yang bertumpuk.' },
    { n: 21, type: 'multi', stimulus: IMG(21, 'Jaring-jaring kerucut: garis pelukis 40 cm, jari-jari alas 28 cm'),
      question: 'Berdasarkan jaring-jaring kerucut di atas, pilih pernyataan yang benar.',
      options: ['Luas permukaan kerucut yang terbentuk adalah 5.984 cm².', 'Jika jari-jarinya diperbesar dua kali, maka luas permukaannya menjadi dua kali semula.', 'Jika garis pelukisnya diperpanjang menjadi dua kali, maka luas permukaannya menjadi dua kali semula.', 'Jika jari-jari dan garis pelukisnya diperkecil menjadi setengah, maka luas permukaannya menjadi seperempat semula.'], answer: [0, 3],
      explain: 'L = πr(r + s) = 22/7 × 28 × 68 = 5.984 cm². Jika r dan s keduanya setengah, luas menjadi seperempat.' },
    { n: 22, type: 'pg', stimulus: IMG(22, 'Gabungan persegi panjang tegak dan persegi, lebar 6 cm'),
      question: 'Bangun datar tersebut tersusun atas persegi dan persegi panjang. Lebar persegi panjang sama dengan lebar persegi. Perbandingan panjang dan lebar persegi panjang adalah 3 : 1. Keliling bangun tersebut adalah ...',
      options: ['54 cm', '60 cm', '66 cm', '72 cm'], answer: 1,
      explain: 'Persegi panjang 18 × 6, persegi 6 × 6. Keliling = 2 × (18 + 12) = 60 cm.' },
    { n: 23, type: 'table', cols: ['Benar', 'Salah'], stimulus: IMG(23, 'Segitiga siku-siku ABC dengan juring NMC') + '<p>NMC adalah juring lingkaran berjari-jari 5 cm. Panjang AN = 3,5 cm dan MB = 6,4 cm.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
      rows: [ { t: 'Luas juring NMC adalah 19,675 cm².', a: 1 }, { t: 'Luas segitiga ABC adalah 48,45 cm².', a: 0 }, { t: 'Luas daerah yang diarsir adalah 28,775 cm².', a: 1 } ],
      explain: 'Juring = ¼ × 3,14 × 25 = 19,625. Segitiga = ½ × 8,5 × 11,4 = 48,45. Arsiran = 28,825.' },
    { n: 24, type: 'pg',
      stimulus: '<p>Iqbal membaca majalah sains tentang antariksa. Berikut data panjang jari-jari planet.</p><table><thead><tr><th>Nama Planet</th><th>Jari-Jari (km)</th></tr></thead><tbody><tr><td>Merkurius</td><td>2.439,7</td></tr><tr><td>Venus</td><td>6.051,8</td></tr><tr><td>Bumi</td><td>6.371</td></tr><tr><td>Mars</td><td>3.389,5</td></tr><tr><td>Jupiter</td><td>69.911</td></tr><tr><td>Saturnus</td><td>58.232</td></tr><tr><td>Uranus</td><td>25.362</td></tr><tr><td>Neptunus</td><td>24.622</td></tr></tbody></table>',
      question: 'Anggap permukaan planet menyerupai bola. Volume planet Uranus setara dengan ... volume planet Venus.',
      options: ['4 kali', '8 kali', '16 kali', '64 kali'], answer: 3,
      explain: 'Jari-jari Uranus kira-kira 4 kali Venus, jadi volumenya kira-kira 4³ = 64 kali.' },
    { n: 25, type: 'table', cols: ['Benar', 'Salah'],
      stimulus: '<p>Diagram berikut menunjukkan porsi buku pelajaran di perpustakaan.</p>' + IMG(25, 'Diagram lingkaran: Matematika 28%, Bahasa Inggris 5%, Pendidikan Pancasila 10%, IPA 22%, IPS 15%, sisanya Bahasa Indonesia') + '<p>Buku Matematika berjumlah 56 buku.</p>',
      question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
      rows: [ { t: 'Jumlah buku perpustakaan seluruhnya adalah 200 buku.', a: 0 }, { t: 'Jumlah buku IPA dan IPS adalah 74 buku.', a: 0 }, { t: 'Selisih banyaknya buku Bahasa Indonesia dan Bahasa Inggris adalah 15 buku.', a: 1 } ],
      explain: 'Total = 56 : 28% = 200. IPA + IPS = 37% × 200 = 74. Bahasa Indonesia 20% (40) dan Inggris 5% (10), selisih 30.' },
    { n: 26, type: 'pg',
      stimulus: '<p>Rasio hasil penjualan produk A dan B selama 4 tahun disajikan pada diagram berikut.</p>' + IMG(26, 'Persentase produk A per tahun: 60%, 80%, 50%, 90%') + '<p>Banyak penjualan produk A:</p><table><thead><tr><th>Tahun</th><th>2012</th><th>2013</th><th>2014</th><th>2015</th></tr></thead><tbody><tr><td>Produk A</td><td>1.200</td><td>2.400</td><td>2.400</td><td>3.600</td></tr></tbody></table>',
      question: 'Total penjualan produk B dalam 4 tahun yang sama adalah ... unit.',
      options: ['4.200', '5.360', '5.400', '6.000'], answer: 0,
      explain: 'B = 800 + 600 + 2.400 + 400 = 4.200 unit.' },
    { n: 27, type: 'pg', stimulus: '',
      question: 'Nilai yang diperoleh sekelompok siswa dalam ujian sains adalah 85, 76, 90, 85, 39, 48, 56, 95, 81, dan 75. Rata-rata nilainya adalah ...',
      options: ['73', '71', '69', '67'], answer: 0,
      explain: 'Jumlah = 730, dibagi 10 = 73.' },
    { n: 28, type: 'pg',
      stimulus: '<p>Jaka bersepeda setiap hari selama 18 hari.</p><table><thead><tr><th>Jarak (mil)</th><th>Jumlah Hari</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr><tr><td>4</td><td>3</td></tr><tr><td>5</td><td>6</td></tr><tr><td>7</td><td>3</td></tr></tbody></table>',
      question: 'Median jarak harian yang ditempuh Jaka selama 18 hari adalah ... mil.',
      options: ['3', '3,5', '4', '4,5'], answer: 3,
      explain: 'Data ke-9 = 4 dan ke-10 = 5, mediannya 4,5.' },
    { n: 29, type: 'pg', stimulus: '',
      question: 'Bilangan bulat 1 sampai 30 masing-masing ditulis pada kartu berbeda lalu dimasukkan ke stoples. Satu kartu diambil secara acak. Peluang terambilnya bilangan prima adalah ...',
      options: ['1/30', '1/20', '1/10', '1/3'], answer: 3,
      explain: 'Ada 10 bilangan prima, peluangnya 10/30 = 1/3.' },
    { n: 30, type: 'pg',
      stimulus: '<p>Yanto mendesain papan pemutar dengan empat bagian. Dia ingin setiap bagian berpeluang 25%. Papan diputar 500 kali.</p><table><thead><tr><th>Bagian</th><th>Banyak Berhenti</th></tr></thead><tbody><tr><td>Merah</td><td>80</td></tr><tr><td>Biru</td><td>165</td></tr><tr><td>Hijau</td><td>130</td></tr><tr><td>Kuning</td><td>125</td></tr></tbody></table>',
      question: 'Berdasarkan hasil tersebut, perubahan yang menjadi solusi terbaik adalah ...',
      options: ['Mengurangi luas bagian merah dengan meningkatkan luas bagian biru.', 'Meningkatkan luas bagian merah dengan mengurangi luas bagian biru.', 'Meningkatkan luas bagian merah dengan mengurangi luas salah satu dari tiga bagian lainnya.', 'Mengurangi luas bagian biru, kemudian tidak masalah bagian mana yang luasnya ditingkatkan.'], answer: 1,
      explain: 'Harapan tiap bagian 125. Merah terlalu sedikit dan biru terlalu banyak.' }
  ]
}
,

/* NASKAH 6 · TKA HARD — BAHASA INDONESIA (30 soal), dari buku latihan */
{
 "id": "tka-hard-ind",
 "nama": "TKA Hard · Bahasa Indonesia",
 "subject": "ind",
 "tanggal": "Latihan",
 "asal": "Buku latihan TKA Bahasa Indonesia SMP/MTs",
 "catatan": "Urutan sesuai naskah.",
 "soal": [
  {
   "n": 1,
   "type": "pg",
   "stimulus": "<p><b>Menjelajah Sejarah Lewat Ruang ImersifA</b></p><p>Museum Nasional terus berkembang mengikuti zaman dengan menghadirkan berbagai inovasi. Inovasi tersebut bertujuan mengenalkan budaya secara modern kepada masyarakat. Pengunjung diajak belajar melalui cara yang berbeda dan menyenangkan. Museum tidak lagi sekadar ruang pamer, tetapi menjadi ruang belajar interaktif. Suasana edukatif dikemas lebih menarik dan imajinatif.</p><p>Salah satu inovasi unggulan adalah Ruang ImersifA. Ruang ini memanfaatkan teknologi imersif modern berbasis visual interaktif. Pengunjung merasa terlibat langsung dalam setiap pertunjukan yang disajikan. Ruang ImersifA terletak di Gedung A, Jakarta Pusat. Ukuran ruangan sangat luas dengan teknologi video mapping menyeluruh.</p><p>Setiap pertunjukan berlangsung selama tiga puluh menit. Proyeksi visual ditampilkan ke seluruh sudut ruangan. Lantai dan dinding berfungsi sebagai layar pertunjukan. Gambar bergerak tampil serempak dan dinamis. Pengunjung seolah masuk ke dalam cerita sejarah Indonesia.</p><p>Konten menampilkan sejarah, alam, dan budaya Nusantara. Kehidupan masyarakat tergambar dari masa ke masa. Seni budaya hadir penuh warna dengan iringan musik tradisional modern. Pengalaman visual dan audio terasa kuat serta membekas. Ruang ImersifA menjadi sarana belajar budaya yang menyenangkan dan bermakna.</p>",
   "question": "Istilah <i>video mapping</i> pada teks merujuk pada teknik ...",
   "options": [
    "pemetaan lokasi museum",
    "penyimpanan video digital",
    "pembuatan video dokumenter",
    "menampilkan video di seluruh ruangan"
   ],
   "answer": 3,
   "explain": "Teks menjelaskan proyeksi visual ditampilkan ke seluruh sudut ruangan."
  },
  {
   "n": 2,
   "type": "multi",
   "stimulus": "<p><b>Menjelajah Sejarah Lewat Ruang ImersifA</b></p><p>Museum Nasional terus berkembang mengikuti zaman dengan menghadirkan berbagai inovasi. Inovasi tersebut bertujuan mengenalkan budaya secara modern kepada masyarakat. Pengunjung diajak belajar melalui cara yang berbeda dan menyenangkan. Museum tidak lagi sekadar ruang pamer, tetapi menjadi ruang belajar interaktif. Suasana edukatif dikemas lebih menarik dan imajinatif.</p><p>Salah satu inovasi unggulan adalah Ruang ImersifA. Ruang ini memanfaatkan teknologi imersif modern berbasis visual interaktif. Pengunjung merasa terlibat langsung dalam setiap pertunjukan yang disajikan. Ruang ImersifA terletak di Gedung A, Jakarta Pusat. Ukuran ruangan sangat luas dengan teknologi video mapping menyeluruh.</p><p>Setiap pertunjukan berlangsung selama tiga puluh menit. Proyeksi visual ditampilkan ke seluruh sudut ruangan. Lantai dan dinding berfungsi sebagai layar pertunjukan. Gambar bergerak tampil serempak dan dinamis. Pengunjung seolah masuk ke dalam cerita sejarah Indonesia.</p><p>Konten menampilkan sejarah, alam, dan budaya Nusantara. Kehidupan masyarakat tergambar dari masa ke masa. Seni budaya hadir penuh warna dengan iringan musik tradisional modern. Pengalaman visual dan audio terasa kuat serta membekas. Ruang ImersifA menjadi sarana belajar budaya yang menyenangkan dan bermakna.</p>",
   "question": "Bagaimana cara Ruang ImersifA menyajikan pengalaman belajar kepada pengunjung?",
   "options": [
    "Menghadirkan gambar bergerak yang dinamis",
    "Memanfaatkan lantai dan dinding sebagai layar",
    "Menyampaikan materi melalui teks bacaan panjang",
    "Menggunakan proyeksi visual ke seluruh sudut ruangan"
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explain": "Ketiganya disebut di paragraf ketiga. Teks bacaan panjang tidak disebut."
  },
  {
   "n": 3,
   "type": "pg",
   "stimulus": "<p><b>Menjelajah Sejarah Lewat Ruang ImersifA</b></p><p>Museum Nasional terus berkembang mengikuti zaman dengan menghadirkan berbagai inovasi. Inovasi tersebut bertujuan mengenalkan budaya secara modern kepada masyarakat. Pengunjung diajak belajar melalui cara yang berbeda dan menyenangkan. Museum tidak lagi sekadar ruang pamer, tetapi menjadi ruang belajar interaktif. Suasana edukatif dikemas lebih menarik dan imajinatif.</p><p>Salah satu inovasi unggulan adalah Ruang ImersifA. Ruang ini memanfaatkan teknologi imersif modern berbasis visual interaktif. Pengunjung merasa terlibat langsung dalam setiap pertunjukan yang disajikan. Ruang ImersifA terletak di Gedung A, Jakarta Pusat. Ukuran ruangan sangat luas dengan teknologi video mapping menyeluruh.</p><p>Setiap pertunjukan berlangsung selama tiga puluh menit. Proyeksi visual ditampilkan ke seluruh sudut ruangan. Lantai dan dinding berfungsi sebagai layar pertunjukan. Gambar bergerak tampil serempak dan dinamis. Pengunjung seolah masuk ke dalam cerita sejarah Indonesia.</p><p>Konten menampilkan sejarah, alam, dan budaya Nusantara. Kehidupan masyarakat tergambar dari masa ke masa. Seni budaya hadir penuh warna dengan iringan musik tradisional modern. Pengalaman visual dan audio terasa kuat serta membekas. Ruang ImersifA menjadi sarana belajar budaya yang menyenangkan dan bermakna.</p>",
   "question": "Gagasan utama paragraf ketiga dalam teks tersebut adalah ...",
   "options": [
    "Sejarah Indonesia pada masa lalu.",
    "Waktu pertunjukan Ruang ImersifA.",
    "Cara pengunjung masuk ke ruangan.",
    "Lantai dan dinding menjadi layar pertunjukan."
   ],
   "answer": 3,
   "explain": "Paragraf ketiga membahas penyajian visual di seluruh ruangan, dengan lantai dan dinding sebagai layar."
  },
  {
   "n": 4,
   "type": "pg",
   "stimulus": "<img class=\"soal-gambar\" src=\"soal/tka-hard-ind/q4.png\" alt=\"Infografik mitigasi banjir\"><p>Isi infografik Siap Siaga Banjir: (1) perhatikan cuaca di sekitar atau melalui media; (2) cek ketinggian air di pintu air; (3) siapkan sumber resapan air (biopori) di lingkungan; (4) bersihkan dan keruk saluran air yang mampet; (5) tempatkan barang berharga, dokumen, dan persediaan makan ke lokasi lebih tinggi.</p>",
   "question": "Istilah biopori sesuai infografik tersebut merujuk pada ...",
   "options": [
    "Saluran air besar untuk pembuangan.",
    "Lubang resapan air ke dalam tanah.",
    "Waduk penampung air hujan.",
    "Parit buatan dari semen."
   ],
   "answer": 1,
   "explain": "Infografik menyebut biopori sebagai sumber resapan air."
  },
  {
   "n": 5,
   "type": "multi",
   "stimulus": "<img class=\"soal-gambar\" src=\"soal/tka-hard-ind/info1.png\" alt=\"Infografik 1\"><img class=\"soal-gambar\" src=\"soal/tka-hard-ind/info2.png\" alt=\"Infografik 2\"><p><b>Cara Mengelola Waktu Belajar–Istirahat Saat Persiapan Ujian:</b> (1) tentukan target dan jadwal belajar; (2) belajar fokus 50 menit, matikan notifikasi; (3) istirahat singkat 10 menit; (4) setelah 3 sesi, jeda panjang 30 menit; (5) evaluasi dan istirahat malam, tutup belajar 1 jam sebelum tidur. Tips: hindari gangguan gawai, lakukan peregangan ringkas, tidur teratur.</p>",
   "question": "Pilih pernyataan yang menunjukkan hubungan antarinformasi yang logis berdasarkan isi kedua infografik.",
   "options": [
    "Penerapan pola belajar 50 menit dan istirahat 10 menit membantu menjaga fokus, sehingga kegiatan evaluasi harian pada malam hari menjadi lebih bermakna.",
    "Kewajiban berhenti belajar satu jam sebelum tidur membuat siswa tidak perlu lagi menyusun target belajar harian.",
    "Jeda istirahat 30 menit setelah tiga sesi belajar berfungsi memulihkan energi agar siswa tetap produktif pada sesi belajar berikutnya.",
    "Pengurangan gangguan dari gawai hanya berpengaruh pada waktu istirahat dan tidak memengaruhi kualitas fokus belajar."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Target tetap perlu disusun, dan gangguan gawai memengaruhi fokus belajar."
  },
  {
   "n": 6,
   "type": "pg",
   "stimulus": "<img class=\"soal-gambar\" src=\"soal/tka-hard-ind/info1.png\" alt=\"Infografik 1\"><img class=\"soal-gambar\" src=\"soal/tka-hard-ind/info2.png\" alt=\"Infografik 2\"><p><b>Cara Mengelola Waktu Belajar–Istirahat Saat Persiapan Ujian:</b> (1) tentukan target dan jadwal belajar; (2) belajar fokus 50 menit, matikan notifikasi; (3) istirahat singkat 10 menit; (4) setelah 3 sesi, jeda panjang 30 menit; (5) evaluasi dan istirahat malam, tutup belajar 1 jam sebelum tidur. Tips: hindari gangguan gawai, lakukan peregangan ringkas, tidur teratur.</p>",
   "question": "Manakah tindakan berikut yang sesuai diterapkan dalam kehidupan sehari-hari seorang siswa SMP?",
   "options": [
    "Belajar terus-menerus selama beberapa jam tanpa jeda agar materi cepat selesai.",
    "Membagi waktu belajar menjadi beberapa sesi, disertai istirahat singkat dan jeda lebih panjang setelah beberapa sesi belajar.",
    "Menggunakan waktu istirahat untuk bermain gim atau membuka media sosial agar tidak merasa bosan.",
    "Menunda waktu tidur hingga larut malam agar seluruh materi dapat dipelajari dalam satu hari."
   ],
   "answer": 1,
   "explain": "Sesuai pola sesi belajar, istirahat singkat, dan jeda panjang pada infografik."
  },
  {
   "n": 7,
   "type": "multi",
   "stimulus": "<p><b>Sekolah Hancur Diterjang Banjir, Anak-Anak Aceh Belajar di Dalam Tenda</b></p><p>Pascabanjir bandang melanda Aceh Tamiang, ratusan anak belajar darurat. Anak-anak Desa Babo terpaksa mengikuti pelajaran di tenda darurat. Tenda pengungsian sebelumnya kini difungsikan sebagai ruang kelas sementara. Kondisi tersebut mencerminkan keterbatasan sarana pendidikan pascabencana besar daerah. Meski demikian, harapan bersekolah tetap terjaga kuat di sana.</p><p>Selama lebih dari satu bulan, siswa tidak belajar di sekolah asal. Jenjang terdampak mencakup PAUD, madrasah ibtidaiyah, hingga tsanawiyah setempat. Bangunan sekolah rusak parah akibat terjangan banjir bandang besar. Kerusakan tersebut membuat fasilitas belajar tidak dapat digunakan kembali. Situasi ini memaksa pembelajaran berlangsung di lingkungan darurat sementara.</p><p>Pembelajaran darurat belum berjalan optimal karena keterbatasan fasilitas umum. Relawan memfokuskan kegiatan pada pemulihan trauma anak-anak terdampak bencana. Pendampingan psikososial dilakukan melalui permainan edukatif dan bercerita bersama. Aktivitas tersebut membantu mengembalikan rasa aman perlahan pada anak. Semangat belajar mulai tumbuh meski kondisi belum pulih sepenuhnya.</p><p>Anak-anak Desa Babo tetap bersekolah dalam keterbatasan berat tersebut. Mereka menunjukkan keteguhan dan disiplin hadir setiap hari belajar. Harapan utama adalah sekolah segera dibangun kembali permanen layak. Pendidikan dianggap jalan menjaga masa depan anak-anak desa Babo. Bencana tidak diharapkan menghentikan cita-cita mereka.</p>",
   "question": "Bagaimana sikap dan harapan anak-anak Desa Babo berdasarkan teks tersebut?",
   "options": [
    "Disiplin hadir setiap hari belajar",
    "Memutuskan berhenti sekolah sementara",
    "Berharap sekolah segera dibangun kembali",
    "Tetap bersekolah meski dalam keterbatasan"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explain": "Paragraf terakhir: tetap bersekolah, disiplin, dan berharap sekolah dibangun kembali."
  },
  {
   "n": 8,
   "type": "table",
   "cols": [
    "Benar",
    "Salah"
   ],
   "stimulus": "<p><b>Sekolah Hancur Diterjang Banjir, Anak-Anak Aceh Belajar di Dalam Tenda</b></p><p>Pascabanjir bandang melanda Aceh Tamiang, ratusan anak belajar darurat. Anak-anak Desa Babo terpaksa mengikuti pelajaran di tenda darurat. Tenda pengungsian sebelumnya kini difungsikan sebagai ruang kelas sementara. Kondisi tersebut mencerminkan keterbatasan sarana pendidikan pascabencana besar daerah. Meski demikian, harapan bersekolah tetap terjaga kuat di sana.</p><p>Selama lebih dari satu bulan, siswa tidak belajar di sekolah asal. Jenjang terdampak mencakup PAUD, madrasah ibtidaiyah, hingga tsanawiyah setempat. Bangunan sekolah rusak parah akibat terjangan banjir bandang besar. Kerusakan tersebut membuat fasilitas belajar tidak dapat digunakan kembali. Situasi ini memaksa pembelajaran berlangsung di lingkungan darurat sementara.</p><p>Pembelajaran darurat belum berjalan optimal karena keterbatasan fasilitas umum. Relawan memfokuskan kegiatan pada pemulihan trauma anak-anak terdampak bencana. Pendampingan psikososial dilakukan melalui permainan edukatif dan bercerita bersama. Aktivitas tersebut membantu mengembalikan rasa aman perlahan pada anak. Semangat belajar mulai tumbuh meski kondisi belum pulih sepenuhnya.</p><p>Anak-anak Desa Babo tetap bersekolah dalam keterbatasan berat tersebut. Mereka menunjukkan keteguhan dan disiplin hadir setiap hari belajar. Harapan utama adalah sekolah segera dibangun kembali permanen layak. Pendidikan dianggap jalan menjaga masa depan anak-anak desa Babo. Bencana tidak diharapkan menghentikan cita-cita mereka.</p>",
   "question": "Pernyataan manakah yang sesuai dengan teks tersebut?",
   "rows": [
    {
     "t": "Pembelajaran darurat berlangsung optimal karena fasilitas umum di lokasi pengungsian sudah lengkap.",
     "a": 1
    },
    {
     "t": "Semangat belajar anak-anak mulai tumbuh kembali akibat kegiatan permainan edukatif dan bercerita.",
     "a": 0
    },
    {
     "t": "Relawan melakukan pendampingan psikososial akibat anak-anak mengalami trauma pascabencana.",
     "a": 0
    }
   ],
   "explain": "Teks menyebut pembelajaran belum optimal karena fasilitas terbatas."
  },
  {
   "n": 9,
   "type": "multi",
   "stimulus": "<p><b>Sekolah Hancur Diterjang Banjir, Anak-Anak Aceh Belajar di Dalam Tenda</b></p><p>Pascabanjir bandang melanda Aceh Tamiang, ratusan anak belajar darurat. Anak-anak Desa Babo terpaksa mengikuti pelajaran di tenda darurat. Tenda pengungsian sebelumnya kini difungsikan sebagai ruang kelas sementara. Kondisi tersebut mencerminkan keterbatasan sarana pendidikan pascabencana besar daerah. Meski demikian, harapan bersekolah tetap terjaga kuat di sana.</p><p>Selama lebih dari satu bulan, siswa tidak belajar di sekolah asal. Jenjang terdampak mencakup PAUD, madrasah ibtidaiyah, hingga tsanawiyah setempat. Bangunan sekolah rusak parah akibat terjangan banjir bandang besar. Kerusakan tersebut membuat fasilitas belajar tidak dapat digunakan kembali. Situasi ini memaksa pembelajaran berlangsung di lingkungan darurat sementara.</p><p>Pembelajaran darurat belum berjalan optimal karena keterbatasan fasilitas umum. Relawan memfokuskan kegiatan pada pemulihan trauma anak-anak terdampak bencana. Pendampingan psikososial dilakukan melalui permainan edukatif dan bercerita bersama. Aktivitas tersebut membantu mengembalikan rasa aman perlahan pada anak. Semangat belajar mulai tumbuh meski kondisi belum pulih sepenuhnya.</p><p>Anak-anak Desa Babo tetap bersekolah dalam keterbatasan berat tersebut. Mereka menunjukkan keteguhan dan disiplin hadir setiap hari belajar. Harapan utama adalah sekolah segera dibangun kembali permanen layak. Pendidikan dianggap jalan menjaga masa depan anak-anak desa Babo. Bencana tidak diharapkan menghentikan cita-cita mereka.</p>",
   "question": "Apa yang terjadi jika daerah tersebut tidak secepatnya pulih dari bencana?",
   "options": [
    "Anak-anak akan terus mengikuti pembelajaran di lingkungan darurat seperti tenda pengungsian",
    "Proses pembelajaran berpotensi tetap berjalan tidak optimal karena keterbatasan fasilitas",
    "Harapan anak-anak untuk bersekolah secara layak akan semakin tertunda",
    "Seluruh kegiatan pendidikan akan dihentikan secara permanen"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explain": "Penghentian permanen tidak didukung teks, karena anak-anak tetap bersekolah."
  },
  {
   "n": 10,
   "type": "multi",
   "stimulus": "<p><b>Fenomena Fomo yang Terjadi di Kalangan Remaja</b></p><p>Perkembangan teknologi digital sangat memengaruhi kehidupan remaja masa kini. Remaja tumbuh bersama gawai internet dan media sosial aktif. Kondisi tersebut membentuk kebiasaan baru dalam berinteraksi sosial remaja. Perubahan ini terjadi seiring meningkatnya penggunaan teknologi informasi digital. Lingkungan digital kemudian memicu berbagai fenomena psikologis remaja modern.</p><p>Salah satu fenomena dikenal sebagai <i>Fear of Missing Out</i>. FOMO menggambarkan ketakutan individu tertinggal pengalaman atau informasi penting. Perasaan tersebut menimbulkan kecemasan dan ketidaknyamanan secara emosional remaja. Fenomena ini sering dialami remaja dalam kehidupan sehari-hari digital. FOMO berkaitan erat dengan harga diri dan kondisi mental.</p><p>Istilah FOMO mulai dikenal sejak dekade sembilan puluhan global. Konsep ini dijelaskan oleh pakar pemasaran Dan Herman Amerika. Perkembangannya meningkat ketika media sosial berkembang pesat secara global. Psikolog kemudian menggunakan istilah ini menjelaskan perilaku pengguna media. Media sosial menjadi pemicu utama munculnya perasaan FOMO remaja.</p><p>FOMO tidak memiliki penyebab tunggal dalam kehidupan manusia modern. Lingkungan sosial nyata juga dapat memicu perasaan tersebut individu. Dampak FOMO dapat memengaruhi kesehatan mental secara signifikan berkelanjutan. Pengalaman ini menyebabkan kecemasan kelelahan mental dan gangguan konsentrasi. Pengendalian diri membantu remaja mengurangi dampak negatif FOMO digital.</p>",
   "question": "Teks tersebut mencantumkan kosakata yang menunjukkan suasana psikologis remaja. Pilih jawaban yang benar.",
   "options": [
    "kecemasan",
    "harga diri",
    "kegiatan olahraga",
    "gangguan konsentrasi"
   ],
   "answer": [
    0,
    3
   ],
   "explain": "Kecemasan dan gangguan konsentrasi adalah keadaan yang dialami. Harga diri adalah aspek diri, bukan suasana."
  },
  {
   "n": 11,
   "type": "pg",
   "stimulus": "<p><b>Fenomena Fomo yang Terjadi di Kalangan Remaja</b></p><p>Perkembangan teknologi digital sangat memengaruhi kehidupan remaja masa kini. Remaja tumbuh bersama gawai internet dan media sosial aktif. Kondisi tersebut membentuk kebiasaan baru dalam berinteraksi sosial remaja. Perubahan ini terjadi seiring meningkatnya penggunaan teknologi informasi digital. Lingkungan digital kemudian memicu berbagai fenomena psikologis remaja modern.</p><p>Salah satu fenomena dikenal sebagai <i>Fear of Missing Out</i>. FOMO menggambarkan ketakutan individu tertinggal pengalaman atau informasi penting. Perasaan tersebut menimbulkan kecemasan dan ketidaknyamanan secara emosional remaja. Fenomena ini sering dialami remaja dalam kehidupan sehari-hari digital. FOMO berkaitan erat dengan harga diri dan kondisi mental.</p><p>Istilah FOMO mulai dikenal sejak dekade sembilan puluhan global. Konsep ini dijelaskan oleh pakar pemasaran Dan Herman Amerika. Perkembangannya meningkat ketika media sosial berkembang pesat secara global. Psikolog kemudian menggunakan istilah ini menjelaskan perilaku pengguna media. Media sosial menjadi pemicu utama munculnya perasaan FOMO remaja.</p><p>FOMO tidak memiliki penyebab tunggal dalam kehidupan manusia modern. Lingkungan sosial nyata juga dapat memicu perasaan tersebut individu. Dampak FOMO dapat memengaruhi kesehatan mental secara signifikan berkelanjutan. Pengalaman ini menyebabkan kecemasan kelelahan mental dan gangguan konsentrasi. Pengendalian diri membantu remaja mengurangi dampak negatif FOMO digital.</p>",
   "question": "Simpulan utama dari paragraf 2 dan 3 adalah ...",
   "options": [
    "FOMO merupakan gangguan mental berat yang bersifat permanen.",
    "FOMO adalah fenomena baru yang hanya dialami remaja Indonesia.",
    "FOMO adalah fenomena psikologis akibat pesatnya media sosial.",
    "FOMO muncul akibat tekanan akademik yang berlebihan."
   ],
   "answer": 2,
   "explain": "Paragraf 2 dan 3 menjelaskan FOMO dan peran media sosial sebagai pemicunya."
  },
  {
   "n": 12,
   "type": "table",
   "cols": [
    "Benar",
    "Salah"
   ],
   "stimulus": "<p><b>Fenomena Fomo yang Terjadi di Kalangan Remaja</b></p><p>Perkembangan teknologi digital sangat memengaruhi kehidupan remaja masa kini. Remaja tumbuh bersama gawai internet dan media sosial aktif. Kondisi tersebut membentuk kebiasaan baru dalam berinteraksi sosial remaja. Perubahan ini terjadi seiring meningkatnya penggunaan teknologi informasi digital. Lingkungan digital kemudian memicu berbagai fenomena psikologis remaja modern.</p><p>Salah satu fenomena dikenal sebagai <i>Fear of Missing Out</i>. FOMO menggambarkan ketakutan individu tertinggal pengalaman atau informasi penting. Perasaan tersebut menimbulkan kecemasan dan ketidaknyamanan secara emosional remaja. Fenomena ini sering dialami remaja dalam kehidupan sehari-hari digital. FOMO berkaitan erat dengan harga diri dan kondisi mental.</p><p>Istilah FOMO mulai dikenal sejak dekade sembilan puluhan global. Konsep ini dijelaskan oleh pakar pemasaran Dan Herman Amerika. Perkembangannya meningkat ketika media sosial berkembang pesat secara global. Psikolog kemudian menggunakan istilah ini menjelaskan perilaku pengguna media. Media sosial menjadi pemicu utama munculnya perasaan FOMO remaja.</p><p>FOMO tidak memiliki penyebab tunggal dalam kehidupan manusia modern. Lingkungan sosial nyata juga dapat memicu perasaan tersebut individu. Dampak FOMO dapat memengaruhi kesehatan mental secara signifikan berkelanjutan. Pengalaman ini menyebabkan kecemasan kelelahan mental dan gangguan konsentrasi. Pengendalian diri membantu remaja mengurangi dampak negatif FOMO digital.</p>",
   "question": "Ada keterkaitan teks tersebut dengan kehidupan sehari-hari. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
   "rows": [
    {
     "t": "Remaja sering merasa cemas ketika tidak mengetahui aktivitas teman-temannya di media sosial.",
     "a": 0
    },
    {
     "t": "Fenomena FOMO hanya terjadi pada kalangan ahli pemasaran dan psikolog.",
     "a": 1
    },
    {
     "t": "Penggunaan media sosial yang berlebihan dapat memengaruhi kondisi mental remaja.",
     "a": 0
    }
   ],
   "explain": "Ahli pemasaran dan psikolog menjelaskan istilahnya, bukan satu-satunya yang mengalami."
  },
  {
   "n": 13,
   "type": "multi",
   "stimulus": "<p><b>Teks 1 · Mengenal Fenomena Remaja Jompo</b></p><p>Anda mungkin masih asing dengan istilah remaja jompo. Istilah ini muncul di media sosial remaja masa kini. Remaja jompo adalah kondisi kesehatan menurun pada usia muda. Gejalanya meliputi lelah, pegal, sakit pinggang, dan pusing. Tubuh terasa lemas serta menurunkan produktivitas sehari-hari.</p><p>Penyebab remaja jompo terutama perilaku remaja sendiri. Kurangnya aktivitas fisik dan posisi duduk salah memperparah kondisi. Konsumsi <i>junk food</i>, rokok, alkohol, dan anemia ikut memengaruhi kesehatan. Gangguan mental juga meningkatkan risiko kejompoan. Dengan memahami penyebab, remaja bisa mencegah masalah ini.</p><p>Salah satu pencegahan efektif adalah menjalankan Germas secara cerdik. Germas meningkatkan aktivitas fisik dan konsumsi makanan sehat. Membersihkan lingkungan serta cek kesehatan secara rutin juga penting. Pola hidup ini menurunkan risiko penyakit dan meningkatkan produktivitas. WHO menyatakan sehat mencakup fisik, mental, sosial, dan spiritual.</p><p>Remaja bisa membudayakan Germas setiap hari dengan konsisten. Kurangi rebahan, konsumsi buah, sayur, dan rutin periksa kesehatan. Hindari rokok, alkohol, serta makanan manis berlebihan. Akses informasi kesehatan melalui situs resmi WHO dan Kemenkes. Stop mager dan cegah remaja jompo mulai dari diri sendiri sekarang.</p><p><b>Teks 2 · 5 Gaya Hidup Sehat untuk Atasi Gejala ‘Remaja Jompo’</b></p><p>Istilah remaja jompo merujuk pada anak muda yang cepat lelah, nyeri pinggang, dan pegal setelah beraktivitas. Kondisi ini sering dianggap wajar, tetapi berisiko berkembang menjadi penyakit tidak menular (PTM) seperti diabetes, asam urat, dan kolesterol. Data Kemenkes menunjukkan gaya hidup tidak sehat—kurang konsumsi sayur dan buah, jarang olahraga, dan merokok—menjadi penyebab utama meningkatnya PTM pada remaja.</p><p>Tokopedia menyarankan beberapa langkah hidup sehat untuk mencegah gejala ini. Tidur cukup dengan bantuan aromaterapi, seperti lavender atau chamomile, dapat memulihkan energi. Minyak telon dan roll-on membantu menghangatkan tubuh dan meredakan stres ringan. Perbaikan postur, misalnya menggunakan lumbar back support, serta olahraga rutin minimal 150 menit per minggu menjaga kebugaran.</p><p>Asupan gizi seimbang, termasuk protein, karbohidrat, lemak, vitamin, mineral, sayur, buah, dan biji-bijian berserat tinggi, mendukung kesehatan dan imun tubuh. Dengan tidur cukup, olahraga, postur baik, dan nutrisi seimbang, gejala remaja jompo dapat diminimalkan, membentuk generasi muda lebih produktif dan bugar.</p>",
   "question": "Istilah <i>remaja jompo</i> mengacu kepada ...",
   "options": [
    "Kondisi kesehatan menurun pada usia muda",
    "Fenomena yang disebabkan oleh gaya hidup tidak sehat",
    "Anak muda yang sudah terkena penyakit tidak menular (PTM)",
    "Remaja yang mengalami kelelahan, pegal, dan sakit pinggang"
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explain": "Remaja jompo berisiko terkena PTM, belum berarti sudah terkena."
  },
  {
   "n": 14,
   "type": "pg",
   "stimulus": "<p><b>Teks 1 · Mengenal Fenomena Remaja Jompo</b></p><p>Anda mungkin masih asing dengan istilah remaja jompo. Istilah ini muncul di media sosial remaja masa kini. Remaja jompo adalah kondisi kesehatan menurun pada usia muda. Gejalanya meliputi lelah, pegal, sakit pinggang, dan pusing. Tubuh terasa lemas serta menurunkan produktivitas sehari-hari.</p><p>Penyebab remaja jompo terutama perilaku remaja sendiri. Kurangnya aktivitas fisik dan posisi duduk salah memperparah kondisi. Konsumsi <i>junk food</i>, rokok, alkohol, dan anemia ikut memengaruhi kesehatan. Gangguan mental juga meningkatkan risiko kejompoan. Dengan memahami penyebab, remaja bisa mencegah masalah ini.</p><p>Salah satu pencegahan efektif adalah menjalankan Germas secara cerdik. Germas meningkatkan aktivitas fisik dan konsumsi makanan sehat. Membersihkan lingkungan serta cek kesehatan secara rutin juga penting. Pola hidup ini menurunkan risiko penyakit dan meningkatkan produktivitas. WHO menyatakan sehat mencakup fisik, mental, sosial, dan spiritual.</p><p>Remaja bisa membudayakan Germas setiap hari dengan konsisten. Kurangi rebahan, konsumsi buah, sayur, dan rutin periksa kesehatan. Hindari rokok, alkohol, serta makanan manis berlebihan. Akses informasi kesehatan melalui situs resmi WHO dan Kemenkes. Stop mager dan cegah remaja jompo mulai dari diri sendiri sekarang.</p><p><b>Teks 2 · 5 Gaya Hidup Sehat untuk Atasi Gejala ‘Remaja Jompo’</b></p><p>Istilah remaja jompo merujuk pada anak muda yang cepat lelah, nyeri pinggang, dan pegal setelah beraktivitas. Kondisi ini sering dianggap wajar, tetapi berisiko berkembang menjadi penyakit tidak menular (PTM) seperti diabetes, asam urat, dan kolesterol. Data Kemenkes menunjukkan gaya hidup tidak sehat—kurang konsumsi sayur dan buah, jarang olahraga, dan merokok—menjadi penyebab utama meningkatnya PTM pada remaja.</p><p>Tokopedia menyarankan beberapa langkah hidup sehat untuk mencegah gejala ini. Tidur cukup dengan bantuan aromaterapi, seperti lavender atau chamomile, dapat memulihkan energi. Minyak telon dan roll-on membantu menghangatkan tubuh dan meredakan stres ringan. Perbaikan postur, misalnya menggunakan lumbar back support, serta olahraga rutin minimal 150 menit per minggu menjaga kebugaran.</p><p>Asupan gizi seimbang, termasuk protein, karbohidrat, lemak, vitamin, mineral, sayur, buah, dan biji-bijian berserat tinggi, mendukung kesehatan dan imun tubuh. Dengan tidur cukup, olahraga, postur baik, dan nutrisi seimbang, gejala remaja jompo dapat diminimalkan, membentuk generasi muda lebih produktif dan bugar.</p>",
   "question": "Pernyataan yang logis mengenai hubungan nutrisi dan gejala remaja jompo adalah ...",
   "options": [
    "Mengonsumsi <i>junk food</i> rutin meningkatkan energi dan mencegah gejala remaja jompo.",
    "Kekurangan sayur, buah, dan serat dapat menyebabkan sembelit dan tubuh lemas.",
    "Asupan gizi seimbang tidak ada hubungannya dengan kondisi fisik remaja.",
    "Minum air putih dan tidur cukup memperparah gejala remaja jompo."
   ],
   "answer": 1,
   "explain": "Pilihan lain bertentangan dengan kedua teks."
  },
  {
   "n": 15,
   "type": "table",
   "cols": [
    "Benar",
    "Salah"
   ],
   "stimulus": "<p><b>Teks 1 · Mengenal Fenomena Remaja Jompo</b></p><p>Anda mungkin masih asing dengan istilah remaja jompo. Istilah ini muncul di media sosial remaja masa kini. Remaja jompo adalah kondisi kesehatan menurun pada usia muda. Gejalanya meliputi lelah, pegal, sakit pinggang, dan pusing. Tubuh terasa lemas serta menurunkan produktivitas sehari-hari.</p><p>Penyebab remaja jompo terutama perilaku remaja sendiri. Kurangnya aktivitas fisik dan posisi duduk salah memperparah kondisi. Konsumsi <i>junk food</i>, rokok, alkohol, dan anemia ikut memengaruhi kesehatan. Gangguan mental juga meningkatkan risiko kejompoan. Dengan memahami penyebab, remaja bisa mencegah masalah ini.</p><p>Salah satu pencegahan efektif adalah menjalankan Germas secara cerdik. Germas meningkatkan aktivitas fisik dan konsumsi makanan sehat. Membersihkan lingkungan serta cek kesehatan secara rutin juga penting. Pola hidup ini menurunkan risiko penyakit dan meningkatkan produktivitas. WHO menyatakan sehat mencakup fisik, mental, sosial, dan spiritual.</p><p>Remaja bisa membudayakan Germas setiap hari dengan konsisten. Kurangi rebahan, konsumsi buah, sayur, dan rutin periksa kesehatan. Hindari rokok, alkohol, serta makanan manis berlebihan. Akses informasi kesehatan melalui situs resmi WHO dan Kemenkes. Stop mager dan cegah remaja jompo mulai dari diri sendiri sekarang.</p><p><b>Teks 2 · 5 Gaya Hidup Sehat untuk Atasi Gejala ‘Remaja Jompo’</b></p><p>Istilah remaja jompo merujuk pada anak muda yang cepat lelah, nyeri pinggang, dan pegal setelah beraktivitas. Kondisi ini sering dianggap wajar, tetapi berisiko berkembang menjadi penyakit tidak menular (PTM) seperti diabetes, asam urat, dan kolesterol. Data Kemenkes menunjukkan gaya hidup tidak sehat—kurang konsumsi sayur dan buah, jarang olahraga, dan merokok—menjadi penyebab utama meningkatnya PTM pada remaja.</p><p>Tokopedia menyarankan beberapa langkah hidup sehat untuk mencegah gejala ini. Tidur cukup dengan bantuan aromaterapi, seperti lavender atau chamomile, dapat memulihkan energi. Minyak telon dan roll-on membantu menghangatkan tubuh dan meredakan stres ringan. Perbaikan postur, misalnya menggunakan lumbar back support, serta olahraga rutin minimal 150 menit per minggu menjaga kebugaran.</p><p>Asupan gizi seimbang, termasuk protein, karbohidrat, lemak, vitamin, mineral, sayur, buah, dan biji-bijian berserat tinggi, mendukung kesehatan dan imun tubuh. Dengan tidur cukup, olahraga, postur baik, dan nutrisi seimbang, gejala remaja jompo dapat diminimalkan, membentuk generasi muda lebih produktif dan bugar.</p>",
   "question": "Kedua teks tersebut memiliki persamaan. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
   "rows": [
    {
     "t": "Gangguan mental tidak memiliki pengaruh terhadap munculnya gejala remaja jompo.",
     "a": 1
    },
    {
     "t": "Faktor utama munculnya remaja jompo adalah pola hidup tidak sehat, seperti kurang olahraga dan konsumsi <i>junk food</i>.",
     "a": 0
    },
    {
     "t": "Pola hidup sehat, seperti olahraga rutin, tidur cukup, dan konsumsi makanan sehat, dapat mencegah gejala remaja jompo.",
     "a": 0
    }
   ],
   "explain": "Teks 1 menyebut gangguan mental meningkatkan risiko."
  },
  {
   "n": 16,
   "type": "table",
   "cols": [
    "Benar",
    "Salah"
   ],
   "stimulus": "<p><b>Ulasan Buku Nonfiksi</b></p><p>Judul: <i>Mengapa Langit Itu Biru?</i><br>Penulis: Ayu Lestari<br>Penerbit: Pelangi Ilmu<br>Tahun Terbit: 2024</p><p>Buku <i>Mengapa Langit Itu Biru?</i> adalah buku nonfiksi yang menjelaskan tentang fenomena alam secara sederhana. Buku ini membahas pertanyaan-pertanyaan ilmiah yang sering muncul di kehidupan sehari-hari, seperti “Mengapa langit berwarna biru?”, “Bagaimana pelangi terbentuk?”, dan “Kenapa musim berganti?”. Penulis menggunakan bahasa yang mudah dimengerti oleh siswa, serta dilengkapi gambar dan contoh nyata.</p><p>Buku ini terbagi menjadi beberapa bab yang pendek dan fokus pada satu pertanyaan utama di setiap babnya. Setiap penjelasan disertai ilustrasi menarik sehingga siswa tidak mudah bosan. Di akhir setiap bab ada bagian “Tahukah Kamu?” yang memberikan fakta tambahan yang unik dan mengejutkan.</p><p>Bahasanya sederhana sehingga mudah dipahami siswa kelas 7. Selain itu, ilustrasi dan gambar menarik yang membantu mengerti konsep ilmiah. Contoh dari kehidupan sehari-hari sehingga pengetahuan terlihat relevan.</p><p>Beberapa penjelasan masih terasa singkat, sehingga siswa perlu membaca lebih perlahan. Topik hanya fokus pada sejumlah fenomena dasar, belum mencakup ilmu sains yang lebih luas.</p><p>Buku ini sangat membantu siswa memahami sains dengan cara yang menyenangkan. Tulisan yang bersahabat membuat siswa penasaran untuk terus membaca dan bertanya. Buku ini cocok digunakan untuk tugas sekolah maupun untuk menambah wawasan pribadi.</p><p>Secara keseluruhan, Mengapa Langit Itu Biru? adalah buku nonfiksi yang informatif, menyenangkan, dan cocok untuk siswa kelas 7. Buku ini tidak hanya menjawab pertanyaan-pertanyaan ilmiah, tetapi juga mengajak siswa berpikir kritis tentang dunia di sekitar mereka.</p>",
   "question": "Tentukan Benar atau Salah berdasarkan informasi yang tersurat dalam teks.",
   "rows": [
    {
     "t": "Buku <i>Mengapa Langit Itu Biru?</i> ditujukan untuk siswa kelas IX dan membahas berbagai cabang ilmu sains secara luas.",
     "a": 1
    },
    {
     "t": "Setiap bab dalam buku berfokus pada satu pertanyaan utama dan dilengkapi ilustrasi yang membantu pemahaman siswa.",
     "a": 0
    },
    {
     "t": "Di akhir setiap bab terdapat bagian “Tahukah Kamu?” yang memuat fakta tambahan yang unik dan menarik.",
     "a": 0
    }
   ],
   "explain": "Buku ini untuk kelas 7 dan hanya membahas fenomena dasar."
  },
  {
   "n": 17,
   "type": "multi",
   "stimulus": "<p><b>Ulasan Buku Nonfiksi</b></p><p>Judul: <i>Mengapa Langit Itu Biru?</i><br>Penulis: Ayu Lestari<br>Penerbit: Pelangi Ilmu<br>Tahun Terbit: 2024</p><p>Buku <i>Mengapa Langit Itu Biru?</i> adalah buku nonfiksi yang menjelaskan tentang fenomena alam secara sederhana. Buku ini membahas pertanyaan-pertanyaan ilmiah yang sering muncul di kehidupan sehari-hari, seperti “Mengapa langit berwarna biru?”, “Bagaimana pelangi terbentuk?”, dan “Kenapa musim berganti?”. Penulis menggunakan bahasa yang mudah dimengerti oleh siswa, serta dilengkapi gambar dan contoh nyata.</p><p>Buku ini terbagi menjadi beberapa bab yang pendek dan fokus pada satu pertanyaan utama di setiap babnya. Setiap penjelasan disertai ilustrasi menarik sehingga siswa tidak mudah bosan. Di akhir setiap bab ada bagian “Tahukah Kamu?” yang memberikan fakta tambahan yang unik dan mengejutkan.</p><p>Bahasanya sederhana sehingga mudah dipahami siswa kelas 7. Selain itu, ilustrasi dan gambar menarik yang membantu mengerti konsep ilmiah. Contoh dari kehidupan sehari-hari sehingga pengetahuan terlihat relevan.</p><p>Beberapa penjelasan masih terasa singkat, sehingga siswa perlu membaca lebih perlahan. Topik hanya fokus pada sejumlah fenomena dasar, belum mencakup ilmu sains yang lebih luas.</p><p>Buku ini sangat membantu siswa memahami sains dengan cara yang menyenangkan. Tulisan yang bersahabat membuat siswa penasaran untuk terus membaca dan bertanya. Buku ini cocok digunakan untuk tugas sekolah maupun untuk menambah wawasan pribadi.</p><p>Secara keseluruhan, Mengapa Langit Itu Biru? adalah buku nonfiksi yang informatif, menyenangkan, dan cocok untuk siswa kelas 7. Buku ini tidak hanya menjawab pertanyaan-pertanyaan ilmiah, tetapi juga mengajak siswa berpikir kritis tentang dunia di sekitar mereka.</p>",
   "question": "Tentukan pernyataan yang menunjukkan hubungan sebab–akibat yang tepat.",
   "options": [
    "Bahasanya sederhana sehingga siswa kelas 7 lebih mudah memahami penjelasan ilmiah dalam buku.",
    "Topik buku membahas fenomena sains yang sangat luas sehingga siswa dapat mempelajari seluruh cabang ilmu pengetahuan.",
    "Ilustrasi dan gambar menarik sehingga siswa tidak mudah bosan saat membaca setiap bab.",
    "Penjelasan pada setiap bab terlalu panjang sehingga siswa harus membaca secara cepat agar selesai."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Topiknya hanya fenomena dasar dan penjelasannya justru singkat."
  },
  {
   "n": 18,
   "type": "pg",
   "stimulus": "<p><b>Ulasan Buku Nonfiksi</b></p><p>Judul: <i>Mengapa Langit Itu Biru?</i><br>Penulis: Ayu Lestari<br>Penerbit: Pelangi Ilmu<br>Tahun Terbit: 2024</p><p>Buku <i>Mengapa Langit Itu Biru?</i> adalah buku nonfiksi yang menjelaskan tentang fenomena alam secara sederhana. Buku ini membahas pertanyaan-pertanyaan ilmiah yang sering muncul di kehidupan sehari-hari, seperti “Mengapa langit berwarna biru?”, “Bagaimana pelangi terbentuk?”, dan “Kenapa musim berganti?”. Penulis menggunakan bahasa yang mudah dimengerti oleh siswa, serta dilengkapi gambar dan contoh nyata.</p><p>Buku ini terbagi menjadi beberapa bab yang pendek dan fokus pada satu pertanyaan utama di setiap babnya. Setiap penjelasan disertai ilustrasi menarik sehingga siswa tidak mudah bosan. Di akhir setiap bab ada bagian “Tahukah Kamu?” yang memberikan fakta tambahan yang unik dan mengejutkan.</p><p>Bahasanya sederhana sehingga mudah dipahami siswa kelas 7. Selain itu, ilustrasi dan gambar menarik yang membantu mengerti konsep ilmiah. Contoh dari kehidupan sehari-hari sehingga pengetahuan terlihat relevan.</p><p>Beberapa penjelasan masih terasa singkat, sehingga siswa perlu membaca lebih perlahan. Topik hanya fokus pada sejumlah fenomena dasar, belum mencakup ilmu sains yang lebih luas.</p><p>Buku ini sangat membantu siswa memahami sains dengan cara yang menyenangkan. Tulisan yang bersahabat membuat siswa penasaran untuk terus membaca dan bertanya. Buku ini cocok digunakan untuk tugas sekolah maupun untuk menambah wawasan pribadi.</p><p>Secara keseluruhan, Mengapa Langit Itu Biru? adalah buku nonfiksi yang informatif, menyenangkan, dan cocok untuk siswa kelas 7. Buku ini tidak hanya menjawab pertanyaan-pertanyaan ilmiah, tetapi juga mengajak siswa berpikir kritis tentang dunia di sekitar mereka.</p>",
   "question": "Manakah pernyataan yang menunjukkan bahwa unsur-unsur ulasan buku sudah disajikan secara lengkap?",
   "options": [
    "Teks memuat identitas buku, ringkasan isi, kelebihan, kekurangan, tujuan pembaca, serta simpulan penilaian akhir.",
    "Teks hanya menampilkan identitas buku dan kelebihan buku tanpa memberikan penilaian keseluruhan.",
    "Teks berfokus pada ringkasan isi buku tanpa membahas kelebihan atau kekurangannya.",
    "Teks hanya menyoroti pandangan pribadi penulis ulasan tanpa memberikan informasi tentang isi buku."
   ],
   "answer": 0,
   "explain": "Semua unsur itu ada di dalam ulasan."
  },
  {
   "n": 19,
   "type": "pg",
   "stimulus": "<p><b>Pentingnya Membaca Buku Untuk Mencerdasakan Bangsa di Era Digital Saat Ini</b></p><p>Membaca buku adalah cara mengenal dunia. Buku membuka pikiran dan memperluas wawasan. Setiap kata dapat membangkitkan imajinasi kita. Dengan membaca, kita belajar berpikir kritis. Buku menjadi teman belajar yang tak tergantikan.</p><p>Namun, minat membaca anak-anak Indonesia rendah. Gadget dan internet sering lebih menarik perhatian. Lingkungan keluarga juga sangat memengaruhi kebiasaan membaca. Anak-anak tanpa dukungan akan jarang membuka buku. Kebiasaan membaca pun sulit terbentuk dengan mudah.</p><p>Faktor teknologi membuat anak lebih instan. Mereka lebih suka membaca ringkasan online. Padahal, buku memberikan informasi yang lebih lengkap. Internet tidak bisa menggantikan kedalaman buku. Buku tetap penting untuk belajar secara menyeluruh.</p><p>Membaca buku memberikan banyak manfaat penting. Aktivitas ini meningkatkan kreativitas dan daya pikir. Kosa kata juga berkembang melalui membaca rutin. Ruang baca nyaman dan perpustakaan mendukung anak. Dengan kebiasaan ini, literasi dan wawasan akan meningkat.</p>",
   "question": "Bagan yang tepat untuk menggambarkan bagian-bagian teks tersebut adalah ...",
   "options": [
    "Membaca buku → Masalah minat membaca rendah → Dampak minat membaca rendah → Solusi dan upaya",
    "Membaca buku → Dampak minat membaca rendah → Masalah minat membaca rendah → Solusi dan upaya",
    "Masalah minat membaca rendah → Dampak minat membaca rendah → Solusi dan upaya → Membaca buku",
    "Dampak minat membaca rendah → Masalah minat membaca rendah → Solusi dan upaya → Membaca buku"
   ],
   "answer": 0,
   "explain": "Teks dibuka dengan membaca buku, lalu masalah, dampak, dan upaya."
  },
  {
   "n": 20,
   "type": "pg",
   "stimulus": "<p><b>Pentingnya Membaca Buku Untuk Mencerdasakan Bangsa di Era Digital Saat Ini</b></p><p>Membaca buku adalah cara mengenal dunia. Buku membuka pikiran dan memperluas wawasan. Setiap kata dapat membangkitkan imajinasi kita. Dengan membaca, kita belajar berpikir kritis. Buku menjadi teman belajar yang tak tergantikan.</p><p>Namun, minat membaca anak-anak Indonesia rendah. Gadget dan internet sering lebih menarik perhatian. Lingkungan keluarga juga sangat memengaruhi kebiasaan membaca. Anak-anak tanpa dukungan akan jarang membuka buku. Kebiasaan membaca pun sulit terbentuk dengan mudah.</p><p>Faktor teknologi membuat anak lebih instan. Mereka lebih suka membaca ringkasan online. Padahal, buku memberikan informasi yang lebih lengkap. Internet tidak bisa menggantikan kedalaman buku. Buku tetap penting untuk belajar secara menyeluruh.</p><p>Membaca buku memberikan banyak manfaat penting. Aktivitas ini meningkatkan kreativitas dan daya pikir. Kosa kata juga berkembang melalui membaca rutin. Ruang baca nyaman dan perpustakaan mendukung anak. Dengan kebiasaan ini, literasi dan wawasan akan meningkat.</p>",
   "question": "Simpulan yang tepat untuk paragraf 1 dan 2 adalah ...",
   "options": [
    "Internet dapat sepenuhnya menggantikan buku.",
    "Membaca buku penting, tapi anak jarang membaca.",
    "Gadget lebih penting daripada buku untuk pendidikan anak.",
    "Perpustakaan tidak berpengaruh terhadap kebiasaan membaca."
   ],
   "answer": 1,
   "explain": "Paragraf 1 tentang pentingnya membaca, paragraf 2 tentang minat yang rendah."
  },
  {
   "n": 21,
   "type": "multi",
   "stimulus": "<p><b>Pentingnya Membaca Buku Untuk Mencerdasakan Bangsa di Era Digital Saat Ini</b></p><p>Membaca buku adalah cara mengenal dunia. Buku membuka pikiran dan memperluas wawasan. Setiap kata dapat membangkitkan imajinasi kita. Dengan membaca, kita belajar berpikir kritis. Buku menjadi teman belajar yang tak tergantikan.</p><p>Namun, minat membaca anak-anak Indonesia rendah. Gadget dan internet sering lebih menarik perhatian. Lingkungan keluarga juga sangat memengaruhi kebiasaan membaca. Anak-anak tanpa dukungan akan jarang membuka buku. Kebiasaan membaca pun sulit terbentuk dengan mudah.</p><p>Faktor teknologi membuat anak lebih instan. Mereka lebih suka membaca ringkasan online. Padahal, buku memberikan informasi yang lebih lengkap. Internet tidak bisa menggantikan kedalaman buku. Buku tetap penting untuk belajar secara menyeluruh.</p><p>Membaca buku memberikan banyak manfaat penting. Aktivitas ini meningkatkan kreativitas dan daya pikir. Kosa kata juga berkembang melalui membaca rutin. Ruang baca nyaman dan perpustakaan mendukung anak. Dengan kebiasaan ini, literasi dan wawasan akan meningkat.</p>",
   "question": "Jika minat membaca anak-anak tetap rendah, kemungkinan yang akan terjadi adalah ...",
   "options": [
    "Anak hanya membaca ringkasan daring",
    "Anak kurang mampu berpikir kritis",
    "Wawasan dan literasi anak terbatas",
    "Kosakata anak tidak berkembang"
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explain": "Ketiganya kebalikan dari manfaat membaca. Membaca ringkasan daring disebut sebagai kebiasaan, bukan akibat."
  },
  {
   "n": 22,
   "type": "pg",
   "stimulus": "<p><b>Jelmaan Puisi</b><br>Karya Renggi Putrima</p><p>Sedihku menjadi puisi<br>kata per kata menyayat hati<br>bagi yang peduli<br>biasanya singgah, lalu pergi</p><p>Dosa dan doa tidak bercampur<br>aku menatap gulma kental berlafaz syair sajak,<br>sejak dalam rahim ibu tampak bahagia sempurna.</p><p>Aku, kamu, puisi<br>menjelma penyelamat<br>di jalan menemukan Tuhan<br>sebab ada ruh yang tak kelam<br>serta Tuhan yang tidak pernah kejam.</p>",
   "question": "Kalimat <i>Di jalan menemukan Tuhan / sebab ada ruh yang tak kelam</i> menunjukkan latar waktu:",
   "options": [
    "Masa depan ketika penyair sudah damai",
    "Masa kini perjalanan spiritual penyair",
    "Masa lalu saat penyair masih kecil",
    "Waktu yang tidak pasti"
   ],
   "answer": 1,
   "explain": "Larik tersebut menggambarkan perjalanan spiritual yang sedang dijalani."
  },
  {
   "n": 23,
   "type": "multi",
   "stimulus": "<p><b>Jelmaan Puisi</b><br>Karya Renggi Putrima</p><p>Sedihku menjadi puisi<br>kata per kata menyayat hati<br>bagi yang peduli<br>biasanya singgah, lalu pergi</p><p>Dosa dan doa tidak bercampur<br>aku menatap gulma kental berlafaz syair sajak,<br>sejak dalam rahim ibu tampak bahagia sempurna.</p><p>Aku, kamu, puisi<br>menjelma penyelamat<br>di jalan menemukan Tuhan<br>sebab ada ruh yang tak kelam<br>serta Tuhan yang tidak pernah kejam.</p>",
   "question": "Kalimat dalam puisi yang menggambarkan citraan penglihatan adalah ...",
   "options": [
    "sedihku menjadi puisi",
    "kata per kata menyayat hati",
    "aku menatap gulma kental berlafaz syair sajak",
    "sejak dalam rahim ibu tampak bahagia sempurna"
   ],
   "answer": [
    2,
    3
   ],
   "explain": "Kata “menatap” dan “tampak” berkaitan dengan penglihatan."
  },
  {
   "n": 24,
   "type": "table",
   "cols": [
    "Benar",
    "Salah"
   ],
   "stimulus": "<p><b>Jelmaan Puisi</b><br>Karya Renggi Putrima</p><p>Sedihku menjadi puisi<br>kata per kata menyayat hati<br>bagi yang peduli<br>biasanya singgah, lalu pergi</p><p>Dosa dan doa tidak bercampur<br>aku menatap gulma kental berlafaz syair sajak,<br>sejak dalam rahim ibu tampak bahagia sempurna.</p><p>Aku, kamu, puisi<br>menjelma penyelamat<br>di jalan menemukan Tuhan<br>sebab ada ruh yang tak kelam<br>serta Tuhan yang tidak pernah kejam.</p>",
   "question": "Suasana hati dalam puisi terdapat pada pernyataan berikut. Tentukan Benar atau Salah untuk setiap pernyataan berikut.",
   "rows": [
    {
     "t": "Suasana puisi pada bait pertama terasa sedih dan menyayat hati.",
     "a": 0
    },
    {
     "t": "Suasana puisi berganti dari kesedihan menuju pengharapan dan ketenangan.",
     "a": 0
    },
    {
     "t": "Secara keseluruhan, puisi ini menimbulkan suasana gelap dan penuh ketakutan.",
     "a": 1
    }
   ],
   "explain": "Puisi bergerak dari sedih menuju harapan."
  },
  {
   "n": 25,
   "type": "pg",
   "stimulus": "<p><b>Hujan di Atap Seng · Cerpen Eric Budi Santosa</b></p><p>Hujan turun sejak magrib, mengetuk atap seng rumah kecil di ujung gang itu. Suaranya nyaring, seperti ribuan jari mengetuk kaleng, membuat malam terasa lebih panjang dan dingin. Di dalam rumah berdinding tripleks, keluarga kecil itu duduk saling merapat, seolah menukar kehangatan melalui napas masing-masing.</p><p>Di lantai, genangan kecil mulai merambat. Embun air menetes dari lubang-lubang kecil di atap seng yang mulai berkarat. Siti, perempuan berusia tiga puluh lima tahun, bergegas meletakkan ember bekas cat di bawah salah satu tetesan. Bunyi ”tik... tik...” memenuhi ruang sempit itu.</p><p>”Bunyi musik hujan,” bisik Rara, anak perempuan lima tahun, yang memeluk boneka kain berwarna pudar.</p><p>Siti tersenyum payah. ”Iya, musik hujan.”</p><p>Rara menggigil. Udara malam merayap masuk lewat celah-celah dinding. Angin membawa rasa asin dan dingin, bercampur bau tanah basah. Sementara Siti menambahkan kain di bawah pintu agar air tak masuk lebih jauh, suaminya, Wawan, baru pulang lembur dari pabrik garmen. Bajunya menempel di badan, bercampur keringat dan bau mesin jahit.</p><p>”Maaf lama, hujannya deras banget,” ujar Wawan, mengelap rambutnya yang basah.</p><p>Siti hanya mengangguk. Ia sibuk menahan air agar tak mengalir ke tempat tidur tipis di pojok ruang. Ember memenuhi ruangan, menampung tetesan dari berbagai sudut. Rumah itu ibarat kapal kecil yang sedang berjuang menantang badai.</p><p>Rara mengangkat wajah, matanya setengah terpejam. ”Ayah, Rara kedinginan....”</p><p>Wawan duduk di sampingnya, mengangkat tubuh kecil itu ke pangkuan. Ia merogoh jaket lusuh, menyampirkannya di punggung Rara. Wawan memejam sejenak, merasakan tubuh putrinya yang menggigil, seolah sedang menyimpan kesejukan dari luar.</p><p>”Maafin Ayah belum bisa ganti atapnya,” ucapnya pada Siti, pelan.</p><p>Siti tersenyum samar. ”Nggak apa, nanti kita cicil. Yang penting kita bareng.”</p><p>Hujan di luar semakin liar. Gemuruhnya mengguncang seng seperti genderang perang, seolah alam sedang menguji daya tahan mereka. Siti teringat cerita orang-orang di pabrik bahwa hujan bisa jadi berkah, tapi baginya, hujan malam ini seperti ujian baru dalam tumpukan ujian yang sudah tak terhitung.</p>",
   "question": "Bagan alur yang paling tepat untuk menggambarkan urutan peristiwa adalah ...",
   "options": [
    "Malam hujan deras → Wawan pulang lembur → Rara tertidur pulas → Rumah kembali hangat",
    "Atap rumah bocor → Siti dan Rara bermain hujan → Wawan datang → Suasana menjadi ceria",
    "Hujan deras membasahi → Atap rumah bocor → Berupaya menahan air → Rara kedinginan",
    "Rara sakit kehujanan → Wawan membawa Rara → Siti bersih-bersih rumah → Hujan berhenti"
   ],
   "answer": 2,
   "explain": "Hujan turun, atap bocor, air ditahan, lalu Rara kedinginan."
  },
  {
   "n": 26,
   "type": "multi",
   "stimulus": "<p><b>Hujan di Atap Seng · Cerpen Eric Budi Santosa</b></p><p>Hujan turun sejak magrib, mengetuk atap seng rumah kecil di ujung gang itu. Suaranya nyaring, seperti ribuan jari mengetuk kaleng, membuat malam terasa lebih panjang dan dingin. Di dalam rumah berdinding tripleks, keluarga kecil itu duduk saling merapat, seolah menukar kehangatan melalui napas masing-masing.</p><p>Di lantai, genangan kecil mulai merambat. Embun air menetes dari lubang-lubang kecil di atap seng yang mulai berkarat. Siti, perempuan berusia tiga puluh lima tahun, bergegas meletakkan ember bekas cat di bawah salah satu tetesan. Bunyi ”tik... tik...” memenuhi ruang sempit itu.</p><p>”Bunyi musik hujan,” bisik Rara, anak perempuan lima tahun, yang memeluk boneka kain berwarna pudar.</p><p>Siti tersenyum payah. ”Iya, musik hujan.”</p><p>Rara menggigil. Udara malam merayap masuk lewat celah-celah dinding. Angin membawa rasa asin dan dingin, bercampur bau tanah basah. Sementara Siti menambahkan kain di bawah pintu agar air tak masuk lebih jauh, suaminya, Wawan, baru pulang lembur dari pabrik garmen. Bajunya menempel di badan, bercampur keringat dan bau mesin jahit.</p><p>”Maaf lama, hujannya deras banget,” ujar Wawan, mengelap rambutnya yang basah.</p><p>Siti hanya mengangguk. Ia sibuk menahan air agar tak mengalir ke tempat tidur tipis di pojok ruang. Ember memenuhi ruangan, menampung tetesan dari berbagai sudut. Rumah itu ibarat kapal kecil yang sedang berjuang menantang badai.</p><p>Rara mengangkat wajah, matanya setengah terpejam. ”Ayah, Rara kedinginan....”</p><p>Wawan duduk di sampingnya, mengangkat tubuh kecil itu ke pangkuan. Ia merogoh jaket lusuh, menyampirkannya di punggung Rara. Wawan memejam sejenak, merasakan tubuh putrinya yang menggigil, seolah sedang menyimpan kesejukan dari luar.</p><p>”Maafin Ayah belum bisa ganti atapnya,” ucapnya pada Siti, pelan.</p><p>Siti tersenyum samar. ”Nggak apa, nanti kita cicil. Yang penting kita bareng.”</p><p>Hujan di luar semakin liar. Gemuruhnya mengguncang seng seperti genderang perang, seolah alam sedang menguji daya tahan mereka. Siti teringat cerita orang-orang di pabrik bahwa hujan bisa jadi berkah, tapi baginya, hujan malam ini seperti ujian baru dalam tumpukan ujian yang sudah tak terhitung.</p>",
   "question": "Berdasarkan kutipan cerpen tersebut, peristiwa apa yang mungkin terjadi?",
   "options": [
    "Wawan berusaha memperbaiki atap rumah secara bertahap agar keluarganya tidak lagi kedinginan saat hujan turun.",
    "Rara keluar rumah untuk bermain air hujan karena merasa penasaran dengan suara hujan di luar.",
    "Siti dan Wawan mulai menyusun rencana keuangan sederhana agar dapat mencicil perbaikan rumah sedikit demi sedikit.",
    "Keluarga memutuskan meninggalkan rumah dan mencari tempat tinggal baru pada malam itu juga."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Siti mengatakan atapnya akan dicicil bersama."
  },
  {
   "n": 27,
   "type": "table",
   "cols": [
    "Benar",
    "Salah"
   ],
   "stimulus": "<p><b>Hujan di Atap Seng · Cerpen Eric Budi Santosa</b></p><p>Hujan turun sejak magrib, mengetuk atap seng rumah kecil di ujung gang itu. Suaranya nyaring, seperti ribuan jari mengetuk kaleng, membuat malam terasa lebih panjang dan dingin. Di dalam rumah berdinding tripleks, keluarga kecil itu duduk saling merapat, seolah menukar kehangatan melalui napas masing-masing.</p><p>Di lantai, genangan kecil mulai merambat. Embun air menetes dari lubang-lubang kecil di atap seng yang mulai berkarat. Siti, perempuan berusia tiga puluh lima tahun, bergegas meletakkan ember bekas cat di bawah salah satu tetesan. Bunyi ”tik... tik...” memenuhi ruang sempit itu.</p><p>”Bunyi musik hujan,” bisik Rara, anak perempuan lima tahun, yang memeluk boneka kain berwarna pudar.</p><p>Siti tersenyum payah. ”Iya, musik hujan.”</p><p>Rara menggigil. Udara malam merayap masuk lewat celah-celah dinding. Angin membawa rasa asin dan dingin, bercampur bau tanah basah. Sementara Siti menambahkan kain di bawah pintu agar air tak masuk lebih jauh, suaminya, Wawan, baru pulang lembur dari pabrik garmen. Bajunya menempel di badan, bercampur keringat dan bau mesin jahit.</p><p>”Maaf lama, hujannya deras banget,” ujar Wawan, mengelap rambutnya yang basah.</p><p>Siti hanya mengangguk. Ia sibuk menahan air agar tak mengalir ke tempat tidur tipis di pojok ruang. Ember memenuhi ruangan, menampung tetesan dari berbagai sudut. Rumah itu ibarat kapal kecil yang sedang berjuang menantang badai.</p><p>Rara mengangkat wajah, matanya setengah terpejam. ”Ayah, Rara kedinginan....”</p><p>Wawan duduk di sampingnya, mengangkat tubuh kecil itu ke pangkuan. Ia merogoh jaket lusuh, menyampirkannya di punggung Rara. Wawan memejam sejenak, merasakan tubuh putrinya yang menggigil, seolah sedang menyimpan kesejukan dari luar.</p><p>”Maafin Ayah belum bisa ganti atapnya,” ucapnya pada Siti, pelan.</p><p>Siti tersenyum samar. ”Nggak apa, nanti kita cicil. Yang penting kita bareng.”</p><p>Hujan di luar semakin liar. Gemuruhnya mengguncang seng seperti genderang perang, seolah alam sedang menguji daya tahan mereka. Siti teringat cerita orang-orang di pabrik bahwa hujan bisa jadi berkah, tapi baginya, hujan malam ini seperti ujian baru dalam tumpukan ujian yang sudah tak terhitung.</p>",
   "question": "Tentukan Benar atau Salah berdasarkan informasi dalam teks.",
   "rows": [
    {
     "t": "Cerpen tersebut menggambarkan bahwa kebahagiaan keluarga hanya dapat dicapai jika kondisi ekonomi sudah mapan.",
     "a": 1
    },
    {
     "t": "Kepedulian Wawan terhadap Rara menunjukkan bahwa peran orang tua dalam keluarga sangat penting dalam kehidupan sehari-hari.",
     "a": 0
    },
    {
     "t": "Cerita ini mengajarkan bahwa menghadapi masalah bersama lebih baik daripada menyalahkan satu sama lain.",
     "a": 0
    }
   ],
   "explain": "“Yang penting kita bareng” menunjukkan kebersamaan, bukan kemapanan."
  },
  {
   "n": 28,
   "type": "pg",
   "stimulus": "<p><b>Legenda Situ Bagendit</b></p><p>Di sebuah desa subur di Jawa Barat hiduplah seorang janda kaya raya bernama Nyai Bagendit. Setelah suaminya meninggal, ia mewarisi harta yang sangat melimpah. Namun, kekayaan itu justru membuatnya takut kehilangan segalanya dan jatuh miskin. Ketakutan tersebut menjadikannya sosok yang kikir, pelit, dan sombong. Ia tidak pernah mau berbagi, bahkan kepada warga desa yang sangat membutuhkan bantuan.</p><p>Nyai Bagendit sering memamerkan kekayaannya dan meminjamkan uang dengan bunga tinggi. Jika ada warga yang terlambat membayar utang, ia akan mengancam bahkan menyita harta mereka. Para pengawalnya pun terkenal kasar saat menagih utang. Akibat perlakuannya yang kejam dan tidak berperikemanusiaan, Nyai Bagendit dibenci oleh penduduk desa.</p><p>Suatu hari, ketika Nyai Bagendit sedang menghitung emas di halaman rumahnya, datanglah seorang pengemis tua yang kehausan dan meminta seteguk air. Dengan tatapan jijik, Nyai Bagendit mengusirnya dengan kasar. Pengemis itu hanya menunduk dan berkata bahwa Nyai Bagendit akan menyesali perbuatannya. Nyai Bagendit pun tertawa mengejek dan masuk ke dalam rumah.</p><p>Tanpa disadari, pengemis tua itu memiliki kesaktian. Ia menancapkan tongkatnya ke tanah di halaman rumah Nyai Bagendit. Ketika tongkat itu dicabut, air memancar deras dari dalam tanah dan semakin lama semakin meluap. Rumah dan desa perlahan tenggelam.</p><p>Nyai Bagendit panik dan berusaha menyelamatkan emasnya. Ia berteriak meminta tolong, namun warga desa telah menyelamatkan diri. Tak seorang pun menolongnya. Desa yang dahulu makmur pun berubah menjadi lautan air sebagai akibat keserakahan Nyai Bagendit.</p>",
   "question": "Karakter tokoh Nyai Bagendit adalah ...",
   "options": [
    "dermawan dan penyayang",
    "sabar dan rendah hati",
    "kikir dan sombong",
    "bijaksana dan adil"
   ],
   "answer": 2,
   "explain": "Disebut langsung di paragraf pertama."
  },
  {
   "n": 29,
   "type": "multi",
   "stimulus": "<p><b>Legenda Situ Bagendit</b></p><p>Di sebuah desa subur di Jawa Barat hiduplah seorang janda kaya raya bernama Nyai Bagendit. Setelah suaminya meninggal, ia mewarisi harta yang sangat melimpah. Namun, kekayaan itu justru membuatnya takut kehilangan segalanya dan jatuh miskin. Ketakutan tersebut menjadikannya sosok yang kikir, pelit, dan sombong. Ia tidak pernah mau berbagi, bahkan kepada warga desa yang sangat membutuhkan bantuan.</p><p>Nyai Bagendit sering memamerkan kekayaannya dan meminjamkan uang dengan bunga tinggi. Jika ada warga yang terlambat membayar utang, ia akan mengancam bahkan menyita harta mereka. Para pengawalnya pun terkenal kasar saat menagih utang. Akibat perlakuannya yang kejam dan tidak berperikemanusiaan, Nyai Bagendit dibenci oleh penduduk desa.</p><p>Suatu hari, ketika Nyai Bagendit sedang menghitung emas di halaman rumahnya, datanglah seorang pengemis tua yang kehausan dan meminta seteguk air. Dengan tatapan jijik, Nyai Bagendit mengusirnya dengan kasar. Pengemis itu hanya menunduk dan berkata bahwa Nyai Bagendit akan menyesali perbuatannya. Nyai Bagendit pun tertawa mengejek dan masuk ke dalam rumah.</p><p>Tanpa disadari, pengemis tua itu memiliki kesaktian. Ia menancapkan tongkatnya ke tanah di halaman rumah Nyai Bagendit. Ketika tongkat itu dicabut, air memancar deras dari dalam tanah dan semakin lama semakin meluap. Rumah dan desa perlahan tenggelam.</p><p>Nyai Bagendit panik dan berusaha menyelamatkan emasnya. Ia berteriak meminta tolong, namun warga desa telah menyelamatkan diri. Tak seorang pun menolongnya. Desa yang dahulu makmur pun berubah menjadi lautan air sebagai akibat keserakahan Nyai Bagendit.</p>",
   "question": "Latar tempat dalam cerita tersebut adalah ...",
   "options": [
    "Sebuah desa subur di Jawa Barat.",
    "Halaman rumah Nyai Bagendit",
    "Ruang penyimpanan emas",
    "Istana kerajaan"
   ],
   "answer": [
    0,
    1
   ],
   "explain": "Hanya desa dan halaman rumah yang disebut."
  },
  {
   "n": 30,
   "type": "table",
   "cols": [
    "Benar",
    "Salah"
   ],
   "stimulus": "<p><b>Legenda Situ Bagendit</b></p><p>Di sebuah desa subur di Jawa Barat hiduplah seorang janda kaya raya bernama Nyai Bagendit. Setelah suaminya meninggal, ia mewarisi harta yang sangat melimpah. Namun, kekayaan itu justru membuatnya takut kehilangan segalanya dan jatuh miskin. Ketakutan tersebut menjadikannya sosok yang kikir, pelit, dan sombong. Ia tidak pernah mau berbagi, bahkan kepada warga desa yang sangat membutuhkan bantuan.</p><p>Nyai Bagendit sering memamerkan kekayaannya dan meminjamkan uang dengan bunga tinggi. Jika ada warga yang terlambat membayar utang, ia akan mengancam bahkan menyita harta mereka. Para pengawalnya pun terkenal kasar saat menagih utang. Akibat perlakuannya yang kejam dan tidak berperikemanusiaan, Nyai Bagendit dibenci oleh penduduk desa.</p><p>Suatu hari, ketika Nyai Bagendit sedang menghitung emas di halaman rumahnya, datanglah seorang pengemis tua yang kehausan dan meminta seteguk air. Dengan tatapan jijik, Nyai Bagendit mengusirnya dengan kasar. Pengemis itu hanya menunduk dan berkata bahwa Nyai Bagendit akan menyesali perbuatannya. Nyai Bagendit pun tertawa mengejek dan masuk ke dalam rumah.</p><p>Tanpa disadari, pengemis tua itu memiliki kesaktian. Ia menancapkan tongkatnya ke tanah di halaman rumah Nyai Bagendit. Ketika tongkat itu dicabut, air memancar deras dari dalam tanah dan semakin lama semakin meluap. Rumah dan desa perlahan tenggelam.</p><p>Nyai Bagendit panik dan berusaha menyelamatkan emasnya. Ia berteriak meminta tolong, namun warga desa telah menyelamatkan diri. Tak seorang pun menolongnya. Desa yang dahulu makmur pun berubah menjadi lautan air sebagai akibat keserakahan Nyai Bagendit.</p>",
   "question": "Hal-hal apa sajakah yang sesuai dengan tema dongeng tersebut?",
   "rows": [
    {
     "t": "Tema cerita tercermin dari perubahan desa yang awalnya makmur menjadi tenggelam akibat sifat tokoh utama.",
     "a": 0
    },
    {
     "t": "Karakter pengemis tua tidak berkaitan dengan tema cerita karena hanya berperan sebagai tokoh tambahan.",
     "a": 1
    },
    {
     "t": "Peristiwa banjir yang menenggelamkan desa sesuai dengan tema cerita sebagai hukuman atas perilaku sombong dan tidak peduli terhadap sesama.",
     "a": 0
    }
   ],
   "explain": "Pengemis tua justru memicu hukuman atas keserakahan."
  }
 ]
}
];

window.SOAL_TKA = SOAL_TKA;

// --- QR literasi & numerasi ---
SOAL_TKA.push(
{
 "id": "tka-qr-lit",
 "nama": "Latihan Literasi SMP",
 "subject": "ind",
 "tanggal": "Januari 2027",
 "asal": "QR4 Soal Literasi SMP/MTs",
 "catatan": "Soal uraian tidak dimasukkan karena tidak bisa dinilai otomatis.",
 "soal": [
  {
   "n": 1,
   "type": "pg",
   "stimulus": "<p><b>Mengenang 9 Tahun Kepergian Steve Jobs</b></p><p>Jakarta, Nusantaratv.com - Meninggalnya Steve Jobs pada 5 Oktober 2011 menimbulkan gelombang kejut yang dahsyat di seluruh dunia. Belum pernah terjadi sebelumnya, meninggalnya seorang CEO memengaruhi banyak orang di seluruh dunia begitu kuatnya.</p><p>Di luar karakternya yang terkenal sebagai seorang tiran, Steve Jobs memiliki citra positif sebagai seorang visioner yang bukan saja menghadirkan produk-produk yang mengubah arah dunia, tetapi juga memberikan solusi pada banyak bidang yang terdampak oleh laju teknologi secara elegan.</p><p>Orang mengasosiasikannya dengan iPhone dan iPod yang mereka bawa setiap hari, dengan MacBook dan iMac yang membantu mereka menyelesaikan pekerjaan dan memberikan cakrawala baru dalam kehidupan sehari-hari.</p><p>Microsoft, musuh abadi Apple, ikut mengumumkan pernyataan turut berdukacita. Sementara Barack Obama berujar, “Steve Jobs sebagai salah seorang inovator terbaik Amerika yang cukup berani untuk ‘berpikir berbeda’, cukup yakin bahwa dia dapat mengubah dunia, dan cukup berbakat untuk mewujudkannya.”</p><p>Salah seorang sahabat dekat Steve Jobs mengatakan bahwa rasa percaya diri dan pola pikir pendiri Apple itu telah menyebabkan penyakitnya tidak bisa disembuhkan.</p><p>Salah seorang wakil presiden Apple bernama Avie Tevania yang bekerja sama dengan Jobs sejak 1997 bercerita bahwa sahabatnya itu mempunyai “reality distortion field”, kelainan yang justru membuatnya bisa membantu orang lain untuk meraih sesuatu yang mustahil.</p><p>“Reality distortion field” merupakan sebuah istilah yang pertama kali diperkenalkan oleh Budd Terrible, seorang pakar piranti lunak Apple, untuk menjelaskan karisma yang dimiliki Jobs. Ia bersama Jobs mengembangkan piranti lunak Macintosh, produk yang menjadi pioner komputer modern.</p><p>Hal yang sama yang kemudian mendorong Jobs untuk menolak cara pengobatan konvensional atas penyakit kanker yang dia derita ketika penyakit itu masih berada pada tahap awal. Sebaliknya, dia memutuskan untuk mencari pengobatan alternatif dengan terapi dan menjaga pola makan.</p><p>“Steve bukan orang biasa dan ketika dia harus menyembuhkan penyakitnya dia sangat senang menggunakan metode pengobatan alternatif. Saya kira dia sangat yakin dengan cara yang tidak biasa dia bisa menyembuhkan dirinya sendiri,” cerita Avie.</p><p>Jobs meninggal pada 5 Oktober 2011, pada usia 56, setelah delapan tahun bergulat dengan penyakit kanker pankreas. Jenis kanker pankreas yang dia derita adalah insulinoma, yang berbeda dengan jenis kanker lainnya karena masih bisa disembuhkan khususnya melalui cara operasi. Dokter merekomendasikannya untuk menjalani operasi, tetapi Jobs ngotot untuk menjalani pengobatan alternatif. Jobs baru mau menjalani operasi pada 2004. Namun, ketika itu kankernya telah menjalar luas ke organ yang lain.</p>",
   "question": "Kematian Steve Jobs menimbulkan gelombang kejut bagi masyarakat dunia. Hal tersebut disebabkan oleh …",
   "options": [
    "Steve Jobs merupakan musuh Bill Gates, pendiri Microsoft.",
    "Steve Jobs seorang visioner yang mendirikan perusahaan teknologi besar.",
    "Steve Jobs merupakan warga Amerika yang berteman baik dengan Barack Obama.",
    "Steve Jobs merupakan inovator Amerika yang menderita penyakit kanker."
   ],
   "answer": 1,
   "explain": "Teks menggambarkan Jobs sebagai visioner yang produknya mengubah arah dunia."
  },
  {
   "n": 2,
   "type": "table",
   "stimulus": "<p><b>Mengenang 9 Tahun Kepergian Steve Jobs</b></p><p>Jakarta, Nusantaratv.com - Meninggalnya Steve Jobs pada 5 Oktober 2011 menimbulkan gelombang kejut yang dahsyat di seluruh dunia. Belum pernah terjadi sebelumnya, meninggalnya seorang CEO memengaruhi banyak orang di seluruh dunia begitu kuatnya.</p><p>Di luar karakternya yang terkenal sebagai seorang tiran, Steve Jobs memiliki citra positif sebagai seorang visioner yang bukan saja menghadirkan produk-produk yang mengubah arah dunia, tetapi juga memberikan solusi pada banyak bidang yang terdampak oleh laju teknologi secara elegan.</p><p>Orang mengasosiasikannya dengan iPhone dan iPod yang mereka bawa setiap hari, dengan MacBook dan iMac yang membantu mereka menyelesaikan pekerjaan dan memberikan cakrawala baru dalam kehidupan sehari-hari.</p><p>Microsoft, musuh abadi Apple, ikut mengumumkan pernyataan turut berdukacita. Sementara Barack Obama berujar, “Steve Jobs sebagai salah seorang inovator terbaik Amerika yang cukup berani untuk ‘berpikir berbeda’, cukup yakin bahwa dia dapat mengubah dunia, dan cukup berbakat untuk mewujudkannya.”</p><p>Salah seorang sahabat dekat Steve Jobs mengatakan bahwa rasa percaya diri dan pola pikir pendiri Apple itu telah menyebabkan penyakitnya tidak bisa disembuhkan.</p><p>Salah seorang wakil presiden Apple bernama Avie Tevania yang bekerja sama dengan Jobs sejak 1997 bercerita bahwa sahabatnya itu mempunyai “reality distortion field”, kelainan yang justru membuatnya bisa membantu orang lain untuk meraih sesuatu yang mustahil.</p><p>“Reality distortion field” merupakan sebuah istilah yang pertama kali diperkenalkan oleh Budd Terrible, seorang pakar piranti lunak Apple, untuk menjelaskan karisma yang dimiliki Jobs. Ia bersama Jobs mengembangkan piranti lunak Macintosh, produk yang menjadi pioner komputer modern.</p><p>Hal yang sama yang kemudian mendorong Jobs untuk menolak cara pengobatan konvensional atas penyakit kanker yang dia derita ketika penyakit itu masih berada pada tahap awal. Sebaliknya, dia memutuskan untuk mencari pengobatan alternatif dengan terapi dan menjaga pola makan.</p><p>“Steve bukan orang biasa dan ketika dia harus menyembuhkan penyakitnya dia sangat senang menggunakan metode pengobatan alternatif. Saya kira dia sangat yakin dengan cara yang tidak biasa dia bisa menyembuhkan dirinya sendiri,” cerita Avie.</p><p>Jobs meninggal pada 5 Oktober 2011, pada usia 56, setelah delapan tahun bergulat dengan penyakit kanker pankreas. Jenis kanker pankreas yang dia derita adalah insulinoma, yang berbeda dengan jenis kanker lainnya karena masih bisa disembuhkan khususnya melalui cara operasi. Dokter merekomendasikannya untuk menjalani operasi, tetapi Jobs ngotot untuk menjalani pengobatan alternatif. Jobs baru mau menjalani operasi pada 2004. Namun, ketika itu kankernya telah menjalar luas ke organ yang lain.</p>",
   "question": "Menurut teks tersebut, Steve Jobs layak disebut sebagai …",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Pencipta komputer",
     "a": 1
    },
    {
     "t": "Penyintas kanker",
     "a": 1
    },
    {
     "t": "Penemu teknologi",
     "a": 0
    }
   ],
   "explain": "Jobs mengembangkan produk teknologi, tetapi bukan pencipta komputer. Ia meninggal karena kanker, jadi bukan penyintas."
  },
  {
   "n": 3,
   "type": "pg",
   "stimulus": "<p><b>Mengenang 9 Tahun Kepergian Steve Jobs</b></p><p>Jakarta, Nusantaratv.com - Meninggalnya Steve Jobs pada 5 Oktober 2011 menimbulkan gelombang kejut yang dahsyat di seluruh dunia. Belum pernah terjadi sebelumnya, meninggalnya seorang CEO memengaruhi banyak orang di seluruh dunia begitu kuatnya.</p><p>Di luar karakternya yang terkenal sebagai seorang tiran, Steve Jobs memiliki citra positif sebagai seorang visioner yang bukan saja menghadirkan produk-produk yang mengubah arah dunia, tetapi juga memberikan solusi pada banyak bidang yang terdampak oleh laju teknologi secara elegan.</p><p>Orang mengasosiasikannya dengan iPhone dan iPod yang mereka bawa setiap hari, dengan MacBook dan iMac yang membantu mereka menyelesaikan pekerjaan dan memberikan cakrawala baru dalam kehidupan sehari-hari.</p><p>Microsoft, musuh abadi Apple, ikut mengumumkan pernyataan turut berdukacita. Sementara Barack Obama berujar, “Steve Jobs sebagai salah seorang inovator terbaik Amerika yang cukup berani untuk ‘berpikir berbeda’, cukup yakin bahwa dia dapat mengubah dunia, dan cukup berbakat untuk mewujudkannya.”</p><p>Salah seorang sahabat dekat Steve Jobs mengatakan bahwa rasa percaya diri dan pola pikir pendiri Apple itu telah menyebabkan penyakitnya tidak bisa disembuhkan.</p><p>Salah seorang wakil presiden Apple bernama Avie Tevania yang bekerja sama dengan Jobs sejak 1997 bercerita bahwa sahabatnya itu mempunyai “reality distortion field”, kelainan yang justru membuatnya bisa membantu orang lain untuk meraih sesuatu yang mustahil.</p><p>“Reality distortion field” merupakan sebuah istilah yang pertama kali diperkenalkan oleh Budd Terrible, seorang pakar piranti lunak Apple, untuk menjelaskan karisma yang dimiliki Jobs. Ia bersama Jobs mengembangkan piranti lunak Macintosh, produk yang menjadi pioner komputer modern.</p><p>Hal yang sama yang kemudian mendorong Jobs untuk menolak cara pengobatan konvensional atas penyakit kanker yang dia derita ketika penyakit itu masih berada pada tahap awal. Sebaliknya, dia memutuskan untuk mencari pengobatan alternatif dengan terapi dan menjaga pola makan.</p><p>“Steve bukan orang biasa dan ketika dia harus menyembuhkan penyakitnya dia sangat senang menggunakan metode pengobatan alternatif. Saya kira dia sangat yakin dengan cara yang tidak biasa dia bisa menyembuhkan dirinya sendiri,” cerita Avie.</p><p>Jobs meninggal pada 5 Oktober 2011, pada usia 56, setelah delapan tahun bergulat dengan penyakit kanker pankreas. Jenis kanker pankreas yang dia derita adalah insulinoma, yang berbeda dengan jenis kanker lainnya karena masih bisa disembuhkan khususnya melalui cara operasi. Dokter merekomendasikannya untuk menjalani operasi, tetapi Jobs ngotot untuk menjalani pengobatan alternatif. Jobs baru mau menjalani operasi pada 2004. Namun, ketika itu kankernya telah menjalar luas ke organ yang lain.</p>",
   "question": "Kondisi sosial budaya yang digambarkan dalam teks tersebut memberikan gambaran tentang …",
   "options": [
    "kemajuan teknologi",
    "kemunduran sistem kesehatan",
    "berkembangnya pengobatan alternatif",
    "banyaknya permasalahan di bidang teknologi"
   ],
   "answer": 0,
   "explain": "Ide pokok teks berkisar pada inovasi dan laju teknologi."
  },
  {
   "n": 4,
   "type": "pg",
   "stimulus": "<p><b>Keuntungan Bisnis Tanaman Porang: Potensi Ekspor Hingga Rp11,31 M</b></p><p>Tanaman porang tengah populer dibicarakan masyarakat, lantaran kisah sukses petaninya yang berhasil menjadi miliarder karena bisnis ekspor umbi-umbian ini. Porang atau dikenal juga dengan nama iles-iles adalah tanaman umbi-umbian dari spesies Amorphophallus muelleri. Porang adalah tanaman yang toleran dengan naungan hingga 60%. Porang dapat tumbuh pada jenis tanah apa saja di ketinggian 0 sampai 700 mdpl. Bahkan, sifat tanaman tersebut memungkinkan dibudidayakan di lahan hutan di bawah naungan tegakan tanaman lain. Bibitnya biasa diambil dari potongan umbi batang maupun umbi yang telah memiliki titik tumbuh atau umbi katak (bubil) yang ditanam secara langsung.</p><p>Porang memiliki banyak manfaat, di antaranya digunakan untuk bahan baku tepung, kosmetik, penjernih air, juga untuk pembuatan lem dan “jelly” yang beberapa tahun terakhir kerap diekspor ke negeri Jepang. Umbi porang banyak mengandung glucomannan berbentuk tepung. Glucomannan merupakan serat alami yang larut dalam air, biasa digunakan sebagai aditif makanan sebagai emulsifier dan pengental. Bahkan, dapat digunakan sebagai bahan pembuatan lem ramah lingkungan dan pembuatan komponen pesawat terbang, demikian dilansir laman resmi Kementerian Pertanian.</p><p>Dikutip dari Pertanian.go.id, tanaman porang memiliki nilai strategis untuk dikembangkan karena mempunyai peluang yang cukup besar untuk diekspor. Catatan Badan Karantina Pertanian menyebutkan ekspor porang pada tahun 2018 tercatat sebanyak 254 ton, dengan nilai ekspor yang mencapai Rp11,31 miliar ke negara Jepang, Tiongkok, Vietnam, Australia, dan sebagainya.</p><p>“Harga porang bisa mencapai Rp2.500/kg. Satu umbinya mencapai berat 4 kilogram,” ujar Gubernur Jawa Timur Khofifah Indar Parawansa saat mengunjungi pembudi daya porang di wilayah Nganjuk. Ia menambahkan bahwa dalam hitungan normal 100 pohon Porang bisa menghasilkan Rp1 juta.</p><p>Untuk luasan 1 hektare, menurutnya, bisa ditanam sebanyak 6.000 bibit sehingga bisa menghasilkan 24 ton/hektare, yakni dengan penghitungan 6.000 dikalikan 4 kilogram.</p><p>“Dengan demikian, dalam hitungan kasar, jika satu hektare bisa menghasilkan 24 ton, dan dikalikan dengan harga Rp2.500/kilogram, kurang lebih bisa menghasilkan Rp60 juta,” katanya. Umbi porang saat ini masih banyak yang berasal dari hutan dan belum banyak dibudidayakan.</p>",
   "question": "“Dikutip dari Pertanian.go.id, tanaman porang memiliki nilai strategis untuk dikembangkan karena mempunyai peluang yang cukup besar untuk diekspor.” Apa yang dimaksud dengan kata “strategis” pada kalimat tersebut?",
   "options": [
    "Berkaitan dengan perekonomian",
    "Berhubungan dengan siasat",
    "Berkaitan dengan keuntungan",
    "Berkaitan dengan penggunaan sumber daya"
   ],
   "answer": 2,
   "explain": "Konteks kalimatnya tentang peluang ekspor, yaitu keuntungan."
  },
  {
   "n": 5,
   "type": "multi",
   "stimulus": "<p><b>Keuntungan Bisnis Tanaman Porang: Potensi Ekspor Hingga Rp11,31 M</b></p><p>Tanaman porang tengah populer dibicarakan masyarakat, lantaran kisah sukses petaninya yang berhasil menjadi miliarder karena bisnis ekspor umbi-umbian ini. Porang atau dikenal juga dengan nama iles-iles adalah tanaman umbi-umbian dari spesies Amorphophallus muelleri. Porang adalah tanaman yang toleran dengan naungan hingga 60%. Porang dapat tumbuh pada jenis tanah apa saja di ketinggian 0 sampai 700 mdpl. Bahkan, sifat tanaman tersebut memungkinkan dibudidayakan di lahan hutan di bawah naungan tegakan tanaman lain. Bibitnya biasa diambil dari potongan umbi batang maupun umbi yang telah memiliki titik tumbuh atau umbi katak (bubil) yang ditanam secara langsung.</p><p>Porang memiliki banyak manfaat, di antaranya digunakan untuk bahan baku tepung, kosmetik, penjernih air, juga untuk pembuatan lem dan “jelly” yang beberapa tahun terakhir kerap diekspor ke negeri Jepang. Umbi porang banyak mengandung glucomannan berbentuk tepung. Glucomannan merupakan serat alami yang larut dalam air, biasa digunakan sebagai aditif makanan sebagai emulsifier dan pengental. Bahkan, dapat digunakan sebagai bahan pembuatan lem ramah lingkungan dan pembuatan komponen pesawat terbang, demikian dilansir laman resmi Kementerian Pertanian.</p><p>Dikutip dari Pertanian.go.id, tanaman porang memiliki nilai strategis untuk dikembangkan karena mempunyai peluang yang cukup besar untuk diekspor. Catatan Badan Karantina Pertanian menyebutkan ekspor porang pada tahun 2018 tercatat sebanyak 254 ton, dengan nilai ekspor yang mencapai Rp11,31 miliar ke negara Jepang, Tiongkok, Vietnam, Australia, dan sebagainya.</p><p>“Harga porang bisa mencapai Rp2.500/kg. Satu umbinya mencapai berat 4 kilogram,” ujar Gubernur Jawa Timur Khofifah Indar Parawansa saat mengunjungi pembudi daya porang di wilayah Nganjuk. Ia menambahkan bahwa dalam hitungan normal 100 pohon Porang bisa menghasilkan Rp1 juta.</p><p>Untuk luasan 1 hektare, menurutnya, bisa ditanam sebanyak 6.000 bibit sehingga bisa menghasilkan 24 ton/hektare, yakni dengan penghitungan 6.000 dikalikan 4 kilogram.</p><p>“Dengan demikian, dalam hitungan kasar, jika satu hektare bisa menghasilkan 24 ton, dan dikalikan dengan harga Rp2.500/kilogram, kurang lebih bisa menghasilkan Rp60 juta,” katanya. Umbi porang saat ini masih banyak yang berasal dari hutan dan belum banyak dibudidayakan.</p>",
   "question": "Dari teks tersebut, kita bisa memahami bahwa …",
   "options": [
    "Tanaman porang memiliki daya jual yang baik.",
    "Bertani porang dapat mengubah nasib petani menjadi lebih baik.",
    "Porang merupakan tanaman yang diimpor dari negara lain.",
    "Porang memiliki manfaat yang dibutuhkan oleh negara lain.",
    "Tanaman porang di Indonesia belum berkembang seperti di negara lain."
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explain": "Porang bernilai jual tinggi, ada petani yang sukses, dan diekspor (bukan diimpor)."
  },
  {
   "n": 6,
   "type": "multi",
   "stimulus": "<p><b>Keuntungan Bisnis Tanaman Porang: Potensi Ekspor Hingga Rp11,31 M</b></p><p>Tanaman porang tengah populer dibicarakan masyarakat, lantaran kisah sukses petaninya yang berhasil menjadi miliarder karena bisnis ekspor umbi-umbian ini. Porang atau dikenal juga dengan nama iles-iles adalah tanaman umbi-umbian dari spesies Amorphophallus muelleri. Porang adalah tanaman yang toleran dengan naungan hingga 60%. Porang dapat tumbuh pada jenis tanah apa saja di ketinggian 0 sampai 700 mdpl. Bahkan, sifat tanaman tersebut memungkinkan dibudidayakan di lahan hutan di bawah naungan tegakan tanaman lain. Bibitnya biasa diambil dari potongan umbi batang maupun umbi yang telah memiliki titik tumbuh atau umbi katak (bubil) yang ditanam secara langsung.</p><p>Porang memiliki banyak manfaat, di antaranya digunakan untuk bahan baku tepung, kosmetik, penjernih air, juga untuk pembuatan lem dan “jelly” yang beberapa tahun terakhir kerap diekspor ke negeri Jepang. Umbi porang banyak mengandung glucomannan berbentuk tepung. Glucomannan merupakan serat alami yang larut dalam air, biasa digunakan sebagai aditif makanan sebagai emulsifier dan pengental. Bahkan, dapat digunakan sebagai bahan pembuatan lem ramah lingkungan dan pembuatan komponen pesawat terbang, demikian dilansir laman resmi Kementerian Pertanian.</p><p>Dikutip dari Pertanian.go.id, tanaman porang memiliki nilai strategis untuk dikembangkan karena mempunyai peluang yang cukup besar untuk diekspor. Catatan Badan Karantina Pertanian menyebutkan ekspor porang pada tahun 2018 tercatat sebanyak 254 ton, dengan nilai ekspor yang mencapai Rp11,31 miliar ke negara Jepang, Tiongkok, Vietnam, Australia, dan sebagainya.</p><p>“Harga porang bisa mencapai Rp2.500/kg. Satu umbinya mencapai berat 4 kilogram,” ujar Gubernur Jawa Timur Khofifah Indar Parawansa saat mengunjungi pembudi daya porang di wilayah Nganjuk. Ia menambahkan bahwa dalam hitungan normal 100 pohon Porang bisa menghasilkan Rp1 juta.</p><p>Untuk luasan 1 hektare, menurutnya, bisa ditanam sebanyak 6.000 bibit sehingga bisa menghasilkan 24 ton/hektare, yakni dengan penghitungan 6.000 dikalikan 4 kilogram.</p><p>“Dengan demikian, dalam hitungan kasar, jika satu hektare bisa menghasilkan 24 ton, dan dikalikan dengan harga Rp2.500/kilogram, kurang lebih bisa menghasilkan Rp60 juta,” katanya. Umbi porang saat ini masih banyak yang berasal dari hutan dan belum banyak dibudidayakan.</p>",
   "question": "Bagaimana Anda memperkirakan masa depan budi daya porang?",
   "options": [
    "Budi daya porang akan berkembang karena porang memiliki harga jual yang sangat mahal.",
    "Harga porang akan semakin menurun karena semakin banyak yang membudidayakannya.",
    "Petani umbi-umbian akan tertarik untuk membudidayakan porang.",
    "Banyak warga yang merambah hutan untuk mendapatkan porang.",
    "Petani porang akan mendapatkan keuntungan ratusan juta rupiah dari hasil panen porang."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Teks menyebut hasil 1 hektare kira-kira Rp60 juta, jadi “ratusan juta” tidak didukung teks. (Kunci buku ikut mencentang pernyataan itu.)"
  },
  {
   "n": 7,
   "type": "pg",
   "stimulus": "<p>Menurut WHO, penggunaan masker merupakan bagian dari rangkaian komprehensif langkah pencegahan dan pengendalian yang dapat membatasi penyebaran penyakit-penyakit virus saluran pernapasan tertentu, termasuk COVID-19. Masker dapat digunakan, baik untuk melindungi orang yang sehat maupun untuk mengendalikan sumber penularan dari orang yang sakit. Tujuan pemakaian masker adalah mencegah pemakai yang terinfeksi menyebarkan virus kepada orang lain (pengendalian sumber) dan/atau memberikan perlindungan kepada pemakai yang sehat terhadap infeksi (pencegahan).</p><a href=\"soal/qr-literasi/masker.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/masker.png\" alt=\"Poster tingkat penularan dengan dan tanpa masker\" loading=\"lazy\"></a>",
   "question": "Kalimat mana yang bisa mewakili keseluruhan isi poster tersebut?",
   "options": [
    "Penggunaan masker bagi yang sakit lebih penting daripada yang sehat.",
    "Penularan di Indonesia mencapai 5% karena yang menggunakan masker hanya orang sakit saja.",
    "Pemerintah harus menyediakan masker lebih banyak agar dapat digunakan oleh orang sakit ataupun orang sehat.",
    "Penggunaan masker, baik untuk penderita COVID-19 maupun orang sehat, dapat menurunkan risiko penularan menjadi 1,5%."
   ],
   "answer": 3,
   "explain": "Kesimpulan di bagian bawah poster: pakai masker menurunkan risiko tertular menjadi 1,5%."
  },
  {
   "n": 8,
   "type": "pg",
   "stimulus": "<a href=\"soal/qr-literasi/poster-masker.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/poster-masker.png\" alt=\"Poster Pakai Masker Bukan Hanya untuk yang Sakit Saja\" loading=\"lazy\"></a>",
   "question": "Mengapa di bagian atas poster ini terdapat logo Kementerian Kesehatan RI dan Gerakan Masyarakat Hidup Sehat (GERMAS)?",
   "options": [
    "Agar pembaca bisa meyakini cara memakai masker yang baik sesuai dengan ketentuan (standar) dari Kemenkes RI.",
    "Aksi GERMAS yang menjadi program pemerintah harus disosialisasikan kepada masyarakat.",
    "Memperlihatkan kekuatan ide dari Kemenkes RI dan GERMAS dalam memberikan informasi kepada masyarakat tentang kesehatan.",
    "Karena poster tersebut merupakan produk resmi yang dikeluarkan oleh Kemenkes RI melalui program GERMAS."
   ],
   "answer": 3,
   "explain": "Logo menunjukkan siapa penerbit resmi poster."
  },
  {
   "n": 9,
   "type": "pg",
   "stimulus": "<a href=\"soal/qr-literasi/dua-poster.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/dua-poster.png\" alt=\"Poster 1 Jaga Jarak dan Poster 2 Pakai Masker\" loading=\"lazy\"></a>",
   "question": "Apa hubungan antara Poster 1 tentang jaga jarak dan Poster 2 tentang pakai masker?",
   "options": [
    "Poster 2 mengulangi informasi yang ada di Poster 1.",
    "Poster 1 merupakan bagian yang tidak terpisahkan dari informasi di Poster 2.",
    "Poster 2 adalah kesimpulan dari informasi yang ada di Poster 1.",
    "Poster 1 menjelaskan secara terperinci informasi dalam Poster 2."
   ],
   "answer": 1,
   "explain": "Jaga jarak adalah salah satu cara pencegahan yang juga disebut di Poster 2."
  },
  {
   "n": 10,
   "type": "pg",
   "stimulus": "<p><b>Infografik 1</b></p><a href=\"soal/qr-literasi/tips-imun.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/tips-imun.png\" alt=\"Tips jaga daya tahan tubuh dari virus corona\" loading=\"lazy\"></a><p><b>Infografik 2</b></p><a href=\"soal/qr-literasi/buah-sayur.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/buah-sayur.png\" alt=\"Manfaat konsumsi buah dan sayur\" loading=\"lazy\"></a>",
   "question": "Fakta: “Tubuh memerlukan nutrisi serat sekitar 30 g per hari dari sayur dan buah-buahan.” Pernyataan yang sesuai dengan fakta tersebut jika dikaitkan dengan isi infografik adalah …",
   "options": [
    "Buah dan sayur yang kaya vitamin C membantu meningkatkan kekebalan tubuh.",
    "Serat yang terkandung dalam buah dan sayur dapat menurunkan kolesterol, membuat cepat kenyang, dan melancarkan pencernaan.",
    "Konsumsi buah, sayur, dan suplemen tambahan lainnya.",
    "Hindari dehidrasi karena virus lebih mudah menyerang bila daya tahan tubuh menurun karena kurang cairan."
   ],
   "answer": 1,
   "explain": "Faktanya tentang serat, jadi yang dibahas adalah manfaat serat."
  },
  {
   "n": 11,
   "type": "multi",
   "stimulus": "<p><b>Infografik 1</b></p><a href=\"soal/qr-literasi/tips-imun.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/tips-imun.png\" alt=\"Tips jaga daya tahan tubuh dari virus corona\" loading=\"lazy\"></a><p><b>Infografik 2</b></p><a href=\"soal/qr-literasi/buah-sayur.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/buah-sayur.png\" alt=\"Manfaat konsumsi buah dan sayur\" loading=\"lazy\"></a>",
   "question": "“Tak harus selalu meminum susu, buah dan sayur seperti bayam, lobak, alpukat, dan jeruk juga menjadi sumber kalsium yang baik.” Simpulan yang tepat adalah …",
   "options": [
    "Sumber kalsium hanya didapatkan dari susu.",
    "Buah dan sayur merupakan sumber kalsium yang sangat baik.",
    "Kesehatan tulang dan gigi menunjang imunitas tubuh.",
    "Keseimbangan sumber kalsium dari susu serta buah dan sayur."
   ],
   "answer": [
    1,
    3
   ],
   "explain": "Kalsium bisa didapat dari buah dan sayur, tidak hanya dari susu."
  },
  {
   "n": 12,
   "type": "pg",
   "stimulus": "<a href=\"soal/qr-literasi/vaksin.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/vaksin.png\" alt=\"Daftar prioritas penerima vaksin COVID-19\" loading=\"lazy\"></a><p>Vaksin virus Corona diperkirakan dapat didistribusikan dan disuntikkan ke masyarakat mulai Januari 2021 mendatang. Hingga akhir 2021, pemerintah menargetkan ada 102 juta orang yang menjalani vaksinasi (disampaikan Airlangga Hartarto, 28/9/2020).</p><p>Vaksinasi akan dilakukan dalam lima tahap. Tahap pertama direncanakan pada Januari, dilanjutkan tahap selanjutnya sepanjang 2021. Pemerintah membagi penerima prioritas ke dalam enam kelompok.</p>",
   "question": "Jika orang-orang yang kontak erat dengan pasien COVID-19 sudah selesai diberi vaksin, kelompok yang akan divaksin berikutnya adalah …",
   "options": [
    "petugas pelayanan publik",
    "tenaga pendidik",
    "masyarakat umum",
    "Aparatur Sipil Negara (ASN)"
   ],
   "answer": 0,
   "explain": "Kelompok kedua adalah kontak erat; kelompok ketiga petugas pelayanan publik."
  },
  {
   "n": 13,
   "type": "table",
   "stimulus": "<p>Berbagai produk makanan instan dan sajian restoran sering kali membuat kita terbuai. Bagaimanapun, bahan makanan segar lebih sehat. Bahan makanan segar tidak melewati proses rantai olahan yang panjang serta sistem pengawetan yang memungkinkan terjadinya pengurangan nutrisi yang terkandung. Sebuah studi menguji 20 orang untuk memakan hanya makanan berbahan segar selama 3 hari. Hasilnya, urine mereka mengandung 2/3 BPA dan 55% DEHP lebih rendah. BPA dan DEHP adalah bahan kimia yang bisa menyebabkan risiko kanker. Keduanya biasanya terkandung dalam wadah plastik yang sering digunakan oleh produk makanan instan.</p><p>Kita dapat memulai hidup sehat dengan mengganti apa yang disajikan di piring kita, yaitu dengan memilih bahan makanan segar untuk makanan sehari-hari untuk hidup lebih lama, lebih sehat, dan lebih baik. Bagaimana dengan Anda?</p><p>Apa lagi keuntungan makan makanan berbahan segar? Simak infografik berikut ini.</p><a href=\"soal/qr-literasi/makanan-segar.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/makanan-segar.png\" alt=\"Keuntungan makanan berbahan segar\" loading=\"lazy\"></a>",
   "question": "Tandai Benar jika pernyataan sesuai dengan isi teks, Salah jika tidak sesuai.",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Seseorang yang mengonsumsi makanan berbahan segar lebih aman terhadap risiko kanker.",
     "a": 0
    },
    {
     "t": "Proses pengawetan makanan instan yang benar tidak dapat mengurangi nutrisi di dalamnya.",
     "a": 1
    },
    {
     "t": "Bahan kimia penyebab kanker sering terdapat dalam wadah plastik produk makanan instan.",
     "a": 0
    },
    {
     "t": "Kebiasaan mengonsumsi produk makanan instan dan sajian restoran dapat menyebabkan kanker.",
     "a": 0
    }
   ],
   "explain": "Teks menyatakan pengawetan memungkinkan berkurangnya nutrisi; tiga pernyataan lain didukung teks."
  },
  {
   "n": 14,
   "type": "pg",
   "stimulus": "<p><b>Lembar Kerja Siswa Berbasis Video</b></p><p>COVID-19 adalah penyakit menular yang disebabkan oleh jenis coronavirus baru yang sebelumnya tidak dikenal dan pertama kali terjadi wabah di Wuhan, Tiongkok pada bulan Desember 2019. Semenjak masuknya wabah COVID-19 ke Indonesia, pemerintah mengeluarkan kebijakan agar masyarakat membatasi diri untuk tidak keluar rumah atau berinteraksi dengan banyak orang sebagai langkah pencegahan penyebaran virus.</p><p>Banyak masyarakat yang mengalami dampak dari kebijakan tersebut, salah satunya adalah orang-orang di dunia pendidikan. Menanggapi kebijakan pemerintah, Menteri Pendidikan dan Kebudayaan, Nadiem Makarim mengeluarkan Surat Edaran Nomor 4 Tahun 2020 tentang Pelaksanaan Kebijakan Pendidikan dalam Masa Darurat Penyebaran COVID-19. Salah satu kebijakannya yaitu pemberlakuan pembelajaran jarak jauh untuk memberikan pengalaman belajar yang bermakna bagi peserta didik.</p><p>Hal ini tentu menjadi tugas baru bagi seluruh lembaga pendidikan dan tenaga pendidik yang belum ada persiapan sebelumnya. Beberapa pendidik dituntut untuk merancang sebuah pembelajaran bermakna dengan memanfaatkan teknologi informasi agar pembelajaran tetap berjalan dengan efektif tanpa bertatap muka secara langsung. Salah satu inisiatif yang dilakukan penulis adalah membuat lembar kerja siswa (LKS) berbasis video yang dibuat dengan menyesuaikan teknologi informasi yang ada.</p><p>Bagaimana bentuk dari LKS berbasis video itu? LKS berbasis video ini dibuat menggunakan bantuan aplikasi Sparkol Videoscribe yang mampu menggabungkan animasi, gambar, tulisan, dan suara menjadi video. Sebagai langkah awal, penulis langsung mengujicobakan media pembelajaran ini pada materi fungsi kelas 10 SMA. Kompetensi inti, dasar, dan indikator pencapaiannya pun telah tercantum di LKS berbasis video tersebut, lengkap dengan berbagai kegiatan yang mengonstruksi pengetahuan siswa.</p><p>Setelah menyusun LKS ke dalam bentuk video, LKS diunggah ke salah satu media sosial yang mudah untuk diakses, yaitu YouTube. Jawaban dari setiap kegiatan di LKS kemudian diunggah ke Google Form yang sudah disiapkan oleh penulis. Selain praktis, Google Form memudahkan guru untuk mengarsipkan dan mengoreksi jawaban siswa. Penulis kemudian mengimplementasikan media pembelajaran ini terhadap beberapa siswa kelas X sebagai subjek.</p><p>Hasilnya, seluruh subjek mengakui bahwa pengemasan LKS berbasis video ini menarik untuk ditonton dan memudahkan mereka dalam menguasai materi. LKS berbasis video ini juga dikatakan cocok dan efektif digunakan untuk pembelajaran jarak jauh dalam menghadapi wabah COVID-19. Bahkan, seluruh subjek menyatakan bahwa pembelajaran ini dapat dijadikan usulan agar digunakan oleh guru dan sekolah mereka masing-masing. Namun, masih terdapat kekurangan yang menjadi kritik dari beberapa subjek, yaitu durasi pemberian materi yang terlalu cepat. Kekurangan itu tentu dapat diperbaiki dengan mengatur ulang durasi saat penyusunan video.</p>",
   "question": "Alasan LKS berbasis video ini dibuat menggunakan bantuan aplikasi Sparkol Videoscribe adalah …",
   "options": [
    "aplikasi tersebut mudah dipelajari",
    "aplikasi bebas atau tidak berbayar",
    "mampu membuat konten yang atraktif",
    "mudah menggabungkan animasi, gambar, tulisan, dan suara menjadi video"
   ],
   "answer": 3,
   "explain": "Disebut di paragraf tentang bentuk LKS."
  },
  {
   "n": 15,
   "type": "pg",
   "stimulus": "<p><b>Lembar Kerja Siswa Berbasis Video</b></p><p>COVID-19 adalah penyakit menular yang disebabkan oleh jenis coronavirus baru yang sebelumnya tidak dikenal dan pertama kali terjadi wabah di Wuhan, Tiongkok pada bulan Desember 2019. Semenjak masuknya wabah COVID-19 ke Indonesia, pemerintah mengeluarkan kebijakan agar masyarakat membatasi diri untuk tidak keluar rumah atau berinteraksi dengan banyak orang sebagai langkah pencegahan penyebaran virus.</p><p>Banyak masyarakat yang mengalami dampak dari kebijakan tersebut, salah satunya adalah orang-orang di dunia pendidikan. Menanggapi kebijakan pemerintah, Menteri Pendidikan dan Kebudayaan, Nadiem Makarim mengeluarkan Surat Edaran Nomor 4 Tahun 2020 tentang Pelaksanaan Kebijakan Pendidikan dalam Masa Darurat Penyebaran COVID-19. Salah satu kebijakannya yaitu pemberlakuan pembelajaran jarak jauh untuk memberikan pengalaman belajar yang bermakna bagi peserta didik.</p><p>Hal ini tentu menjadi tugas baru bagi seluruh lembaga pendidikan dan tenaga pendidik yang belum ada persiapan sebelumnya. Beberapa pendidik dituntut untuk merancang sebuah pembelajaran bermakna dengan memanfaatkan teknologi informasi agar pembelajaran tetap berjalan dengan efektif tanpa bertatap muka secara langsung. Salah satu inisiatif yang dilakukan penulis adalah membuat lembar kerja siswa (LKS) berbasis video yang dibuat dengan menyesuaikan teknologi informasi yang ada.</p><p>Bagaimana bentuk dari LKS berbasis video itu? LKS berbasis video ini dibuat menggunakan bantuan aplikasi Sparkol Videoscribe yang mampu menggabungkan animasi, gambar, tulisan, dan suara menjadi video. Sebagai langkah awal, penulis langsung mengujicobakan media pembelajaran ini pada materi fungsi kelas 10 SMA. Kompetensi inti, dasar, dan indikator pencapaiannya pun telah tercantum di LKS berbasis video tersebut, lengkap dengan berbagai kegiatan yang mengonstruksi pengetahuan siswa.</p><p>Setelah menyusun LKS ke dalam bentuk video, LKS diunggah ke salah satu media sosial yang mudah untuk diakses, yaitu YouTube. Jawaban dari setiap kegiatan di LKS kemudian diunggah ke Google Form yang sudah disiapkan oleh penulis. Selain praktis, Google Form memudahkan guru untuk mengarsipkan dan mengoreksi jawaban siswa. Penulis kemudian mengimplementasikan media pembelajaran ini terhadap beberapa siswa kelas X sebagai subjek.</p><p>Hasilnya, seluruh subjek mengakui bahwa pengemasan LKS berbasis video ini menarik untuk ditonton dan memudahkan mereka dalam menguasai materi. LKS berbasis video ini juga dikatakan cocok dan efektif digunakan untuk pembelajaran jarak jauh dalam menghadapi wabah COVID-19. Bahkan, seluruh subjek menyatakan bahwa pembelajaran ini dapat dijadikan usulan agar digunakan oleh guru dan sekolah mereka masing-masing. Namun, masih terdapat kekurangan yang menjadi kritik dari beberapa subjek, yaitu durasi pemberian materi yang terlalu cepat. Kekurangan itu tentu dapat diperbaiki dengan mengatur ulang durasi saat penyusunan video.</p>",
   "question": "Apa yang mendorong guru berinovasi menggunakan LKS berbasis video tersebut?",
   "options": [
    "Pemanfaatan teknologi informasi dalam pembelajaran jarak jauh",
    "Kurangnya minat belajar siswa ketika pembelajaran jarak jauh",
    "Guru harus kreatif dalam pembelajaran jarak jauh",
    "Pemberlakuan pembelajaran jarak jauh oleh Menteri Pendidikan dan Kebudayaan, Nadiem Makarim"
   ],
   "answer": 0,
   "explain": "Pendidik dituntut memanfaatkan teknologi informasi agar pembelajaran tetap efektif."
  },
  {
   "n": 16,
   "type": "pg",
   "stimulus": "<p><b>Lembar Kerja Siswa Berbasis Video</b></p><p>COVID-19 adalah penyakit menular yang disebabkan oleh jenis coronavirus baru yang sebelumnya tidak dikenal dan pertama kali terjadi wabah di Wuhan, Tiongkok pada bulan Desember 2019. Semenjak masuknya wabah COVID-19 ke Indonesia, pemerintah mengeluarkan kebijakan agar masyarakat membatasi diri untuk tidak keluar rumah atau berinteraksi dengan banyak orang sebagai langkah pencegahan penyebaran virus.</p><p>Banyak masyarakat yang mengalami dampak dari kebijakan tersebut, salah satunya adalah orang-orang di dunia pendidikan. Menanggapi kebijakan pemerintah, Menteri Pendidikan dan Kebudayaan, Nadiem Makarim mengeluarkan Surat Edaran Nomor 4 Tahun 2020 tentang Pelaksanaan Kebijakan Pendidikan dalam Masa Darurat Penyebaran COVID-19. Salah satu kebijakannya yaitu pemberlakuan pembelajaran jarak jauh untuk memberikan pengalaman belajar yang bermakna bagi peserta didik.</p><p>Hal ini tentu menjadi tugas baru bagi seluruh lembaga pendidikan dan tenaga pendidik yang belum ada persiapan sebelumnya. Beberapa pendidik dituntut untuk merancang sebuah pembelajaran bermakna dengan memanfaatkan teknologi informasi agar pembelajaran tetap berjalan dengan efektif tanpa bertatap muka secara langsung. Salah satu inisiatif yang dilakukan penulis adalah membuat lembar kerja siswa (LKS) berbasis video yang dibuat dengan menyesuaikan teknologi informasi yang ada.</p><p>Bagaimana bentuk dari LKS berbasis video itu? LKS berbasis video ini dibuat menggunakan bantuan aplikasi Sparkol Videoscribe yang mampu menggabungkan animasi, gambar, tulisan, dan suara menjadi video. Sebagai langkah awal, penulis langsung mengujicobakan media pembelajaran ini pada materi fungsi kelas 10 SMA. Kompetensi inti, dasar, dan indikator pencapaiannya pun telah tercantum di LKS berbasis video tersebut, lengkap dengan berbagai kegiatan yang mengonstruksi pengetahuan siswa.</p><p>Setelah menyusun LKS ke dalam bentuk video, LKS diunggah ke salah satu media sosial yang mudah untuk diakses, yaitu YouTube. Jawaban dari setiap kegiatan di LKS kemudian diunggah ke Google Form yang sudah disiapkan oleh penulis. Selain praktis, Google Form memudahkan guru untuk mengarsipkan dan mengoreksi jawaban siswa. Penulis kemudian mengimplementasikan media pembelajaran ini terhadap beberapa siswa kelas X sebagai subjek.</p><p>Hasilnya, seluruh subjek mengakui bahwa pengemasan LKS berbasis video ini menarik untuk ditonton dan memudahkan mereka dalam menguasai materi. LKS berbasis video ini juga dikatakan cocok dan efektif digunakan untuk pembelajaran jarak jauh dalam menghadapi wabah COVID-19. Bahkan, seluruh subjek menyatakan bahwa pembelajaran ini dapat dijadikan usulan agar digunakan oleh guru dan sekolah mereka masing-masing. Namun, masih terdapat kekurangan yang menjadi kritik dari beberapa subjek, yaitu durasi pemberian materi yang terlalu cepat. Kekurangan itu tentu dapat diperbaiki dengan mengatur ulang durasi saat penyusunan video.</p>",
   "question": "Apa yang menjadi kekurangan uji coba LKS berbasis video tersebut?",
   "options": [
    "Durasi pemberian materi yang terlalu cepat.",
    "Pengaturan durasi pembuatan video",
    "Susah diakses untuk diunduh ke gawai atau laptop",
    "Animasinya kurang interaktif"
   ],
   "answer": 0,
   "explain": "Disebut di paragraf terakhir."
  },
  {
   "n": 17,
   "type": "pg",
   "stimulus": "<p><b>Lembar Kerja Siswa Berbasis Video</b></p><p>COVID-19 adalah penyakit menular yang disebabkan oleh jenis coronavirus baru yang sebelumnya tidak dikenal dan pertama kali terjadi wabah di Wuhan, Tiongkok pada bulan Desember 2019. Semenjak masuknya wabah COVID-19 ke Indonesia, pemerintah mengeluarkan kebijakan agar masyarakat membatasi diri untuk tidak keluar rumah atau berinteraksi dengan banyak orang sebagai langkah pencegahan penyebaran virus.</p><p>Banyak masyarakat yang mengalami dampak dari kebijakan tersebut, salah satunya adalah orang-orang di dunia pendidikan. Menanggapi kebijakan pemerintah, Menteri Pendidikan dan Kebudayaan, Nadiem Makarim mengeluarkan Surat Edaran Nomor 4 Tahun 2020 tentang Pelaksanaan Kebijakan Pendidikan dalam Masa Darurat Penyebaran COVID-19. Salah satu kebijakannya yaitu pemberlakuan pembelajaran jarak jauh untuk memberikan pengalaman belajar yang bermakna bagi peserta didik.</p><p>Hal ini tentu menjadi tugas baru bagi seluruh lembaga pendidikan dan tenaga pendidik yang belum ada persiapan sebelumnya. Beberapa pendidik dituntut untuk merancang sebuah pembelajaran bermakna dengan memanfaatkan teknologi informasi agar pembelajaran tetap berjalan dengan efektif tanpa bertatap muka secara langsung. Salah satu inisiatif yang dilakukan penulis adalah membuat lembar kerja siswa (LKS) berbasis video yang dibuat dengan menyesuaikan teknologi informasi yang ada.</p><p>Bagaimana bentuk dari LKS berbasis video itu? LKS berbasis video ini dibuat menggunakan bantuan aplikasi Sparkol Videoscribe yang mampu menggabungkan animasi, gambar, tulisan, dan suara menjadi video. Sebagai langkah awal, penulis langsung mengujicobakan media pembelajaran ini pada materi fungsi kelas 10 SMA. Kompetensi inti, dasar, dan indikator pencapaiannya pun telah tercantum di LKS berbasis video tersebut, lengkap dengan berbagai kegiatan yang mengonstruksi pengetahuan siswa.</p><p>Setelah menyusun LKS ke dalam bentuk video, LKS diunggah ke salah satu media sosial yang mudah untuk diakses, yaitu YouTube. Jawaban dari setiap kegiatan di LKS kemudian diunggah ke Google Form yang sudah disiapkan oleh penulis. Selain praktis, Google Form memudahkan guru untuk mengarsipkan dan mengoreksi jawaban siswa. Penulis kemudian mengimplementasikan media pembelajaran ini terhadap beberapa siswa kelas X sebagai subjek.</p><p>Hasilnya, seluruh subjek mengakui bahwa pengemasan LKS berbasis video ini menarik untuk ditonton dan memudahkan mereka dalam menguasai materi. LKS berbasis video ini juga dikatakan cocok dan efektif digunakan untuk pembelajaran jarak jauh dalam menghadapi wabah COVID-19. Bahkan, seluruh subjek menyatakan bahwa pembelajaran ini dapat dijadikan usulan agar digunakan oleh guru dan sekolah mereka masing-masing. Namun, masih terdapat kekurangan yang menjadi kritik dari beberapa subjek, yaitu durasi pemberian materi yang terlalu cepat. Kekurangan itu tentu dapat diperbaiki dengan mengatur ulang durasi saat penyusunan video.</p>",
   "question": "“LKS berbasis video ini juga dikatakan cocok dan efektif digunakan untuk pembelajaran jarak jauh.” Agar lebih meyakinkan guru lain, apa yang perlu ditambahkan penulis?",
   "options": [
    "Bukti keefektifan LKS berbasis video dalam pembelajaran jarak jauh dalam infografik",
    "Data pembelajaran jarak jauh di era pandemi COVID-19",
    "Sistem pembelajaran jarak jauh yang digunakan",
    "Media lain yang digunakan dalam pembelajaran jarak jauh"
   ],
   "answer": 0,
   "explain": "Klaim “efektif” perlu didukung bukti keefektifan."
  },
  {
   "n": 18,
   "type": "multi",
   "stimulus": "<a href=\"soal/qr-literasi/bencana.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/bencana.png\" alt=\"Infografik Bencana Indonesia 2020\" loading=\"lazy\"></a>",
   "question": "Pendapat yang tepat mengenai kualitas data pada infografik tersebut adalah …",
   "options": [
    "Informasi tersebut tersaji secara lengkap.",
    "Relevansi informasi dipertanyakan sebagai sumber di tahun 2020.",
    "Penjelasan dari BNPB tentang total bencana di Indonesia sepanjang tahun 2020 sebanyak 1.557.",
    "Data yang tepat disajikan untuk memperlihatkan dampak bencana alam, kerusakan, dan bencana nonalam COVID-19 periode 1 Januari–1 Juli 2020."
   ],
   "answer": [
    0,
    3
   ],
   "explain": "1.557 adalah data sampai 1 Juli, bukan sepanjang tahun 2020."
  },
  {
   "n": 19,
   "type": "table",
   "stimulus": "<p><b>Menumbuhkan Kecerdasan Literasi dalam Keluarga sejak Dini</b></p><p>Di era majunya teknologi digital dan akses internet yang makin meluas, arus informasi tidak dapat lagi dibendung. Banyak orang yang kewalahan membedakan informasi atau berita yang benar dan yang hoaks. Lebih memprihatinkan lagi, banyak orang terpapar dan teperdaya oleh informasi atau berita yang menyesatkan.</p><p>Persekusi, fitnah, hingga ancaman persatuan dan kesatuan bangsa menjadi dampak buruk dari kegagalan menyaring informasi atau berita tersebut. Intinya, penyebaran informasi atau berita hoaks telah menimbulkan berbagai keresahan di tengah-tengah masyarakat.</p><p>Bisa Anda bayangkan, berdasarkan data yang dirilis oleh Kementerian Komunikasi dan</p><p>Informasi (kominfo) pada bulan Maret 2019 lalu, ada 771 hoaks yang telah diidentifikasi sepanjang Agustus 2018 hingga Februari 2019. Dari sejumlah hoaks tersebut, ada sebanyak 181 konten terkait isu politik, menyusul isu kesehatan sebanyak 126, isu pemerintahan sebanyak 119, fitnah terhadap individu tertentu sebanyak 110, isu terkait kejahatan 59, isu tentang agama 50, isu internasional 21, isu penipuan dan perdagangan masing-masing 19 konten, dan isu pendidikan sebanyak 3 konten.</p><p>Mengerikan, bukan? Hoaks itu pun terus berkembang menjelang pemilu dan pascapemilu. Bahkan hingga saat ini, tidak ada hentinya informasi atau berita hoaks yang bertebaran di media sosial yang kita gunakan setiap hari.</p><p>Sesungguhnya ini tanggung jawab siapa?</p><p>Tentu tanggung jawab kita bersama. Bukan semata pemerintah yang harus proaktif dalam menangkalnya dengan berbagai regulasi dan penindakan. Peran masyarakat pun tidak kalah penting. Masyarakat harus membangun sikap kritis dan selektif terhadap informasi atau berita.</p><p>Kecerdasan literasi adalah salah satu sarana yang dapat digunakan untuk membangun sikap kritis dan selektif tersebut. Dengan kecerdasan itu, diharapkan setiap orang dapat menjadi lebih skeptis, tidak mudah percaya tanpa pembuktian, tidak mudah “sharing” informasi atau berita di media sosial tanpa menyaringnya terlebih dahulu.</p><p>Kira-kira bagaimanakah cara yang efektif membangun kecerdasan literasi tersebut?</p><p>Sejatinya, sikap demikian harus mulai ditumbuhkan di tengah-tengah keluarga. Artinya, keluarga harus menjadi garda terdepan untuk membuat anggota keluarga menjadi orang yang peduli dan melek literasi. Keluarga harus hadir di tengah maraknya hoaks akibat kemajuan teknologi digital serta makin luasnya akses internet. Kita tidak perlu menyalahkan dan menyesali kemajuan teknologi digital dan makin maraknya akses internet. Teknologi tentu sangat berguna jika dimanfaatkan demi kemajuan dan kebaikan. Ibarat pisau dapur, bisa saja digunakan untuk melukai orang atau mengiris bawang.</p><p>Tergantung motif dan pilihan penggunanya. Begitu pula dengan teknologi digital dan kemudahan akses internet, yang ternyata dapat berdampak buruk bagi yang tidak memiliki prinsip dan pemahaman yang baik akan keberadaannya. Padahal, kehadirannya seharusnya menjadi sesuatu yang dapat menguntungkan.</p><p>Keluarga berperan sebagai tempat terjadinya sosialisasi primer, tempat seorang anak pertama kali mendapatkan pendidikan, nilai dan norma, serta kebiasaan-kebiasaan baik. Oleh karena itu, ketika anak akan terjun di dunia masyarakat, ia siap mengambil keputusan dan tindakan yang tepat. Sebab melalui didikan dalam keluarga, setidaknya seorang anak tahu hal yang baik, benar, dan berguna bagi dirinya sendiri maupun yang bermanfaat bagi sesama.</p><p>Sesungguhnya, dalam hal ini ada banyak nilai-nilai yang perlu ditanamkan kepada anak di dalam keluarga. Pertama, dalam diri anak harus ditanamkan prinsip yang kuat, bahwa berbohong, fitnah, dan memutarbalikkan fakta adalah bentuk penyimpangan yang serius. Untuk itu, perlu didikan dan pembiasaan yang benar sedini mungkin untuk menolak dan merasakan tidak nyaman ketika melakukan tindakan penyimpangan yang demikian.</p><p>Menurut hemat penulis, menanamkan budaya literasi dalam keluarga tentu bukan perkara mudah. Mengapa? Pada dasarnya anak adalah sosok yang meniru atau mudah dipengaruhi oleh lingkungannya. Dengan demikian, orang tua harus hadir untuk memberikan panutan. Orang tua harus menjadi seorang yang rajin membaca. Demikian pula dengan suasana rumah yang harus dikondisikan menjadi rumah yang bersahabat dengan dunia baca.</p><p>Kedua, menanamkan semangat menghargai setiap orang yang ada di sekitarnya, serta sikap toleransi dan menerima keberadaan (baik kelebihan maupun kekurangan) orang lain. Dengan demikian, seorang anak tidak mudah untuk menghina ataupun menjelek-jelekkan orang lain.</p><p>Ketiga, dalam keluarga harus ditumbuhkan sikap kritis dan selektif, seperti yang sudah disampaikan terdahulu. Seorang anak harus diajarkan sikap skeptis sebagai dasar dari ilmu pengetahuan agar tidak mudah percaya tanpa adanya bukti. Dalam rangka menumbuhkan sikap skeptis, keluarga harus terbiasa dengan budaya literasi.</p><p>Bagaimana cara agar anak senang membaca dan mencintai pengetahuan. Apalagi di era sekarang, tantangan orang tua pun semakin berat. Materi bacaan bukan lagi hanya ada di dalam buku cetak. Saat ini orang-orang sudah lebih mudah memperoleh buku digital. Permasalahannya, bagaimana orang tua dapat memantau kalau seorang anak benar-benar sedang membaca buku digital di gawainya? Kalaupun anak membaca buku digital, betapa besarnya godaan untuk dapat berkonsentrasi membaca buku digital pada sebuah gawai.</p><p>Intinya, tetaplah pada pola pendampingan dan pola asuh yang baik dan benar. Tingkatkan diskusi dari hati ke hati tentang setiap bahan bacaan yang telah disepakati. Dengan begitu, kegiatan membaca akan jauh lebih baik dan terkontrol.</p><p>Orang tua pun harus terus beradaptasi dengan kebutuhan anak. Setidaknya, orang tua belajar mengikuti perkembangan literasi. Dengan demikian, dalam setiap tindak tanduk literasi yang dihadapi seorang anak tetap terpantau dan pada koridor yang benar.</p><p>Akhir kata, mari kita menumbuhkan kecerdasan berliterasi di tengah-tengah keluarga. Lakukan sejak dini sehingga ketika anak terjun ke lingkungan masyarakat, ia tetap memiliki prinsip dan pegangan. Anak pun terhindar dari berbagai hoaks yang berkembang di media sosial. Salam literasi.</p><p>Sumber: https://www.viva.co.id/vstory/lainnya-vstory/1179614 -menumbuhkan-kecerdasan-literasi-dalam-keluarga-sejak-dini</p><p><b>Alasan:</b><br>A. Ilustrasi menggambarkan kegiatan membaca buku sebagai salah satu kegiatan berliterasi.<br>B. Ilustrasi seharusnya menggambarkan anak yang bermain game di gawai, bukan membaca buku.<br>C. Ilustrasi menggambarkan anak memilih buku cetak, padahal isi teks menjelaskan literasi digital.</p>",
   "question": "Adakah kesesuaian antara ilustrasi (anak memilih buku cetak) dengan isi teks? Pilih alasan untuk tiap penilaian.",
   "cols": [
    "A",
    "B",
    "C"
   ],
   "rows": [
    {
     "t": "Ilustrasi kurang bersesuaian dengan isi teks.",
     "a": 2
    },
    {
     "t": "Ilustrasi sudah sesuai isi teks.",
     "a": 0
    }
   ],
   "explain": "Kurang sesuai → C. Sudah sesuai → A."
  },
  {
   "n": 20,
   "type": "table",
   "stimulus": "<p><b>Pentingnya Peran Orang Tua dalam Mendampingi Anak Belajar di Rumah</b></p><a href=\"soal/qr-literasi/5-tips.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-literasi/5-tips.png\" alt=\"5 tips mendampingi anak belajar jarak jauh\" loading=\"lazy\"></a><p>Era adaptasi kebiasaan normal seperti saat ini banyak membawa perubahan termasuk dalam hal pendidikan. Untuk memprioritaskan kesehatan dan keselamatan siswa, pendidik, tenaga kependidikan, keluarga, dan masyarakat, pemerintah dalam hal ini Kementerian Pendidikan dan Kebudayaan, Kementerian Agama, Kementerian Kesehatan, dan Kementerian Dalam Negeri mengeluarkan Surat Keputusan Bersama tanggal 15 Juni 2020 lalu mengenai pembelajaran di tahun ajaran 2020/2021 di masa pandemi, yang salah satunya mengatur pembatasan pembelajaran tatap muka.</p><p>“Saya ingin sampaikan tentu antara daerah tertentu dengan daerah yang lain perlakuan untuk memperhatikan pendidikan anak-anak itu tidak sama. Perlakuan untuk proses pembelajaran itu tidak sama. Di tengah kita sudah beberapa bulan harus menjalankan pendidikan pembelajaran melalui online saja,” papar Widodo Muktiyo, Direktur Jenderal Informasi dan Komunikasi Publik, dalam webinar bertajuk ‘Peran Keluarga dan Masyarakat untuk Mewujudkan Indonesia Layak Anak di Era Adaptasi Kebiasaan Baru’.</p><p>“Ini menjadi bagian tantangan semua pemimpin di daerah atau di pusat untuk menjalankan kecermatan memilih kebijakan terhadap pembelajaran ini,” tambahnya. Kondisi ini tentunya mengharuskan para orang tua dan keluarga untuk menyesuaikan cara pengasuhan anak terutama dalam proses belajar. Tidak semua keluarga siap dalam menerapkan kegiatan belajar dari rumah. Banyak tantangan yang harus dihadapi orang tua dan keluarga di era adaptasi kebiasaan baru ini, seperti perubahan rutinitas yang signifikan, kesulitan interaksi, kesulitan psikososial dan ekonomi, manajemen emosi dan energi, ketidakpastian masa depan, serta adaptasi terhadap teknologi.</p><p>Peran aktif orang tua dan keluarga dalam pendidikan dan pengasuhan anak, terlebih di masa pandemi sangatlah penting, apalagi saat ini</p><p>peran guru dan institusi pendidikan lebih terbatas ruang geraknya.</p><p>“Kita harus pandai memerankan fungsi orang tua, khususnya bapak dan ibu yang sekarang ini banyak di rumah. Termasuk bagaimana mendampingi anak-anak kita ini yang istilahnya literasi digital,” kata Widodo Muktiyo.</p><p>Deputi Bidang Tumbuh Kembang Anak, KemenPPPA Lenny N. Rosalin yang juga menjadi narasumber di webinar yang sama menambahkan perlunya orang tua dalam mendampingi anak saat menggunakan internet mengingat ada dampak buruk dari perkembangan teknologi dan informasi.</p><p>“Orang tua perlu mendampingi anak dan anak harus kita buka literasinya terkait dengan pentingnya informasi yang harus dia saring,” terangnya.</p><p>Berdasarkan survei dari Forum Anak Nasional pada akhir Maret 2020 yang melibatkan ratusan anak di seluruh Indonesia, hampir 60% anak merasa tidak terlalu senang saat harus menjalani proses belajar dari rumah.</p><p>Pada kesempatan yang sama, Seto Mulyadi selaku Ketua Umum Lembaga Perlindungan Anak menjelaskan, memasuki era adaptasi kebiasaan baru, diperlukan iklim yang positif di rumah dan kesehatan mental keluarga yang terjaga. Pendidikan dan pengasuhan anak harus terus dijamin tanpa mengesampingkan kebahagiaan keluarga.</p><p>“Penting untuk orang tua menerapkan prinsip pengasuhan yang selalu dikaitkan dengan kasih sayang, kekuatan cinta, lalu adanya keteladanan, menjalin komunikasi yang akrab dan efektif, jangan lupa memberikan apresiasi rasa bangga terhadap anak dan bimbingan yang terus-menerus,” jelas pria yang akrab disapa Kak Seto ini.</p><p>Sumber: https://www.liputan6.com/lifestyle/read/4325568/</p>",
   "question": "Penilaian informasi yang tepat untuk pembaca yang akan mendampingi anaknya dalam pembelajaran jarak jauh adalah …",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Pembaca mendapatkan informasi yang bermanfaat sebagai bekal mendampingi anaknya.",
     "a": 0
    },
    {
     "t": "Pembaca kurang mendapatkan informasi tentang pemanfaatan situs pendidikan resmi.",
     "a": 1
    },
    {
     "t": "Informasi tersebut bermanfaat bagi yang selalu kesulitan mendampingi anaknya.",
     "a": 0
    }
   ],
   "explain": "Pemanfaatan situs pendidikan resmi sudah ada di tips ke-4."
  },
  {
   "n": 21,
   "type": "multi",
   "stimulus": "<p><b>Meningkatkan Literasi pada Anak</b></p><p>Sebelum melompat ke cara-cara meningkatkan literasi anak, mari kita kembali pada pemahaman tentang literasi. Menurut World Economic Forum, literasi ialah proses yang melibatkan pembentukan makna pada materi-materi yang digunakan manusia untuk berkomunikasi. Materi-materi tersebut bisa berbentuk visual, tertulis, lisan, nyanyian, atau gambar. Definisinya bermacam-macam tergantung pada budaya, nilai personal, maupun teori tertentu.</p><p>The Melbourne Institute of Applied Economic and Social Research menemukan bahwa kebiasaan membaca harian pada anak-anak dapat mengembangkan hasil pembelajaran di sekolah, terlepas dari latar belakang keluarga dan lingkungan di rumah.</p><p>Hasil program PISA dari Organisasi Kerja Sama dan Pembangunan Ekonomi (OECD) juga mengindikasikan bahwa terdapat korelasi kuat antara orang tua yang memberikan cerita-cerita dan kebiasaan membaca pada anak di usia dini dan kemampuan membaca anak di usia 15.</p><p>Lalu, bagaimana caranya meningkatkan literasi anak? Terdapat beberapa hal praktis yang dapat dilakukan orang tua untuk mendorong tingkat literasi dan pembelajaran yang lebih tinggi pada anak-anak.</p><p>1. Jangan menunggu. Bacalah apa yang Anda bisa dengan nyaring sehingga anak dapat mendengarnya. Anak-anak menjadi terbiasa dengan suara Anda dan nada bahasa yang Anda gunakan saat pendengaran mereka sedang berkembang.</p><p>2. Berbagi cerita saat makan bersama. Berilah pertanyaan seperti: “Hari ini apa saja yang kamu lakukan?” Atau berilah pertanyaan yang merangsang anak untuk mengidentifikasi karakter, masalah, dan penyelesaian, seperti “Mengapa banyak semut di antara remah-remah roti?” Halhal kecil semacam itu dapat membuatnya berpikir, bertanya, dan mencari jawaban.</p><p>Selain itu, cerita lisan juga merupakan jembatan sebelum ia memulai cerita tertulis nantinya.</p><p>3. Rekam atau tulis cerita-cerita anak Anda di ponsel. Ubahlah cerita tersebut menjadi buku, animasi, atau slide show (dengan aplikasi). Anak-anak akan melihat bahwa cerita lisan mereka terdokumentasi. Ceritacerita ini nantinya bisa ditinjau lagi untuk memperkuat pembelajaran kata-kata, struktur cerita, maupun tata bahasa.</p><p>4. Bercerita tentang pengalaman mereka. Misalnya, mintalah mereka untuk mendeskripsikan hal yang telah mereka selesaikan, lihat, baca, atau dengar. Riset menunjukkan, bahasa lisan anak-anak mendukung pengembangan literasinya, begitu juga sebaliknya.</p><p>5. Bimbing anak melalui permainan literasi. Misalnya, permainan susun balok alfabet, permainan menghitung, permainan membaca, permainan mewarnai, atau bahkan eksperimen sains sederhana. Kini kita dapat dengan mudah menemukan referensi permainan yang mengasyikkan dan mengedukasi di internet.</p><p>6. Buku, buku, dan buku. Untuk bayi dan balita, mulailah dengan buku tentang mengenal bagian-bagian tubuh sederhana, binatang-binatang, buku cerita dongeng, dan hal-hal yang paling dekat dengannya yang mengundang interaktivitas si bayi (misalnya, kenalkan bayi pada dot susu, pada makanan nya, dan lain-lain). Jika dirasa sudah mahir, lanjutkan ke buku-buku yang meningkatkan level pengetahuannya. Sambil membacakan buku cerita, orang tua dapat bertanya, “Setelah ini kancil pergi ke mana ya?” Hal ini dapat merangsang rasa penasaran anak.</p><p>7. Berbicara tentang kata. Buatlah kata-kata itu selogis dan serasional mungkin kepada anak. Contohnya, ketika menyebut kata meja, tunjukkanlah wujud meja itu. Ketika menyebut bunyi ayam, tunjukkanlah suara ayam. Dengan begitu, si anak akan mengenal banyak kata-kata dan meningkatkan pemahamannya pada konteks kata-kata yang digunakan pada suatu topik.</p><p>8. Libatkan anak-anak di aktivitas Anda yang menggunakan kemampuan literasi. Misalnya, ketika Anda memiliki daftar belanjaan, ajaklah anak Anda untuk ikut membuat daftar belanjaan dan mengajaknya ke pasar. Jelaskan apa yang Anda lakukan dan ajaklah anak untuk ikut berpartisipasi. Misalnya, saat sedang membeli buah mangga. Buatlah ia turut berinteraksi dengan penjual. Ini merupakan cara seru untuk meningkatkan literasi anak.</p><p>9. Ajaklah ia ke perpustakaan daerah atau taman bacaan masyarakat (TBM) yang ada di daerah sekitar Anda. Hingga kini, terdapat banyak sekali TBM yang ada di Indonesia. Mereka memiliki banyak program untuk anak dengan pembelajaran yang mengasyikkan. Anda bisa mengunjungi tautan berikut https://literasinusantara.com/ community untuk melihat daftar TBM yang bekerja sama dengan Literasi Nusantara atau dapat menanyakan langsung pada akun Instagram @literasinusantara. Anda dapat berdiskusi dengan para pengelola dan relawan TBM mengenai rekomendasi buku anak, proses belajar mengajar, dan lain-lain.</p>",
   "question": "Penilaian PISA terhadap literasi membaca di Indonesia sangat rendah, padahal perpustakaan sudah tersedia hingga pelosok desa. Berdasarkan teks, apa yang dapat kamu lakukan secara langsung untuk meningkatkan literasi membaca?",
   "options": [
    "Mengunjungi taman bacaan atau perpustakaan daerah untuk membaca buku beragam dan bergabung dengan komunitas membaca daring.",
    "Membuat taman bacaan masyarakat di wilayah sekitarmu.",
    "Memberikan motivasi membaca kepada anak-anak seusiamu.",
    "Mengingatkan para pemangku kebijakan untuk meningkatkan sarana dan prasarana."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Keduanya bisa dilakukan langsung oleh seorang siswa."
  },
  {
   "n": 22,
   "type": "pg",
   "stimulus": "<p>“Ceritamu seram sekali, Nia. Apakah menurutmu peristiwa itu benar-benar akan terjadi?” tanya salah satu temanku.</p><p>Aku lalu mengangguk pelan. “Ya, bisa saja. Jika manusia tidak pandai merawat alamnya.”</p><p>“Eh? Yang benar saja. Aku gak bisa bayangin gimana jadinya kalau kita minum air limbah.” Kali ini, Rini, si sekretaris OSIS yang berkomentar.</p><p>Aku tersenyum tipis sambil duduk di hadapan teman-temanku. Sepertinya aku punya ide untuk membuat mereka sadar kalau selama ini kami juga sudah mengabaikan lingkungan. Yah, benar. Saat ini aku sedang berusaha menyadarkan teman-temanku, bahwa selama ini kami sudah menelantarkan lingkungan hijau sekolahku dengan sia-sia.</p><p>“Tapi menurutku, Rin, kita semua harus siap-siap untuk segala kemungkinan seperti yang terjadi di cerita itu.”</p><p>“Jangan menakuti kami, Nia. Itu sama sekali tidak lucu,” protes teman-temanku.</p><p>Aku tertawa pelan, “Hey, bagaimana mungkin aku tak berpikir seperti itu jika keadaan yang kita hadapi seperti ini. Lihat? Sekarang sampah mulai lagi bertebaran di sekitar kita. Bunga-bunga yang awalnya tumbuh dengan indah sekarang kering kerontang. Bahkan, pohon-pohon yang sudah susah payah ditanam sekolah, tidak ada satu pun yang mau merawatnya atau setidaknya hanya sekadar untuk menjaganya.” Teman-temanku terdiam. Mata mereka menatapku penuh arti.</p><p><i>Dea Rizka, Sahabat Bumi</i></p>",
   "question": "Di bawah ini yang bukan topik pembicaraan antara Nia dan teman-temannya adalah …",
   "options": [
    "Prediksi masa depan jika alam tidak terawat.",
    "Ketidakpedulian warga sekolah terhadap lingkungan.",
    "Ketakutan teman-teman Nia jika lingkungan tidak terawat.",
    "Nia dan teman-temannya harus minum air limbah karena kurangnya air bersih."
   ],
   "answer": 3,
   "explain": "Air limbah hanya disebut sebagai bayangan masa depan, bukan kejadian."
  },
  {
   "n": 23,
   "type": "pg",
   "stimulus": "<p>“Ceritamu seram sekali, Nia. Apakah menurutmu peristiwa itu benar-benar akan terjadi?” tanya salah satu temanku.</p><p>Aku lalu mengangguk pelan. “Ya, bisa saja. Jika manusia tidak pandai merawat alamnya.”</p><p>“Eh? Yang benar saja. Aku gak bisa bayangin gimana jadinya kalau kita minum air limbah.” Kali ini, Rini, si sekretaris OSIS yang berkomentar.</p><p>Aku tersenyum tipis sambil duduk di hadapan teman-temanku. Sepertinya aku punya ide untuk membuat mereka sadar kalau selama ini kami juga sudah mengabaikan lingkungan. Yah, benar. Saat ini aku sedang berusaha menyadarkan teman-temanku, bahwa selama ini kami sudah menelantarkan lingkungan hijau sekolahku dengan sia-sia.</p><p>“Tapi menurutku, Rin, kita semua harus siap-siap untuk segala kemungkinan seperti yang terjadi di cerita itu.”</p><p>“Jangan menakuti kami, Nia. Itu sama sekali tidak lucu,” protes teman-temanku.</p><p>Aku tertawa pelan, “Hey, bagaimana mungkin aku tak berpikir seperti itu jika keadaan yang kita hadapi seperti ini. Lihat? Sekarang sampah mulai lagi bertebaran di sekitar kita. Bunga-bunga yang awalnya tumbuh dengan indah sekarang kering kerontang. Bahkan, pohon-pohon yang sudah susah payah ditanam sekolah, tidak ada satu pun yang mau merawatnya atau setidaknya hanya sekadar untuk menjaganya.” Teman-temanku terdiam. Mata mereka menatapku penuh arti.</p><p><i>Dea Rizka, Sahabat Bumi</i></p>",
   "question": "Jika pepohonan terawat dengan baik, apakah hal yang ditakuti teman-teman Nia akan terjadi?",
   "options": [
    "Ya, karena siklus air tidak akan berjalan seperti sekarang.",
    "Tidak, karena pepohonan dapat menyimpan cadangan air bersih.",
    "Ya, karena pepohonan tidak dapat membersihkan air limbah.",
    "Tidak, karena pabrik akan berkurang jika lahan ditanami pohon."
   ],
   "answer": 1,
   "explain": "Pohon yang terawat menyimpan cadangan air bersih."
  },
  {
   "n": 24,
   "type": "table",
   "stimulus": "<p>“Ceritamu seram sekali, Nia. Apakah menurutmu peristiwa itu benar-benar akan terjadi?” tanya salah satu temanku.</p><p>Aku lalu mengangguk pelan. “Ya, bisa saja. Jika manusia tidak pandai merawat alamnya.”</p><p>“Eh? Yang benar saja. Aku gak bisa bayangin gimana jadinya kalau kita minum air limbah.” Kali ini, Rini, si sekretaris OSIS yang berkomentar.</p><p>Aku tersenyum tipis sambil duduk di hadapan teman-temanku. Sepertinya aku punya ide untuk membuat mereka sadar kalau selama ini kami juga sudah mengabaikan lingkungan. Yah, benar. Saat ini aku sedang berusaha menyadarkan teman-temanku, bahwa selama ini kami sudah menelantarkan lingkungan hijau sekolahku dengan sia-sia.</p><p>“Tapi menurutku, Rin, kita semua harus siap-siap untuk segala kemungkinan seperti yang terjadi di cerita itu.”</p><p>“Jangan menakuti kami, Nia. Itu sama sekali tidak lucu,” protes teman-temanku.</p><p>Aku tertawa pelan, “Hey, bagaimana mungkin aku tak berpikir seperti itu jika keadaan yang kita hadapi seperti ini. Lihat? Sekarang sampah mulai lagi bertebaran di sekitar kita. Bunga-bunga yang awalnya tumbuh dengan indah sekarang kering kerontang. Bahkan, pohon-pohon yang sudah susah payah ditanam sekolah, tidak ada satu pun yang mau merawatnya atau setidaknya hanya sekadar untuk menjaganya.” Teman-temanku terdiam. Mata mereka menatapku penuh arti.</p><p><i>Dea Rizka, Sahabat Bumi</i></p>",
   "question": "Bandingkan sikap Nia dan teman-temannya.",
   "cols": [
    "Nia",
    "Teman",
    "Keduanya"
   ],
   "rows": [
    {
     "t": "Peduli terhadap lingkungan di sekolah mereka",
     "a": 0
    },
    {
     "t": "Memiliki ide untuk mengatasi masalah yang dihadapi",
     "a": 0
    },
    {
     "t": "Mengajak orang di sekitar melakukan gerakan perbaikan",
     "a": 0
    },
    {
     "t": "Khawatir kondisi masa depan akan memburuk",
     "a": 2
    },
    {
     "t": "Takut saat mendengar cerita yang belum tentu terjadi",
     "a": 1
    }
   ],
   "explain": "Nia yang peduli, punya ide, dan mengajak; kekhawatiran dirasakan keduanya; rasa takut muncul pada teman-temannya."
  },
  {
   "n": 25,
   "type": "table",
   "stimulus": "<p>Dina : “Halo Win, besok pagi kan libur sekolah. Kamu ada waktu nggak untuk nemenin aku ke rumah tanteku?”</p><p>Winda : “Besok? Emangnya kamu ada perlu apa ke rumah tante kamu?”</p><p>Dina : “Aku disuruh ibuku nganterin barang titipan tanteku.”</p><p>Winda : “Emangnya barang apa?”</p><p>Dina : “Aku belum tahu. Entah apa barangnya. Gimana, kamu besok bisa apa nggak?”</p><p>Winda : “Ya sudah, besok aku anterin kamu. Mau pergi jam berapa? Aku ke rumah kamu atau kamu yang ke rumahku?”</p><p>Dina : “Jam 8 atau jam 9. Kalau kamu mau, mending kamu aja yang ke rumah aku.”</p><p>Winda : “Ya sudah, besok jam 8.30 aku ke rumah kamu, terus kita langsung ke rumah tante kamu.”</p><p>Keesokan harinya, Winda dan Dina berangkat menuju rumah tante Dina yang jaraknya sekitar 20 km dari rumah Dina. Di tengah perjalanan, ban motor yang dikendarai Dina bocor.</p><p>Dhussss... bunyi ban motor Dina</p><p>Dina : “Aduh... gimana nih, bannya bocor.”</p><p>Winda : “Nggak ada bengkel tambal ban lagi di sini.”</p><p>Mereka berdua pun mendorong motor tersebut. Keringat membasahi tubuh mereka. Setelah hampir 30 menit mendorong motor, tiba-tiba ada sebuah mobil boks yang menghampiri mereka. Pengendara mobil boks itu menawarkan jasa pengangkutan motor hingga ke bengkel terdekat kepada Dina.</p><p>Sopir mobil boks : “Kenapa, Neng? Bannya bocor, ya?”</p><p>Dina : “Iya. Bisa minta tolong angkutin motor aku sampai bengkel nggak?”</p><p>Sopir mobil boks : “Bisa saja, tapi kasih ongkos 100 ribu, ya?”</p><p>Dina : “Mahal amat, Bang. Lima puluh ribu aja, ya?”</p><p>Sopir mobil boks : “Murah amat, Neng. Ya, sudah kalau nggak mau.”</p><p>Sopir mobil boks itu menolak, alhasil Dina dan Winda harus meneruskan mendorong motor mereka.</p><p><b>Bukti pendukung:</b><br>A. Di tengah perjalanan, ban motor yang dikendarai Dina bocor.<br>B. Keesokan harinya, Winda dan Dina berangkat menuju rumah tante Dina.<br>C. Pengendara mobil boks menawarkan jasa mengangkut motor ke bengkel terdekat.</p>",
   "question": "Pasangkan latar dengan bukti pendukungnya.",
   "cols": [
    "A",
    "B",
    "C"
   ],
   "rows": [
    {
     "t": "Di rumah",
     "a": 1
    },
    {
     "t": "Di mobil",
     "a": 2
    },
    {
     "t": "Di jalan",
     "a": 0
    }
   ],
   "explain": "Di rumah → B, di mobil → C, di jalan → A."
  }
 ]
},
{
 "id": "tka-qr-num",
 "nama": "Latihan Numerasi SMP",
 "subject": "mtk",
 "tanggal": "Januari 2027",
 "asal": "QR3 Soal Numerasi SMP/MTs",
 "catatan": "Soal nomor 17 tidak dimasukkan; beberapa kunci buku sudah dikoreksi.",
 "soal": [
  {
   "n": 1,
   "type": "pg",
   "stimulus": "",
   "question": "Taksiran terbaik untuk <sup>3,25 × 6,81</sup>&frasl;<sub>11,07</sub> adalah …",
   "options": [
    "<sup>3×6</sup>&frasl;<sub>11</sub>",
    "<sup>3×7</sup>&frasl;<sub>11</sub>",
    "<sup>3×6</sup>&frasl;<sub>12</sub>",
    "<sup>3×7</sup>&frasl;<sub>12</sub>"
   ],
   "answer": 1,
   "explain": "3,25 ≈ 3; 6,81 ≈ 7; 11,07 ≈ 11."
  },
  {
   "n": 2,
   "type": "pg",
   "stimulus": "",
   "question": "Bilangan yang sama dengan <sup>4</sup>&frasl;<sub>5</sub> adalah …",
   "options": [
    "0,2",
    "0,45",
    "0,54",
    "0,8"
   ],
   "answer": 3,
   "explain": "4 ÷ 5 = 0,8."
  },
  {
   "n": 3,
   "type": "multi",
   "stimulus": "<p>Bilangan A = 11,03. B dua kali C. C 2,13 lebihnya dari D. A 3,79 lebihnya dari E. E dua kurangnya dari B.</p>",
   "question": "Tentukan pernyataan yang benar.",
   "options": [
    "A merupakan bilangan terbesar.",
    "B lebih besar dari jumlah D dan E.",
    "Selisih bilangan terbesar dan terkecil adalah 8,54.",
    "C merupakan bilangan terkecil."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "E = 11,03 − 3,79 = 7,24; B = E + 2 = 9,24; C = B ÷ 2 = 4,62; D = C − 2,13 = 2,49."
  },
  {
   "n": 4,
   "type": "table",
   "stimulus": "<p>IMT = berat badan (kg) ÷ (tinggi badan (m))². Kategori: di bawah 18,5 kurang; 18,5–22,9 normal; 23–29,9 berlebih; 30 ke atas obesitas.</p><table class=\"tka__data\"><tr><td>Nama</td><td>Berat (kg)</td><td>Tinggi (m)</td></tr><tr><td>Akira</td><td>68</td><td>1,5</td></tr><tr><td>Bintang</td><td>62</td><td>1,7</td></tr><tr><td>Cintya</td><td>48</td><td>1,6</td></tr><tr><td>Dhika</td><td>71</td><td>1,7</td></tr><tr><td>Elora</td><td>32</td><td>1,4</td></tr></table>",
   "question": "Tentukan kategori berat badan tiap orang.",
   "cols": [
    "Kurang",
    "Normal",
    "Berlebih",
    "Obesitas"
   ],
   "rows": [
    {
     "t": "Akira",
     "a": 3
    },
    {
     "t": "Bintang",
     "a": 1
    },
    {
     "t": "Cintya",
     "a": 1
    },
    {
     "t": "Dhika",
     "a": 2
    },
    {
     "t": "Elora",
     "a": 0
    }
   ],
   "explain": "IMT: Akira 30,2; Bintang 21,5; Cintya 18,8; Dhika 24,6; Elora 16,3."
  },
  {
   "n": 5,
   "type": "multi",
   "stimulus": "<p>Kebutuhan kalori = BMR × angka aktivitas.</p><p>BMR laki-laki: 88,4 + 13,4 × berat + 4,8 × tinggi (cm) − 5,68 × usia.<br>BMR wanita: 447,6 + 9,25 × berat + 3,10 × tinggi (cm) − 4,33 × usia.</p><p>Trisha (wanita): 18 tahun, 48 kg, 153 cm, aktivitas 1,7.<br>Pratama (laki-laki): 33 tahun, 71 kg, 168 cm, aktivitas 1,5.</p>",
   "question": "Pernyataan yang benar adalah …",
   "options": [
    "Kebutuhan kalori Pratama lebih besar daripada Trisha.",
    "Kebutuhan kalori Trisha 2.190 kkal (dibulatkan ke satuan).",
    "Kebutuhan kalori Pratama lebih dari 2.500 kkal.",
    "Selisih kebutuhan kalori mereka lebih dari 300 kkal."
   ],
   "answer": [
    0,
    1
   ],
   "explain": "Trisha ≈ 2.190 kkal, Pratama ≈ 2.488 kkal, selisih ≈ 299 kkal."
  },
  {
   "n": 6,
   "type": "table",
   "stimulus": "<p>Suhu di Moskow (°C):</p><table class=\"tka__data\"><tr><td>Senin</td><td>−4,06</td></tr><tr><td>Selasa</td><td>−3,57</td></tr><tr><td>Rabu</td><td>2,15</td></tr><tr><td>Kamis</td><td>1,08</td></tr><tr><td>Jumat</td><td>−9,29</td></tr><tr><td>Sabtu</td><td>4,23</td></tr><tr><td>Minggu</td><td>−5,56</td></tr></table>",
   "question": "Tentukan Benar atau Salah.",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Suhu paling rendah terjadi pada hari Kamis.",
     "a": 1
    },
    {
     "t": "Suhu paling tinggi terjadi pada hari Sabtu.",
     "a": 0
    },
    {
     "t": "Selisih suhu tertinggi dan terendah seminggu adalah 13,52°C.",
     "a": 0
    },
    {
     "t": "Selisih suhu Senin dan Rabu adalah 1,91°C.",
     "a": 1
    }
   ],
   "explain": "Terendah Jumat (−9,29), tertinggi Sabtu (4,23). Senin ke Rabu selisih 6,21."
  },
  {
   "n": 7,
   "type": "multi",
   "stimulus": "",
   "question": "Pertumbuhan ekonomi negara X diprediksi antara −2% sampai 0,6%. Manakah yang sesuai?",
   "options": [
    "−2,01%",
    "<sup>3</sup>&frasl;<sub>4</sub>%",
    "<sup>1</sup>&frasl;<sub>3</sub>%",
    "0,58%",
    "0,06%"
   ],
   "answer": [
    2,
    3,
    4
   ],
   "explain": "1/3% ≈ 0,33% masih di dalam rentang; −2,01% dan 3/4% = 0,75% di luar."
  },
  {
   "n": 8,
   "type": "multi",
   "stimulus": "<a href=\"soal/qr-numerasi/kerak-bumi.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/kerak-bumi.png\" alt=\"Diagram lingkaran komposisi unsur di kerak bumi\" loading=\"lazy\"></a>",
   "question": "Pernyataan yang benar adalah …",
   "options": [
    "Unsur terbanyak di kerak bumi adalah oksigen.",
    "Kalium di kerak bumi lebih banyak daripada natrium.",
    "Satu perdua puluh unsur di kerak bumi adalah besi.",
    "Persentase unsur lainnya sama dengan selisih persentase kalsium dan magnesium."
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explain": "Besi 5% = 1/20; natrium 2,8% > kalium 2,6%; 3,6% − 2,1% = 1,5%."
  },
  {
   "n": 9,
   "type": "pg",
   "stimulus": "<a href=\"soal/qr-numerasi/kerak-bumi.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/kerak-bumi.png\" alt=\"Diagram lingkaran komposisi unsur di kerak bumi\" loading=\"lazy\"></a>",
   "question": "Persentase unsur aluminium di kerak bumi adalah …",
   "options": [
    "7,1%",
    "8,1%",
    "8,9%",
    "9,1%"
   ],
   "answer": 1,
   "explain": "100% dikurangi semua unsur lain = 8,1%."
  },
  {
   "n": 10,
   "type": "pg",
   "stimulus": "<p>Tedi membuat diagram persentase waktu untuk aktivitas selama 5 hari sekolah. Ia menyimpulkan bahwa ia menghabiskan waktu 48 jam untuk bersekolah dan mengerjakan tugas.</p><a href=\"soal/qr-numerasi/tedi.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/tedi.png\" alt=\"Diagram lingkaran aktivitas Tedi\" loading=\"lazy\"></a>",
   "question": "Kesimpulan Tedi …",
   "options": [
    "tidak benar, karena <sup>1</sup>&frasl;<sub>4</sub> dari 120 adalah 30",
    "tidak benar, karena 40% dari 24 adalah 9,6",
    "benar, karena 40% dari 120 adalah 48",
    "benar, karena <sup>1</sup>&frasl;<sub>4</sub> dari 192 adalah 48"
   ],
   "answer": 2,
   "explain": "Sekolah dan tugas 40% dari 5 × 24 = 120 jam, yaitu 48 jam."
  },
  {
   "n": 11,
   "type": "multi",
   "stimulus": "<a href=\"soal/qr-numerasi/hewan.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/hewan.png\" alt=\"Rata-rata kecepatan lari hewan dan manusia\" loading=\"lazy\"></a>",
   "question": "Hewan mana yang rata-rata kecepatan larinya lebih dari 20 m/detik?",
   "options": [
    "Burung unta",
    "Kuda",
    "Kucing",
    "Anjing",
    "Citah"
   ],
   "answer": [
    1,
    4
   ],
   "explain": "20 m/detik = 72 km/jam. Hanya kuda (88) dan citah (98)."
  },
  {
   "n": 12,
   "type": "table",
   "stimulus": "<p>Ayah akan membuat bak mandi berukuran sama di setiap sisinya, dengan panjang sisi tidak kurang dari 1 m dan tidak lebih dari 1,5 m.</p>",
   "question": "Daya tampung maksimum bak mandi (liter): mungkin atau tidak?",
   "cols": [
    "Mungkin",
    "Tidak"
   ],
   "rows": [
    {
     "t": "729",
     "a": 1
    },
    {
     "t": "1.024",
     "a": 0
    },
    {
     "t": "1.728",
     "a": 0
    },
    {
     "t": "2.197",
     "a": 0
    },
    {
     "t": "3.375",
     "a": 0
    }
   ],
   "explain": "Volume kubus bersisi 1–1,5 m ada di antara 1.000 dan 3.375 liter, jadi 1.024 juga mungkin. (Buku menandainya tidak mungkin.)"
  },
  {
   "n": 13,
   "type": "table",
   "stimulus": "<p>Keran dengan debit 0,25 liter per detik mengisi satu ember hingga penuh dalam 1 menit 40 detik. Air ember itu dipakai untuk mengisi bak mandi berukuran 1 m × 1 m × 1 m.</p>",
   "question": "Tentukan Benar atau Salah.",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Untuk mengisi ember hingga penuh dibutuhkan 100 detik.",
     "a": 0
    },
    {
     "t": "Ember tersebut mampu menampung 20 liter air.",
     "a": 1
    },
    {
     "t": "Bak mandi bervolume 1.000 liter.",
     "a": 0
    },
    {
     "t": "Untuk memenuhi bak mandi diperlukan 40 ember air.",
     "a": 0
    },
    {
     "t": "Bak mandi dapat diisi penuh dari keran dalam waktu kurang dari 1 jam.",
     "a": 1
    }
   ],
   "explain": "Ember 25 liter; bak 1.000 liter = 40 ember = 4.000 detik (lebih dari 1 jam)."
  },
  {
   "n": 14,
   "type": "pg",
   "stimulus": "<p>Rudi dan Safira membaca buku yang sama, mulai dari halaman yang berbeda.</p><a href=\"soal/qr-numerasi/rudi-safira.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/rudi-safira.png\" alt=\"Catatan membaca Rudi dan grafik membaca Safira\" loading=\"lazy\"></a>",
   "question": "Siapakah yang membaca lebih cepat?",
   "options": [
    "Rudi",
    "Safira",
    "Sama cepat"
   ],
   "answer": 0,
   "explain": "Rudi 46 halaman per jam, Safira 40 halaman per jam."
  },
  {
   "n": 15,
   "type": "table",
   "stimulus": "<a href=\"soal/qr-numerasi/jaring.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/jaring.png\" alt=\"Bangun ruang 1 sampai 4 dan jaring-jaring A sampai E\" loading=\"lazy\"></a>",
   "question": "Pasangkan bangun ruang (1–4) dengan jaring-jaringnya (A–E).",
   "cols": [
    "A",
    "B",
    "C",
    "D",
    "E"
   ],
   "rows": [
    {
     "t": "Bangun 1",
     "a": 2
    },
    {
     "t": "Bangun 2",
     "a": 4
    },
    {
     "t": "Bangun 3",
     "a": 3
    },
    {
     "t": "Bangun 4",
     "a": 0
    }
   ],
   "explain": "Kerucut → C, limas segiempat → E, limas segienam → D, limas segitiga → A."
  },
  {
   "n": 16,
   "type": "multi",
   "stimulus": "<a href=\"soal/qr-numerasi/taman-median.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/taman-median.png\" alt=\"Taman median berbentuk segitiga siku-siku\" loading=\"lazy\"></a><p>Diinginkan a : b = 16 : 9 dan lebar jalan setapak 1 m.</p>",
   "question": "Pernyataan yang benar adalah …",
   "options": [
    "Panjang sisi taman median adalah 3 m, 4 m, dan 5 m.",
    "Panjang jalan setapak adalah 2,4 m.",
    "Daerah yang bisa ditanami rumput kurang dari 5 m².",
    "Dibutuhkan pagar sepanjang 12 m mengelilingi taman dengan menyisakan ruang untuk menyeberang."
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explain": "Sisi miring 5 m, jalan = tinggi segitiga 2,4 m, rumput 6 − 2,4 = 3,6 m². Keliling 12 m, jadi dengan celah pagar kurang dari 12 m."
  },
  {
   "n": 17,
   "type": "table",
   "stimulus": "<a href=\"soal/qr-numerasi/denah.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/denah.png\" alt=\"Denah rumah keluarga Bian\" loading=\"lazy\"></a><p>Satuan pada denah adalah sentimeter.</p>",
   "question": "Setujukah kamu dengan daftar belanja Bian?",
   "cols": [
    "Setuju",
    "Tidak"
   ],
   "rows": [
    {
     "t": "Karpet 400 cm × 600 cm untuk ruang tidur utama.",
     "a": 1
    },
    {
     "t": "Keramik seluas 67,8 m² untuk lantai rumah (termasuk teras), kecuali kamar mandi, taman, dan parkir.",
     "a": 0
    },
    {
     "t": "Rumput seluas 20,2 m² untuk tanah di taman.",
     "a": 0
    }
   ],
   "explain": "Ruang tidur utama hanya 300 cm × 400 cm, jadi karpetnya terlalu besar."
  },
  {
   "n": 18,
   "type": "pg",
   "stimulus": "<p>Botol bekas berdiameter 6 cm dipotong sehingga tersisa bentuk tabung setinggi 16 cm. Kertas kado ditempelkan ke sekeliling potongan botol (π = 3,14).</p><a href=\"soal/qr-numerasi/botol.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/botol.png\" alt=\"Tabung berbalut kertas kado\" loading=\"lazy\"></a>",
   "question": "Luas kertas kado yang dibutuhkan adalah … cm²",
   "options": [
    "301,44",
    "150,72",
    "96",
    "48"
   ],
   "answer": 0,
   "explain": "Luas selimut tabung = π × d × t = 3,14 × 6 × 16 = 301,44 cm². (Kunci buku 150,72 salah hitung.)"
  },
  {
   "n": 19,
   "type": "table",
   "stimulus": "<a href=\"soal/qr-numerasi/rute.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/rute.png\" alt=\"Rute rumah Jihan ke rumah Sarah\" loading=\"lazy\"></a>",
   "question": "Setuju atau tidak?",
   "cols": [
    "Setuju",
    "Tidak"
   ],
   "rows": [
    {
     "t": "Jarak lewat Jalan Kenanga adalah 390 m.",
     "a": 0
    },
    {
     "t": "Jihan: lebih baik lewat Jalan Mawar dan Anggrek karena paling dekat.",
     "a": 1
    },
    {
     "t": "Sarah: lebih memilih Jalan Kenanga karena paling dekat.",
     "a": 0
    }
   ],
   "explain": "Kenanga = √(360² + 150²) = 390 m; Mawar + Anggrek = 510 m."
  },
  {
   "n": 20,
   "type": "multi",
   "stimulus": "<a href=\"soal/qr-numerasi/kolam.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/kolam.png\" alt=\"Kolam renang 30 m x 15 m dengan kedalaman 1 m sampai 5 m\" loading=\"lazy\"></a>",
   "question": "Pernyataan yang benar adalah …",
   "options": [
    "Kolam dapat menampung air hingga 1.350 m³.",
    "1.800 m³ air tidak cukup untuk mengisi setengah kolam.",
    "Dinding kolam yang perlu dikeramik seluas 270 m²."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Volume = 30 × 15 × (1 + 5)/2 = 1.350 m³. Dinding = 90 + 90 + 15 + 75 = 270 m²."
  },
  {
   "n": 21,
   "type": "multi",
   "stimulus": "<a href=\"soal/qr-numerasi/kubus.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/kubus.png\" alt=\"Bentuk A, B, C, dan D dari kubus satuan\" loading=\"lazy\"></a>",
   "question": "Ada 40 kubus satuan yang dibagi sama banyak ke Andi dan Sani. Pernyataan yang benar adalah …",
   "options": [
    "Kubus Andi cukup untuk membuat bentuk A dan C.",
    "Kubus Sani cukup untuk membuat bentuk C dan D.",
    "Kubus Andi cukup untuk membuat bentuk A, B, dan D.",
    "Jumlah kubus Andi dan Sani cukup untuk membuat A, B, C, dan D."
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explain": "A = 8, B = 8, C = 8, D = 9. Masing-masing punya 20 kubus."
  },
  {
   "n": 22,
   "type": "table",
   "stimulus": "<a href=\"soal/qr-numerasi/atk.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/atk.png\" alt=\"Grafik penjualan empat barang\" loading=\"lazy\"></a><p>Pulpen paling sering terjual, penghapus paling sedikit. Pensil terjual lebih banyak daripada penggaris.</p>",
   "question": "Pasangkan barang dengan banyaknya yang terjual.",
   "cols": [
    "40",
    "80",
    "120",
    "140"
   ],
   "rows": [
    {
     "t": "Pulpen",
     "a": 3
    },
    {
     "t": "Penghapus",
     "a": 0
    },
    {
     "t": "Pensil",
     "a": 2
    },
    {
     "t": "Penggaris",
     "a": 1
    }
   ],
   "explain": "Batang tertinggi pulpen, terendah penghapus; pensil di atas penggaris."
  },
  {
   "n": 23,
   "type": "table",
   "stimulus": "<a href=\"soal/qr-numerasi/kaus.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/kaus.png\" alt=\"Diagram batang kaus terjual per ukuran\" loading=\"lazy\"></a><p>Harga per kaus: S Rp179.500, M Rp195.000, L Rp209.400, XL Rp224.400.</p>",
   "question": "Tentukan Benar atau Salah.",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Kaus XL menghasilkan pendapatan paling besar.",
     "a": 0
    },
    {
     "t": "Kaus S menghasilkan pendapatan paling kecil.",
     "a": 0
    },
    {
     "t": "Pendapatan kaus M lebih besar daripada kaus L.",
     "a": 0
    },
    {
     "t": "Pendapatan XL lebih banyak Rp265.000 daripada M.",
     "a": 1
    }
   ],
   "explain": "S 5.385.000; M 16.575.000; L 12.564.000; XL 16.830.000. Selisih XL − M = 255.000."
  },
  {
   "n": 24,
   "type": "pg",
   "stimulus": "<p>Kue mangkok yang terjual:</p><table class=\"tka__data\"><tr><td>Kayla</td><td>7</td></tr><tr><td>Adhinata</td><td>11</td></tr><tr><td>Bakti</td><td>10</td></tr><tr><td>Fauzan</td><td>10</td></tr><tr><td>Charli</td><td>11</td></tr><tr><td>Bagaskoro</td><td>5</td></tr><tr><td>Nadya</td><td>16</td></tr></table>",
   "question": "Pernyataan yang benar adalah …",
   "options": [
    "Median penjualan adalah 11.",
    "Rata-rata penjualan adalah 10.",
    "Nilai yang sering muncul adalah 11.",
    "Rata-rata kurang dari median."
   ],
   "answer": 1,
   "explain": "Jumlah 70 ÷ 7 = 10. Median 10, modusnya 10 dan 11."
  },
  {
   "n": 25,
   "type": "table",
   "stimulus": "<p>Banyak anggota keluarga dari 20 keluarga:</p><table class=\"tka__data\"><tr><td>6</td><td>4</td><td>3</td><td>5</td><td>7</td></tr><tr><td>2</td><td>8</td><td>4</td><td>4</td><td>3</td></tr><tr><td>10</td><td>8</td><td>6</td><td>6</td><td>4</td></tr><tr><td>4</td><td>2</td><td>5</td><td>4</td><td>5</td></tr></table>",
   "question": "Tentukan Benar atau Salah.",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Rata-rata banyak anggota keluarga adalah 4.",
     "a": 1
    },
    {
     "t": "Modus banyak anggota keluarga adalah 4.",
     "a": 0
    },
    {
     "t": "Jika satu keluarga beranggota 5 ternyata beranggota 4, mediannya 4.",
     "a": 0
    }
   ],
   "explain": "Rata-rata 100 ÷ 20 = 5."
  },
  {
   "n": 26,
   "type": "table",
   "stimulus": "<p><b>Blok mainan kayu Tantan</b></p><a href=\"soal/qr-numerasi/blok.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/blok.png\" alt=\"40 blok berbentuk tabung, kubus, dan piramida berwarna putih dan hitam\" loading=\"lazy\"></a><p>Tantan mengambil satu blok, lalu penjaga dengan mata tertutup menebak warnanya.</p>",
   "question": "Tentukan Benar atau Salah.",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Jika penjaga menebak warna putih, peluang benarnya <sup>1</sup>&frasl;<sub>3</sub>.",
     "a": 1
    },
    {
     "t": "Peluang tebakan benar <sup>1</sup>&frasl;<sub>10</sub> jika penjaga menebak kubus hitam.",
     "a": 0
    },
    {
     "t": "Peluang menebak tabung hitam lebih besar daripada piramida putih.",
     "a": 0
    }
   ],
   "explain": "Putih 20 dari 40 (1/2); kubus hitam 4/40; tabung hitam 12/40, piramida putih 5/40."
  },
  {
   "n": 27,
   "type": "multi",
   "stimulus": "<p><b>Blok mainan kayu Tantan</b></p><a href=\"soal/qr-numerasi/blok.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/blok.png\" alt=\"40 blok berbentuk tabung, kubus, dan piramida berwarna putih dan hitam\" loading=\"lazy\"></a><p>Tantan mengambil satu blok, lalu penjaga dengan mata tertutup menebak warnanya.</p>",
   "question": "Seorang pengunjung menyebut blok yang diambil berbentuk kubus. Kesimpulan yang benar adalah …",
   "options": [
    "Agar peluangnya besar, penjaga harus menebak putih.",
    "Agar peluangnya besar, penjaga harus menebak hitam.",
    "Menebak putih lebih besar peluangnya daripada hitam.",
    "Menebak putih sama besar peluangnya dengan hitam."
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Dari 16 kubus, 12 putih dan 4 hitam."
  },
  {
   "n": 28,
   "type": "table",
   "stimulus": "<p>Tinggi badan 9 pemain (cm): 145, 147, 146, 145, 147, 147, 146, 149, 150. Jaka (151 cm) bergabung ke tim.</p>",
   "question": "Apakah ukuran pemusatan berubah atau tetap?",
   "cols": [
    "Berubah",
    "Tetap"
   ],
   "rows": [
    {
     "t": "Rata-rata",
     "a": 0
    },
    {
     "t": "Median",
     "a": 1
    },
    {
     "t": "Modus",
     "a": 1
    }
   ],
   "explain": "Rata-rata naik; median dan modus tetap 147."
  },
  {
   "n": 29,
   "type": "table",
   "stimulus": "<a href=\"soal/qr-numerasi/pemutar.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/pemutar.png\" alt=\"Papan pemutar berisi 10 bilangan\" loading=\"lazy\"></a>",
   "question": "Papan pemutar diputar sekali. Benar atau Salah?",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Tiap bilangan memiliki peluang sama untuk ditunjuk.",
     "a": 0
    },
    {
     "t": "Peluang bilangan ganjil lebih besar daripada genap.",
     "a": 0
    },
    {
     "t": "Kejadian paling mungkin adalah tertunjuk bilangan prima.",
     "a": 1
    }
   ],
   "explain": "Ada 10 juring: 7 ganjil, 3 genap; prima hanya 5."
  },
  {
   "n": 30,
   "type": "pg",
   "stimulus": "",
   "question": "Jika p bilangan antara 7 dan 10, maka p + 4 terletak di antara …",
   "options": [
    "3 dan 6",
    "10 dan 13",
    "11 dan 14",
    "28 dan 40"
   ],
   "answer": 2,
   "explain": "7 + 4 = 11 dan 10 + 4 = 14."
  },
  {
   "n": 31,
   "type": "table",
   "stimulus": "<p>Luas trapesium dengan sisi sejajar tetap:</p><table class=\"tka__data\"><tr><td>Tinggi (cm)</td><td>3</td><td>5</td><td>7</td><td>9</td></tr><tr><td>Luas (cm²)</td><td>10,5</td><td>17,5</td><td>24,5</td><td>31,5</td></tr></table>",
   "question": "Tentukan Benar atau Salah.",
   "cols": [
    "Benar",
    "Salah"
   ],
   "rows": [
    {
     "t": "Jika x = jumlah sisi sejajar, x memenuhi 9x = 31,5.",
     "a": 1
    },
    {
     "t": "Jumlah sisi sejajar trapesium adalah 3,5 cm.",
     "a": 1
    },
    {
     "t": "Jika tingginya 15 cm, luasnya 52,5 cm².",
     "a": 0
    }
   ],
   "explain": "Luas = x × t ÷ 2, jadi 9x = 63 dan x = 7."
  },
  {
   "n": 32,
   "type": "multi",
   "stimulus": "<a href=\"soal/qr-numerasi/perpustakaan.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/perpustakaan.png\" alt=\"Diagram kunjungan dan peminjaman perpustakaan\" loading=\"lazy\"></a>",
   "question": "Kesimpulan yang benar adalah …",
   "options": [
    "Siswa yang berkunjung sebanyak 300 orang.",
    "Persentase pengunjung perempuan 56,67%.",
    "Buku teks pelajaran dan buku soal yang dipinjam 210 buku.",
    "Peminjaman buku teks pelajaran lebih besar daripada buku sastra."
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explain": "Pengunjung 130 + 170 = 300; 70% × 300 = 210; teks dan sastra sama-sama 30%."
  },
  {
   "n": 33,
   "type": "table",
   "stimulus": "<a href=\"soal/qr-numerasi/perpustakaan.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/perpustakaan.png\" alt=\"Diagram kunjungan dan peminjaman perpustakaan\" loading=\"lazy\"></a>",
   "question": "Satu pengunjung dipilih acak. Pasangkan dengan nilai peluangnya.",
   "cols": [
    "13/30",
    "5/12",
    "13/60",
    "1/12"
   ],
   "rows": [
    {
     "t": "Kelas VII",
     "a": 2
    },
    {
     "t": "Laki-laki",
     "a": 0
    },
    {
     "t": "Laki-laki kelas VII",
     "a": 3
    }
   ],
   "explain": "65/300 = 13/60; 130/300 = 13/30; 25/300 = 1/12."
  },
  {
   "n": 34,
   "type": "pg",
   "stimulus": "<a href=\"soal/qr-numerasi/musik.png\" target=\"_blank\" rel=\"noopener\"><img class=\"soal-gambar\" src=\"soal/qr-numerasi/musik.png\" alt=\"Pengguna aplikasi Musikku dan Melody 2017-2020\" loading=\"lazy\"></a>",
   "question": "Jika kecenderungan ini berlanjut, diprediksi pengguna Musikku sama banyak dengan Melody pada tahun 2024. Setujukah kamu?",
   "options": [
    "Setuju",
    "Tidak setuju"
   ],
   "answer": 0,
   "explain": "Musikku 15 + 10n, Melody 50 + 5n; sama saat n = 7, yaitu 2024."
  },
  {
   "n": 35,
   "type": "multi",
   "stimulus": "<p>Tiket normal Rp15.000. Penawaran khusus: daftar Rp77.000, lalu Rp8.000 tiap kunjungan. Dana Andi Rp160.000.</p>",
   "question": "Kesimpulan yang benar adalah …",
   "options": [
    "Persamaan penawaran khusus: d = 77.000 − 8.000h.",
    "Persamaan tarif normal: d = 15.000h.",
    "Penawaran khusus baru terasa untung setelah kunjungan ke-11.",
    "Dengan penawaran khusus dana Andi cukup untuk 10 kali, sehingga ia tidak perlu mengambilnya."
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explain": "Penawaran khusus d = 77.000 + 8.000h; titik impas di 11 kunjungan."
  }
 ]
}
);
