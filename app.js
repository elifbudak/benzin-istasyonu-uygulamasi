// ── Fiyatlar ───────────────────────────────────────
const fiyatlar = {
    dizel:  24.53,
    benzin: 22.25,
    lpg:    11.10,
};

const fiyatLabels = {
    dizel:  'Dizel',
    benzin: 'Benzin',
    lpg:    'LPG',
};

// ── Element Refs ───────────────────────────────────
const fuelBtns   = document.querySelectorAll('.fuel-btn');
const bakiyeInput = document.getElementById('bakiye');
const litreInput  = document.getElementById('litre');
const hesaplaBtn  = document.getElementById('hesaplaBtn');

const resultCard  = document.getElementById('resultCard');
const resFuel     = document.getElementById('resFuel');
const resLitre    = document.getElementById('resLitre');
const resTutar    = document.getElementById('resTutar');
const resBakiye   = document.getElementById('resBakiye');
const resKalanRow = document.getElementById('resKalanRow');
const resKalanLabel = document.getElementById('resKalanLabel');
const resKalan    = document.getElementById('resKalan');
const resultMsg   = document.getElementById('resultMsg');

// ── State ──────────────────────────────────────────
let seciliFuel = null;

// ── Fiyat Etiketleri ───────────────────────────────
document.getElementById('dizelFiyat').textContent  = fiyatlar.dizel.toFixed(2)  + ' ₺/L';
document.getElementById('benzinFiyat').textContent = fiyatlar.benzin.toFixed(2) + ' ₺/L';
document.getElementById('lpgFiyat').textContent    = fiyatlar.lpg.toFixed(2)    + ' ₺/L';

// ── Yakıt Seçimi ───────────────────────────────────
fuelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        fuelBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        seciliFuel = btn.dataset.fuel;
    });
});

// ── Hesapla ────────────────────────────────────────
hesaplaBtn.addEventListener('click', hesapla);

[bakiyeInput, litreInput].forEach(input => {
    input.addEventListener('keydown', e => { if (e.key === 'Enter') hesapla(); });
    input.addEventListener('input',   () => input.classList.remove('error'));
});

function hesapla() {
    const bakiye = parseFloat(bakiyeInput.value);
    const litre  = parseFloat(litreInput.value);
    let hata = false;

    if (!seciliFuel) {
        fuelBtns.forEach(b => shake(b));
        hata = true;
    }

    if (!bakiye || bakiye <= 0) {
        bakiyeInput.classList.add('error');
        shake(bakiyeInput);
        hata = true;
    }

    if (!litre || litre <= 0) {
        litreInput.classList.add('error');
        shake(litreInput);
        hata = true;
    }

    if (hata) return;

    const birimFiyat = fiyatlar[seciliFuel];
    const tutar      = litre * birimFiyat;
    const kalan      = bakiye - tutar;
    const yeterli    = tutar <= bakiye;

    // Sonuçları doldur
    resFuel.textContent   = fiyatLabels[seciliFuel];
    resLitre.textContent  = litre.toFixed(2) + ' L';
    resTutar.textContent  = tutar.toFixed(2) + ' ₺';
    resBakiye.textContent = bakiye.toFixed(2) + ' ₺';

    if (yeterli) {
        resKalanRow.className    = 'result-row highlight';
        resKalanLabel.textContent = 'Kalan Bakiye';
        resKalan.textContent     = kalan.toFixed(2) + ' ₺';
        resultMsg.className      = 'result-msg success';
        resultMsg.textContent    = '✓ Yeterli bakiye — işlem tamamlandı.';
    } else {
        resKalanRow.className    = 'result-row error-row';
        resKalanLabel.textContent = 'Eksik Tutar';
        resKalan.textContent     = Math.abs(kalan).toFixed(2) + ' ₺';
        resultMsg.className      = 'result-msg error';
        resultMsg.textContent    = '✕ Yetersiz bakiye — işlem gerçekleştirilemedi.';
    }

    resultCard.classList.add('visible');
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ── Shake ──────────────────────────────────────────
function shake(el) {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'shake 0.3s ease';
}