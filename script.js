// Ambil elemen input dan hasil
const nilai1 = document.getElementById('nilai1');
const nilai2 = document.getElementById('nilai2');
const hasil = document.getElementById('hasil');

// Tambahkan event listener agar hasil muncul otomatis
function hitung() {
  const angka1 = parseFloat(nilai1.value) || 0;
  const angka2 = parseFloat(nilai2.value) || 0;
  hasil.textContent = angka1 + angka2;
}

nilai1.addEventListener('input', hitung);
nilai2.addEventListener('input', hitung);
