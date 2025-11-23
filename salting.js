const crypto = require("crypto");

// Fungsi untuk melakukan hashing + salt
function hashPassword(password) {
  // Buat salt acak sepanjang 16 byte
  const salt = crypto.randomBytes(16);

  // Hash password dengan salt menggunakan SHA-256
  const hash = crypto.createHash("sha256").update(salt).update(password).digest();

  // Gabungkan salt + hash, lalu ubah jadi Base64 agar mudah disimpan
  const stored = Buffer.concat([salt, hash]).toString("base64");
  return stored;
}

// Fungsi untuk verifikasi password
function verifyPassword(passwordToCheck, storedHash) {
  // Decode base64
  const decoded = Buffer.from(storedHash, "base64");

  // Pisahkan salt dan hash
  const salt = decoded.subarray(0, 16);
  const originalHash = decoded.subarray(16);

  // Hash ulang password input
  const checkHash = crypto.createHash("sha256").update(salt).update(passwordToCheck).digest();

  // Bandingkan hash byte demi byte
  return crypto.timingSafeEqual(checkHash, originalHash);
}

// Demo penggunaan
const passwordAsli = "RahasiaBanget123";
const hashed = hashPassword(passwordAsli);
console.log("Hasil Hash:", hashed);

// Coba verifikasi (bisa ubah input)
const inputUser = "RahasiaBanget123"; // ubah jadi salah untuk tes
if (verifyPassword(inputUser, hashed)) {
  console.log("Password cocok! Akses diizinkan.");
} else {
  console.log("Password salah! Akses ditolak.");
}
