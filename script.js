const kanaDb = {
    hiragana: [
        {k:'あ', r:'a', e:'あさ (Asa)', m:'Pagi'}, {k:'い', r:'i', e:'いぬ (Inu)', m:'Anjing'},
        {k:'う', r:'u', e:'うみ (Umi)', m:'Laut'}, {k:'え', r:'e', e:'えん (En)', m:'Yen'},
        {k:'お', r:'o', e:'おちゃ (Ocha)', m:'Teh'}, {k:'か', r:'ka', e:'かさ (Kasa)', m:'Payung'},
        {k:'き', r:'ki', e:'き (Ki)', m:'Pohon'}, {k:'く', r:'ku', e:'くるま (Kuruma)', m:'Mobil'},
        {k:'け', r:'ke', e:'けむり (Kemuri)', m:'Asap'}, {k:'こ', r:'ko', e:'こめ (Kome)', m:'Beras'},
        {k:'さ', r:'sa', e:'さかな (Sakana)', m:'Ikan'}, {k:'し', r:'shi', e:'しお (Shio)', m:'Garam'},
        {k:'す', r:'su', e:'すし (Sushi)', m:'Sushi'}, {k:'せ', r:'se', e:'せんせい (Sensei)', m:'Guru'},
        {k:'そ', r:'so', e:'そら (Sora)', m:'Langit'}, {k:'た', r:'ta', e:'たまご (Tamago)', m:'Telur'},
        {k:'ち', r:'chi', e:'ちず (Chizu)', m:'Peta'}, {k:'つ', r:'tsu', e:'つくえ (Tsukue)', m:'Meja'},
        {k:'て', r:'te', e:'てがみ (Tegami)', m:'Surat'}, {k:'と', r:'to', e:'ともだち (Tomodachi)', m:'Teman'},
        {k:'な', r:'na', e:'なつ (Natsu)', m:'Musim Panas'}, {k:'に', r:'ni', e:'にく (Niku)', m:'Daging'},
        {k:'ぬ', r:'nu', e:'ぬの (Nuno)', m:'Kain'}, {k:'ね', r:'ne', e:'ねこ (Neko)', m:'Kucing'},
        {k:'の', r:'no', e:'のみもの (Nomimono)', m:'Minuman'}, {k:'は', r:'ha', e:'はな (Hana)', m:'Bunga'},
        {k:'ひ', r:'hi', e:'ひかり (Hikari)', m:'Cahaya'}, {k:'ふ', r:'fu', e:'ふね (Fune)', m:'Kapal'},
        {k:'へ', r:'he', e:'へや (Heya)', m:'Kamar'}, {k:'ほ', r:'ho', e:'ほん (Hon)', m:'Buku'},
        {k:'ま', r:'ma', e:'まつり (Matsuri)', m:'Festival'}, {k:'み', r:'mi', e:'みず (Mizu)', m:'Air'},
        {k:'む', r:'mu', e:'むし (Mushi)', m:'Serangga'}, {k:'め', r:'me', e:'め (Me)', m:'Mata'},
        {k:'も', r:'mo', e:'もり (Mori)', m:'Hutan'}, {k:'や', r:'ya', e:'やま (Yama)', m:'Gunung'},
        {k:'ゆ', r:'yu', e:'ゆき (Yuki)', m:'Salju'}, {k:'よ', r:'yo', e:'よる (Yoru)', m:'Malam'},
        {k:'ら', r:'ra', e:'らいねん (Rainen)', m:'Tahun Depan'}, {k:'り', r:'ri', e:'りんご (Ringo)', m:'Apel'},
        {k:'る', r:'ru', e:'るす (Rusu)', m:'Absen'}, {k:'れ', r:'re', e:'れいぞうこ (Reizouko)', m:'Kulkas'},
        {k:'ろ', r:'ro', e:'ろく (Roku)', m:'Enam'}, {k:'わ', r:'wa', e:'わに (Wani)', m:'Buaya'},
        {k:'を', r:'wo', e:'- (Partikel)', m:'Objek'}, {k:'ん', r:'n', e:'しんぶん (Shinbun)', m:'Koran'}
    ],
katakana: [
        {k:'ア', r:'a', e:'アメリカ (Amerika)', m:'Amerika'}, {k:'イ', r:'i', e:'イギリス (Igirisu)', m:'Inggris'},
        {k:'ウ', r:'u', e:'ウエーター (Ueetaa)', m:'Pelayan'}, {k:'エ', r:'e', e:'エアコン (Eakon)', m:'AC'},
        {k:'オ', r:'o', e:'オレンジ (Orenji)', m:'Jeruk'}, {k:'カ', r:'ka', e:'カメラ (Kamera)', m:'Kamera'},
        {k:'キ', r:'ki', e:'ギター (Gitaa)', m:'Gitar'}, {k:'ク', r:'ku', e:'クラス (Kurasu)', m:'Kelas'},
        {k:'ケ', r:'ke', e:'ケーキ (Keeki)', m:'Kue'}, {k:'コ', r:'ko', e:'コーヒー (Koohii)', m:'Kopi'},
        {k:'サ', r:'sa', e:'サラダ (Sarada)', m:'Salad'}, {k:'シ', r:'shi', e:'シャツ (Shatsu)', m:'Kemeja'},
        {k:'ス', r:'su', e:'スポーツ (Supootsu)', m:'Olahraga'}, {k:'セ', r:'se', e:'センター (Sentaa)', m:'Pusat'},
        {k:'ソ', r:'so', e:'ソファ (Sofa)', m:'Sofa'}, {k:'タ', r:'ta', e:'タクシー (Takushii)', m:'Taksi'},
        {k:'チ', r:'chi', e:'チーズ (Chiizu)', m:'Keju'}, {k:'ツ', r:'tsu', e:'ツアー (Tsuaa)', m:'Tur'},
        {k:'テ', r:'te', e:'テスト (Tesuto)', m:'Ujian'}, {k:'ト', r:'to', e:'トイレ (Toire)', m:'Toilet'},
        {k:'ナ', r:'na', e:'ナイフ (Naifu)', m:'Pisau'}, {k:'ニ', r:'ni', e:'ニュース (Nyuusu)', m:'Berita'},
        {k:'ヌ', r:'nu', e:'ヌードル (Nuudoru)', m:'Mie'}, {k:'ネ', r:'ne', e:'ネクタイ (Nekutai)', m:'Dasi'},
        {k:'ノ', r:'no', e:'ノート (Nooto)', m:'Catatan'}, {k:'ハ', r:'ha', e:'ハム (Hamu)', m:'Daging Asap'},
        {k:'ヒ', r:'hi', e:'ヒーター (Hiitaa)', m:'Pemanas'}, {k:'フ', r:'fu', e:'フィルム (Firumu)', m:'Film'},
        {k:'ヘ', r:'he', e:'ヘルメット (Herumetto)', m:'Helm'}, {k:'ホ', r:'ho', e:'ホテル (Hoteru)', m:'Hotel'},
        {k:'マ', r:'ma', e:'マスク (Masuku)', m:'Masker'}, {k:'ミ', r:'mi', e:'ミルク (Miruku)', m:'Susu'},
        {k:'ム', r:'mu', e:'チーム (Chiimu)', m:'Tim'}, {k:'メ', r:'me', e:'メール (Meeru)', m:'Email'},
        {k:'モ', r:'mo', e:'モニター (Monitaa)', m:'Monitor'}, {k:'ヤ', r:'ya', e:'タイヤ (Taiya)', m:'Ban'},
        {k:'ユ', r:'yu', e:'ユニフォーム (Yunifoomu)', m:'Seragam'}, {k:'ヨ', r:'yo', e:'ヨット (Yotto)', m:'Kapal Pesiar'},
        {k:'ラ', r:'ra', e:'ラジオ (Rajio)', m:'Radio'}, {k:'リ', r:'ri', e:'リンゴ (Ringo)', m:'Apel'},
        {k:'ル', r:'ru', e:'ルール (Ruuru)', m:'Aturan'}, {k:'レ', r:'re', e:'レストラン (Resutoran)', m:'Restoran'},
        {k:'ロ', r:'ro', e:'ロボット (Robotto)', m:'Robot'}, {k:'ワ', r:'wa', e:'ワイン (Wain)', m:'Anggur'},
        {k:'ン', r:'n', e:'ペン (Pen)', m:'Pena'}
    ]
};

