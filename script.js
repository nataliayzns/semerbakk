// Ganti dengan nomor WhatsApp toko: awali 62, tanpa tanda + dan spasi
const NOMOR_WA = "6289674846295";

document.documentElement.classList.add("js");
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); setTimeout(() => e.target.classList.remove("rv", "in"), 1600); } }), { threshold: 0.15 });
document.querySelectorAll(".rv").forEach((el) => io.observe(el));

document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  const t = document.querySelector(a.getAttribute("href"));
  if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
}));

document.querySelectorAll("[data-pesan]").forEach((a) => {
  a.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(a.dataset.pesan)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const HARGA = 15000, PAKET = 39000;
const GRATIS_ONGKIR_MIN = 6; // minimal jumlah pouch untuk gratis ongkir (ubah di sini)
const $ = (id) => document.getElementById(id);
const val = (id) => $(id).value.trim();
const baris = [...document.querySelectorAll(".line")];
const jml = (b) => Number(b.querySelector("output").textContent);
const isi = (b, n) => (b.querySelector("output").textContent = Math.max(0, Math.min(99, n)));

function hitung() {
  const items = baris.filter(jml).map((b) => ({ aroma: b.dataset.aroma, n: jml(b) }));
  const n = items.reduce((s, i) => s + i.n, 0);
  const total = Math.floor(n / 3) * PAKET + (n % 3) * HARGA;
  return { items, n, total, hemat: n * HARGA - total };
}
function ringkas(el) {
  const h = hitung();
  el.textContent = "";
  if (!h.n) { el.textContent = "Keranjang masih kosong."; return; }
  const row = (a, b, cls) => {
    const d = document.createElement("div"), x = document.createElement("span"), y = document.createElement("b");
    d.className = cls || ""; x.textContent = a; y.textContent = b; d.append(x, y); el.append(d);
  };
  h.items.forEach((i) => row(`${i.aroma} × ${i.n}`, rp(i.n * HARGA)));
  if (h.hemat) row("Hemat paket isi 3", "−" + rp(h.hemat));
  if ($("baru").checked) row("Voucher 10%", "dihitung saat konfirmasi");
  const kirim = $("kirimOpsi").value === "kirim", gratis = h.n >= GRATIS_ONGKIR_MIN;
  if (kirim && gratis) row("Ongkir", "GRATIS");
  row(kirim && !gratis ? "Total (belum ongkir)" : "Total", rp(h.total), "tot");
}
const semua = () => {
  ["ringkas", "ringkas2", "ringkas3"].forEach((id) => ringkas($(id)));
  const n = hitung().n;
  $("hint").textContent = !n ? "" : n >= GRATIS_ONGKIR_MIN ? "Selamat, ongkir gratis untuk pesanan ini." : `Tambah ${GRATIS_ONGKIR_MIN - n} pouch lagi untuk gratis ongkir.`;
};

function go(k) {
  let e = "";
  if (k > 1 && !hitung().n) e = "Pilih minimal 1 pouch.";
  if (!e && k > 2) {
    if (!val("nama") || !/^[0-9+\s-]{9,}$/.test(val("hp"))) e = "Isi nama dan nomor WhatsApp yang benar.";
    else if ($("kirimOpsi").value === "kirim" && !val("alamat")) e = "Isi alamat lengkap.";
  }
  if (e) { document.querySelector(`[data-err="${k > 2 ? 2 : 1}"]`).textContent = e; return; }
  document.querySelectorAll(".err").forEach((p) => (p.textContent = ""));
  document.querySelectorAll(".step").forEach((s) => s.classList.toggle("on", Number(s.dataset.step) === k));
  document.querySelectorAll(".steps li").forEach((li, i) => li.classList.toggle("on", i < k));
  semua();
  $("form").scrollIntoView({ behavior: "smooth" });
}
document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(Number(b.dataset.go))));
document.querySelectorAll(".qty button").forEach((b) => b.addEventListener("click", () => {
  const baris1 = b.closest(".line");
  isi(baris1, jml(baris1) + Number(b.dataset.d));
  semua();
}));
$("baru").addEventListener("change", semua);
$("kirimOpsi").addEventListener("change", () => { $("alamatWrap").hidden = $("kirimOpsi").value === "ambil"; semua(); });
document.querySelectorAll("[data-tambah]").forEach((b) => b.addEventListener("click", () => {
  const t = baris.find((x) => x.dataset.aroma === b.dataset.tambah);
  isi(t, jml(t) + 1);
  go(1);
}));
$("paket").addEventListener("click", () => { baris.forEach((b) => isi(b, 1)); go(1); });

$("buat").addEventListener("click", () => {
  const h = hitung();
  if (!h.n) return go(1);
  const no = "SMB-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000);
  const bayar = document.querySelector('input[name="bayar"]:checked').value;
  const ambil = $("kirimOpsi").value === "ambil";
  const p = { no, waktu: new Date().toISOString(), ...h, nama: val("nama"), hp: val("hp"), ambil, alamat: val("alamat"), catatan: val("catatan"), bayar, voucher: $("baru").checked, status: "Menunggu pembayaran" };
  try {
    const l = JSON.parse(localStorage.getItem("pesanan") || "[]");
    l.push(p);
    localStorage.setItem("pesanan", JSON.stringify(l));
  } catch (err) {}
  $("noPesan").textContent = no;
  $("caraBayar").textContent = bayar === "Bayar di tempat"
    ? "Bayar saat barang diterima atau diambil. Tekan tombol di bawah supaya admin menyiapkan pesanan Anda."
    : `Tekan tombol di bawah. Admin akan mengirim ${bayar === "QRIS" ? "kode QRIS" : "nomor rekening"} lewat WhatsApp, lalu pesanan diproses setelah pembayaran diterima.`;
  const teks = [`Halo Semerbak, saya sudah membuat pesanan ${no}:`, ...h.items.map((i) => `- ${i.aroma}: ${i.n} pouch`), `Total: ${rp(h.total)}${ambil || h.n >= GRATIS_ONGKIR_MIN ? "" : " (belum ongkir)"}`, !ambil && h.n >= GRATIS_ONGKIR_MIN ? "Ongkir: GRATIS" : "", p.voucher ? "Klaim voucher pelanggan baru 10%" : "", `Pembayaran: ${bayar}`, `Nama: ${p.nama}`, `No. HP: ${p.hp}`, ambil ? "Ambil di tempat: Jl. Pasir Kumeli, Baros, Cimahi Tengah" : `Alamat: ${p.alamat}`, `Catatan: ${p.catatan || "-"}`].filter(Boolean).join("\n");
  $("kirimWA").href = NOMOR_WA.includes("X") ? "#" : `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`;
  go(4);
});
$("lagi").addEventListener("click", () => { baris.forEach((b) => isi(b, 0)); $("baru").checked = false; go(1); });
semua();

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const prog = document.getElementById("prog");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

if (!calm && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-8px)`;
    });
    c.addEventListener("pointerleave", () => (c.style.transform = ""));
  });
}

const harga = document.getElementById("harga");
new IntersectionObserver((es, o) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  o.disconnect();
  if (calm) return;
  const t0 = performance.now();
  (function f(t) {
    const p = Math.min((t - t0) / 1200, 1);
    harga.textContent = rp(Math.round(39000 * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}), { threshold: 0.6 }).observe(harga);
