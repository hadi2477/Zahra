
/* =========================
   1. KUMPULAN KATA-KATA
========================= */

const quotes = [
    "Zahra, kamu tidak harus sempurna untuk menjadi seseorang yang istimewa.",
    "Jika senyum adalah cahaya, maka senyummu adalah matahari di hari-hariku.",
    "Ada banyak hal indah di dunia, tetapi mengenalmu adalah salah satu yang paling berharga.",
    "Jangan pernah merasa dirimu biasa saja, karena kamu memiliki keistimewaan tersendiri.",
    "Aku berharap setiap harimu dipenuhi kebahagiaan, bahkan ketika aku tidak ada di dekatmu.",
    "Kamu layak mendapatkan kasih sayang, ketulusan, dan kebahagiaan.",
    "Tidak semua keindahan bisa dilihat oleh mata. Ada yang hanya bisa dirasakan oleh hati.",
    "Tetaplah menjadi Zahra yang apa adanya. Dunia membutuhkan lebih banyak orang sepertimu.",
    "Kalau suatu hari kamu merasa lelah, ingatlah bahwa kamu tetap berharga.",
    "Aku tidak menjanjikan dunia yang sempurna, tetapi aku berharap selalu ada alasan untuk tersenyum."
];

let quoteIndex = 0;

function kataBerikutnya() {
    quoteIndex++;

    if (quoteIndex >= quotes.length) {
        quoteIndex = 0;
    }

    const quote = document.getElementById("quote");

    quote.style.opacity = "0";

    setTimeout(() => {
        quote.textContent = quotes[quoteIndex];
        quote.style.opacity = "1";
    }, 300);
}


/* =========================
   2. BUKA HALAMAN
========================= */

function bukaPesan() {
    document.getElementById("content").style.display = "block";

    document.getElementById("content").scrollIntoView({
        behavior: "smooth"
    });
}


/* =========================
   3. HITUNG HARI SPESIAL
========================= */

function hitungHari() {
    const tanggal = document.getElementById("specialDate").value;
    const hasil = document.getElementById("days");

    if (!tanggal) {
        hasil.textContent = "Pilih tanggal terlebih dahulu ❤️";
        return;
    }

    const awal = new Date(tanggal + "T00:00:00");

    if (isNaN(awal.getTime())) {
        hasil.textContent = "Tanggal tidak valid.";
        return;
    }

    const sekarang = new Date();
    const hariIni = new Date(
        sekarang.getFullYear(),
        sekarang.getMonth(),
        sekarang.getDate()
    );

    const selisih = Math.floor(
        (hariIni - awal) / (1000 * 60 * 60 * 24)
    );

    if (selisih < 0) {
        hasil.textContent =
            `Masih ${Math.abs(selisih)} hari menuju hari spesial! 💕`;
    } else {
        hasil.textContent =
            `Sudah ${selisih} hari penuh kenangan ❤️`;
    }
}


/* =========================
   4. PESAN TERSEMBUNYI
========================= */

function cekNama() {
    const nama = document
        .getElementById("namaInput")
        .value.trim()
        .toLowerCase();

    const pesan = document.getElementById("secretMessage");

    if (nama === "zahra") {
        pesan.textContent =
            "Hai Zahra! ❤️ Jangan pernah meragukan betapa berharganya dirimu. Semoga kebahagiaan selalu menemukan jalan menuju hatimu. 🌷";
    } else {
        pesan.textContent =
            "Hmm... sepertinya ada nama yang belum tepat. Coba lagi ya! 😊";
    }
}


/* =========================
   5. MUSIK
========================= */

function toggleMusic() {
    const music = document.getElementById("music");
    const button = document.getElementById("musicButton");

    if (music.paused) {
        music.play()
            .then(() => {
                button.textContent = "⏸ Pause Musik";
            })
            .catch(() => {
                button.textContent = "Musik tidak ditemukan";
            });
    } else {
        music.pause();
        button.textContent = "▶ Putar Musik";
    }
}


/* =========================
   6. EFEK KEJUTAN
========================= */

function kejutan() {
    const pesan = document.getElementById("surpriseMessage");

    pesan.textContent =
        "Zahra, tetaplah tersenyum. Kamu adalah pribadi yang berharga. Jangan lupa mencintai dirimu sendiri, karena kamu juga pantas mendapatkan kebahagiaan. ❤️🌹";

    buatConfetti();
}

function buatConfetti() {
    const container = document.getElementById("confetti");

    const simbol = ["❤️", "💕", "🌸", "✨", "💗", "🌷"];

    for (let i = 0; i < 40; i++) {
        const elemen = document.createElement("span");

        elemen.textContent =
            simbol[Math.floor(Math.random() * simbol.length)];

        elemen.style.position = "fixed";
        elemen.style.left = Math.random() * 100 + "vw";
        elemen.style.top = "-30px";
        elemen.style.fontSize = "20px";
        elemen.style.pointerEvents = "none";
        elemen.style.zIndex = "999";
        elemen.style.transition = "transform 3s linear, opacity 3s";

        container.appendChild(elemen);

        setTimeout(() => {
            elemen.style.transform =
                `translateY(${window.innerHeight + 50}px) rotate(720deg)`;
            elemen.style.opacity = "0";
        }, 50);

        setTimeout(() => {
            elemen.remove();
        }, 3200);
    }
}


/* =========================
   7. ANIMASI BUNGA JATUH
========================= */

function buatPartikel() {
    const container = document.getElementById("particles");

    const simbol = ["🌸", "✨", "💗", "🌷"];

    const partikel = document.createElement("span");

    partikel.className = "particle";

    partikel.textContent =
        simbol[Math.floor(Math.random() * simbol.length)];

    partikel.style.left = Math.random() * 100 + "vw";
    partikel.style.fontSize =
        (Math.random() * 12 + 12) + "px";

    partikel.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    container.appendChild(partikel);

    setTimeout(() => {
        partikel.remove();
    }, 10000);
}

setInterval(buatPartikel, 500);