let soalSkrg = null;
let modeKuisAktif = 'hiragana'; 

// Fungsi Navigasi Halaman
function bukaHalaman(id, btn) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById('halaman-' + id).classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Fungsi Memilih Jenis Kuis
function pilihKuis(tipe, btn) {
    modeKuisAktif = tipe;
    document.getElementById('quiz-title').innerText = `Kuis ${tipe}`;
    bukaHalaman('kuis', btn);
    mulaiKuis();
}

// Tampilkan Tabel Panduan
function tampilkanTabel(tipe) {
    const container = document.getElementById('tabel-container');
    container.innerHTML = "";
    kanaDb[tipe].forEach(item => {
        container.innerHTML += `
            <div class="kartu-kana">
                <span class="jp">${item.k}</span>
                <span class="ro">${item.r}</span>
                <span class="ex"><strong>${item.e}</strong><br>${item.m}</span>
            </div>`;
    });
}

function gantiTabel(tipe) {
    tampilkanTabel(tipe);
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    document.getElementById('btn-' + (tipe === 'hiragana' ? 'hira' : 'kata')).classList.add('active');
}

// Logika Kuis yang Dipisah
function mulaiKuis() {
    const daftar = kanaDb[modeKuisAktif]; // Mengambil data sesuai mode yang dipilih
    soalSkrg = daftar[Math.floor(Math.random() * daftar.length)];
    
    document.getElementById('huruf-target').innerText = soalSkrg.k;
    document.getElementById('pesan-feedback').innerText = "";

    let pilihan = [soalSkrg.r];
    while(pilihan.length < 4) {
        let acak = daftar[Math.floor(Math.random() * daftar.length)].r;
        if(!pilihan.includes(acak)) pilihan.push(acak);
    }
    pilihan.sort(() => Math.random() - 0.5);

    const grid = document.getElementById('opsi-jawaban');
    grid.innerHTML = "";
    pilihan.forEach(p => {
        const btn = document.createElement('button');
        btn.className = 'btn-opsi';
        btn.innerText = p;
        btn.onclick = () => cekJawaban(btn, p);
        grid.appendChild(btn);
    });
}

function cekJawaban(tombol, jawaban) {
    const semuaTombol = document.querySelectorAll('.btn-opsi');
    semuaTombol.forEach(b => b.disabled = true);
    const feedback = document.getElementById('pesan-feedback');

    if(jawaban === soalSkrg.r) {
        tombol.style.backgroundColor = "var(--success)";
        tombol.style.color = "white";
        feedback.innerText = "Benar! ✨";
        setTimeout(mulaiKuis, 1000);
    } else {
        tombol.style.backgroundColor = "var(--error)";
        tombol.style.color = "white";
        feedback.innerText = `Salah, itu adalah "${soalSkrg.r}"`;
        semuaTombol.forEach(b => {
            if(b.innerText === soalSkrg.r) {
                b.style.backgroundColor = "var(--success)";
                b.style.color = "white";
            }
        });
        setTimeout(mulaiKuis, 2500);
    }
}

// Inisialisasi awal
tampilkanTabel('hiragana');