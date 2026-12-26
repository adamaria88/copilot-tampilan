// Menggambar visual dari teks pendek di <pre id="v">.
(() => {
const CSS = `:root{color-scheme:light dark;--garisbantu:light-dark(#DDE1E5,#454b51);--lalu:light-dark(#1F2933,#F5F5F5);--merah:light-dark(#C2303A,#FF5C5C);--hijau:light-dark(#1F7A3D,#2EE59D);--biru:light-dark(#0B6BCB,#3B9EFF);--m1:#E9636A;--m2:#F3A0A0;--m3:#F9CDCA;--kotakkuning:light-dark(color-mix(in srgb,#F5C84B 25%,Canvas),color-mix(in srgb,#F5C84B 30%,Canvas));--kotakbiru:light-dark(color-mix(in srgb,#8FC3E8 25%,Canvas),color-mix(in srgb,#8FC3E8 30%,Canvas))}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:Canvas;color:CanvasText;font:16px/1.5 var(--font-sans,system-ui,sans-serif)}
main{max-width:820px;margin:auto;padding:28px 20px 40px}
h1{font-size:clamp(26px,5vw,36px);line-height:1.15;margin:0 0 24px;text-wrap:balance}h2{font-size:19px;line-height:1.3;margin:10px 0 12px}p{margin:0}
small{font-size:14px;display:block;margin-top:24px}main>small{font-size:12px;color:color-mix(in srgb,CanvasText 60%,Canvas)}
.neg{color:var(--merah)}.pos{color:var(--hijau)}.net{color:var(--biru)}
.sorot{font-size:22px;line-height:1.35;margin-top:24px}.cek{background:rgba(250,204,21,.8);color:#1F1A00;padding:14px 16px;margin-top:24px}
a{color:var(--biru)}.cek a{color:inherit}
i{display:block;background:var(--biru)}i.lalu{background:var(--lalu)}
.alur{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}.alur>div{position:relative}.alur>div+div::before{content:"→";position:absolute;left:-26px;top:2px;font-size:22px}
.alur svg{width:36px;height:36px;display:block;fill:none;stroke:var(--biru);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.alur p{border-top:1px solid var(--garisbantu);padding:10px 0}.alur b{display:block;font-size:24px;line-height:1.2}
.tugas{display:grid;grid-template-columns:48px 1fr 190px;gap:16px;border-top:1px solid var(--garisbantu);padding:18px 0}.tugas>b{font-size:36px;line-height:1;color:color-mix(in srgb,CanvasText 20%,Canvas)}.tugas h2{margin:0 0 4px}.tugas>div:last-child{text-align:right;color:CanvasText}.tugas strong{display:block;font-size:24px;line-height:1.2}
.kunci{display:flex;gap:20px;margin:0 0 14px;font-size:14px}.kunci span{display:flex;align-items:center;gap:8px}.kunci i{width:22px;height:9px}
.banding{display:grid;grid-template-columns:180px 1fr 120px 56px;gap:16px;align-items:center;border-top:1px solid var(--garisbantu);padding:12px 0}.banding span{display:block;font-size:14px}.banding i{height:9px;min-width:2px;margin:3px 0}.banding>:nth-child(4n+3),.banding>:nth-child(4n){text-align:right}
.bagian{display:grid;gap:4px;font-weight:600}.bagian i{height:18px;margin-bottom:8px}.bagian b{display:block;font-size:24px;line-height:1.3}
.angka{font-size:clamp(40px,10vw,64px);line-height:1;font-weight:700;margin:0 0 10px}
.chat{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:start;margin:0 0 24px}.chat p{border-radius:16px;padding:12px 16px;background:var(--kotakkuning)}.chat p:last-child{background:var(--kotakbiru)}.chat .tanya{grid-column:1/-1;justify-self:end;background:light-dark(#EEF1F4,#33383d)}.chat small{margin:0}
table{width:100%;border-collapse:collapse}th,td{text-align:left;vertical-align:top;padding:12px 16px 12px 0;border-bottom:1px solid var(--garisbantu)}
@media(max-width:640px){.alur{grid-template-columns:1fr;gap:40px}.alur>div+div::before{content:"↓";left:0;top:-34px}.tugas{grid-template-columns:36px 1fr}.tugas>div:last-child{grid-column:2;text-align:left}.banding{grid-template-columns:1fr auto;gap:6px 12px}.banding>:nth-child(2){grid-column:1/-1;order:3}.banding>:nth-child(3){order:4;text-align:left}.banding:has(>:nth-child(5))>*{order:0}.banding:has(>:nth-child(5))>:nth-child(4n+1),.banding:has(>:nth-child(5))>:nth-child(4n+2){grid-column:1/-1}.banding:has(>:nth-child(5))>:nth-child(4n+3){text-align:left}.chat{grid-template-columns:1fr}.bagian{grid-template-columns:1fr!important}}`;
const IKON = {
  cari: '<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/>',
  posisi: '<path d="M4 5h10M4 12h10M4 19h10M19 5v14M16 16l3 3 3-3"/>',
  klik: '<path d="M6 3l12 9-5.5 1 3 6-2.5 1.2-3-6L6 18z"/>',
  orang: '<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 4-8 8-8s8 3 8 8"/>',
  dokumen: '<path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/>',
  uang: '<path d="M3 6h18v12H3z"/><circle cx="12" cy="12" r="3"/>',
  kirim: '<path d="M3 11l18-8-7 18-3-7z"/>',
  selesai: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'
};
const WARNA = {
  neg: ['var(--m1)', 'var(--m2)', 'var(--m3)'],
  pos: ['#5E9E45', '#9CCB88', '#CFE6C4'],
  '': ['#4A90C8', '#8FC3E8', '#CBE2F3']
};
// Batas data yang kalimatnya selalu sama. Claude cukup menulis kodenya di sel kedua @sumber.
const BATAS = {
  internal: ['Angka internal, jangan dibagikan ke luar.', 'Internal numbers, do not share them outside.'],
  biaya: ['Biaya belum tentu mencakup semua campaign.', 'The cost may not cover all campaigns.'],
  kasar: ['Persen per channel itu hitungan kasar: yang daftar dan yang jadi user belum tentu orang yang sama.', 'The percent per channel is a rough count: sign-ups and new users may not be the same people.'],
  balik: ['Balik modal memakai untung rata-rata semua channel, dan hanya benar kalau untung itu berulang tiap bulan.', 'The payback uses the average profit of all channels, and is only right if that profit repeats each month.'],
  sebab: ['Penyebabnya belum terbukti.', 'The cause is not proven.'],
  skor: ['Diukur seminggu sekali. Tes otomatis, bukan data pengunjung asli. Beda di bawah 10 poin itu naik turun biasa.', 'Measured once a week. Automatic test, not real visitor data. A difference below 10 points is normal.']
};
const KODE = `(?:${Object.keys(BATAS).join('|')})`;
const aman = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const teks = (s = '') => aman(s).replace(/( \| )+/g, ', ').replace(/\([+\-−]\)\s*(?=\d|Rp)/g, '').replace(/\+(?=[\d.,]+ (?:ke|to) )/g, '').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
// Tanda di depan angka menentukan warnanya. "(-)" dan "(+)" dipakai bila angkanya tidak bertanda, seperti posisi di Google.
let persen = new Set(); // perubahan di baris @banding, seperti "−78%"
const nilai = (s = '') => {
  // "(-)78%" adalah penurunan bila @banding di visual yang sama turun 78%. Tingkat seperti "(-)4,8%" tetap tanpa tanda.
  const p = s.match(/^\(([+\-−])\)\s*(\d+%)/), t = p && (p[1] === '+' ? '+' : '−') + p[2];
  if (persen.has(t)) s = t + s.slice(p[0].length);
  const paksa = s.match(/^\(([+\-−])\)\s*/);
  const tanda = paksa ? paksa[1] : (s.match(/^[+\-−](?=\s*(?:Rp)?\s*\d)/) || [''])[0];
  return { kelas: tanda === '+' ? 'pos' : tanda ? 'neg' : '', isi: teks(paksa ? s.slice(paksa[0].length) : s).replace(/^-/, '−') };
};
let en = false; // jawaban berbahasa Inggris
let sebab = true; // false bila visualnya sudah menulis bahwa sebabnya belum pasti, atau bila sebabnya terukur seperti di skor web
const angka = (s = '') => {
  const m = s.match(/\d[\d.,]*/);
  if (!m) return 0;
  let a = m[0].replace(/[.,]$/, '');
  a = /^\d{1,3}([.,]\d{3})+([.,]\d{1,2})?$/.test(a) && !/^0/.test(a)
    ? a.replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.') : a.replace(',', '.');
  const kali = /(miliar|billion|bn)\b/i.test(s) ? 1e9 : /\d\s?M\b/.test(s) ? (en ? 1e6 : 1e9) : /(juta|jt|million)\b/i.test(s) ? 1e6 : /(ribu|rb|thousand|k)\b/i.test(s) ? 1e3 : 1;
  return parseFloat(a) * kali;
};
// "(Nov)" adalah periode, "(Target)" dan "(Desktop)" bukan.
const WAKTU = /\b(jan(uari)?|feb(ruari)?|mar(et)?|apr(il)?|mei|may|jun[ie]?|jul[iy]?|agu(stus)?|aug(ust)?|sep(t|tember)?|okt(ober)?|oct(ober)?|nov(ember)?|des(ember)?|dec(ember)?|hari|minggu|bulan|tahun|kemarin|days?|weeks?|months?|years?)\b/i;
const hanyaAngka = (s = '') => /^(Rp ?)?\d[\d.,]*( ?(%|[a-z]+))?$/i.test(s);
const KE = /\s*(?:→|->|\bke\b|\bto\b)\s*/;
const perubahan = (s = '') => /^\(?[+\-−]/.test(s);
const pisah = r => r.length === 1 && /^-+$/.test(r[0]);
const ribuan = (s = '') => s.replace(/^((?:Rp ?)?)([1-9]\d{4,})(?![\d.,])/i, (_, a, n) => a + n.replace(/\B(?=(\d{3})+$)/g, en ? ',' : '.'));
// Claude sesekali menulis @banding tanpa judul kolom, tanpa baris kecil, atau dengan "vs" (uji 26 Des 2026). Angkanya tidak boleh hilang.
const susun = (k, b, isi) => {
  const sel = k.split(' | '); // baris pertama yang tertulis di baris judul
  const awal = sel.length > 2 && sel.slice(0, 2).every(s => s[0] === '(') ? 2 : 0;
  if (sel.length > 2 && sel.slice(awal + 1).some(hanyaAngka)) b.unshift(sel.slice(awal)), k = sel.slice(0, awal).join(' | ');
  // "23.600 ke 20.100" di satu sel adalah dua angka, kecuali bila angkanya sudah ada di sel berikutnya.
  b = b.map(r => {
    const n = r.findIndex((s, i) => i && s.split(KE).length === 2 && s.split(KE).every(hanyaAngka));
    return n < 1 || n > 2 || r.slice(n + 1).some(s => hanyaAngka(s) && !/%$/.test(s)) ? r : [r[0], n === 2 ? r[1] : '', ...r[n].split(KE), ...r.slice(n + 1)];
  });
  if (!k && b[0] && b[0].length === 2 && b[0].every(s => s[0] === '(' || /^(target|tercapai|sebelum|terbaru)/i.test(s))) k = b.shift().join(' | ');
  let kunci = k.split(/ \| | vs\.? /i).filter(Boolean), judul = '';
  b = b.map(r => !pisah(r) && hanyaAngka(r[1]) && hanyaAngka(r[2]) && (r.length === 3 || (r.length === 4 && perubahan(r[3]))) ? [r[0], '', ...r.slice(1)] : r);
  const dua = kunci.length === 2 || b.some(r => /\d/.test(r[2] || '') && /\d/.test(r[3] || '') && !perubahan(r[3]) && /%/.test(r[2]) === /%/.test(r[3]));
  if (kunci.length !== 2) {
    judul = kunci.join(' | ');
    kunci = /\btarget\b/i.test(isi.replace(/^@sumber.*$/gm, '')) ? (en ? ['First number', 'Second number'] : ['Angka pertama', 'Angka kedua']) : en ? ['Before', 'Latest'] : ['Sebelumnya', 'Terbaru'];
  } else {
    const kurung = kunci.every(s => s[0] === '('), polos = kunci.map(s => s.replace(/^\((.*)\)$/, '$1'));
    const periode = polos.every(s => /\d/.test(s) || WAKTU.test(s)) && (kurung || polos.some(s => WAKTU.test(s))) && !/target|tercapai|reached|sebelum|terbaru|before|latest|previous/i.test(k);
    kunci = periode ? polos.map((s, n) => `${(en ? ['Before', 'Latest'] : ['Sebelumnya', 'Terbaru'])[n]} (${s})`) : polos;
  }
  return [{ judul, kunci: dua && kunci }, dua ? b.map(r => r.map((s, n) => n === 2 || n === 3 ? ribuan(s) : s)) : b];
};
// Kolom perubahan yang kosong dihitung dari dua angkanya. Persen dan posisi tidak: selisihnya bukan persen.
const ubah = r => {
  const a = angka(r[2]), b = angka(r[3]);
  // "41%" tanpa tanda di kolom perubahan mendapat tandanya bila hitungannya cocok.
  if (/^\d[\d.,]*%$/.test(r[4] || '') && a && b !== a && Math.abs(Math.abs(b / a - 1) * 100 - angka(r[4])) <= 1) return (b > a ? '+' : '−') + r[4];
  if (r[4] || !a || !/\d/.test(r[3] || '') || /%/.test(r[2] + r[3]) || /posisi|urutan|position|rank/i.test(r[0])) return r[4];
  const p = Math.round((b / a - 1) * 100);
  return (p > 0 ? '+' : p < 0 ? '−' : '') + Math.abs(p) + '%';
};
const batang = (v, maks, kelas) => `<i${kelas} style="width:${maks ? +(100 * v / maks).toFixed(1) : 0}%"></i>`;

const NAMA = { peringatan: 'cek', perhatian: 'cek', alert: 'cek', warning: 'cek', perbandingan: 'banding', bandingkan: 'banding', catatan: 'sorot', table: 'tabel', source: 'sumber' };
const BLOK = {
  lain: (k, b) => [[k], ...b].map(r => r.filter(Boolean)).filter(r => r.length).map(r => `<p>${r.map(teks).join(' ')}</p>`).join(''),
  sorot: k => `<p class="sorot">${teks(k)}</p>`,
  tebakan: k => `<p class="sorot"><em>${teks(k)}</em></p>`,
  cek: k => `<p class="cek">${/^(perlu dicek|needs a check)/i.test(k) ? '' : en ? 'Needs a check: ' : 'Perlu dicek: '}${teks(k)}</p>`,
  sumber: k => {
    // Kode boleh tertulis dalam kurung atau sesudah koma, bukan hanya di sel kedua.
    const [asal, ...sel] = k.replace(new RegExp(`\\s*[,.;(]\\s*(${KODE}(?:\\s*[,;]\\s*${KODE})*)\\)?\\.?(?= \\| |$)`, 'i'), ' | $1').split(' | '), kode = sel.join(', ').replace(/^\((.*)\)$/, '$1');
    const batas = []; // kode, lalu batas dengan kata-kata Claude sendiri, yang boleh memuat koma dan titik
    const bebas = kode.replace(new RegExp(`(^|[,.;])\\s*(${KODE})\\s*(?=[,.;]|$)`, 'gi'), (_, a, n) => ((sebab || !/sebab/i.test(n)) && batas.push(BATAS[n.toLowerCase()][+en]), '')).replace(/^[\s,.;]+/, '');
    if (/pagespeed|lighthouse/i.test(asal) && !batas.includes(BATAS.skor[+en])) batas.push(BATAS.skor[+en]);
    if (bebas) batas.push(teks(bebas[0].toUpperCase() + bebas.slice(1)) + (/[.!?]$/.test(bebas) ? '' : '.'));
    return `<small>${teks(asal)}${batas.length ? (/[.!?]$/.test(asal) ? ' ' : '. ') + batas.join(' ') : ''}</small>`;
  },
  angka: (k, b) => `<p class="angka">${teks(k)}</p>` + b.map(r => `<p>${r.map(teks).join(' ')}</p>`).join(''),
  tugas: (k, b) => b.map(([h, p, v, ...t], n) => {
    const x = nilai(v);
    return `<div class="tugas"><b>${n + 1}</b><div><h2>${teks(h)}</h2><p>${teks(p)}</p></div><div><strong class="${x.kelas}">${x.isi}</strong>${teks(t.join(', '))}</div></div>`;
  }).join(''),
  alur: (k, b) => '<div class="alur">' + b.map(r => r.length < 4 && !IKON[r[0].toLowerCase()] ? ['', ...r] : r).map(([i, h, v, t]) => {
    const x = nilai(v);
    return `<div><svg viewBox="0 0 24 24">${IKON[i.toLowerCase()] || IKON.selesai}</svg><h2>${teks(h)}</h2><p>${x.isi ? `<b class="${x.kelas}">${x.isi}</b>` : ''}${teks(t)}</p></div>`;
  }).join('') + '</div>',
  banding: (k, b, ke) => {
    const { judul, kunci } = k, dua = !!kunci;
    // Satu skala per kelompok baris, per satuan, per hari atau total, dan yang lihat, kunjungan, atau lainnya. Baris "--" memulai kelompok baru. Rupiah dan jumlah orang tidak pernah berbagi skala.
    const satuan = r => (/(per |\/ ?)(hari|day)/i.test(r[0]) ? 'hari ' : '') + (/yang lihat|dilihat|tayangan|views|impressions/i.test(r[0]) ? 'lihat ' : /kunjungan|pengunjung|visit|session/i.test(r[0]) ? 'kunjungan ' : '') + (/Rp/i.test(r[2]) || /biaya|cost|budget/i.test(r[0]) ? 'rp' : /%/.test(r[2]) ? '%' : (/juta|jt|ribu|rb|miliar|million|thousand/i.test(r[2]) ? 'besar ' : '') + (r[2] || '').replace(/[\d.,\s+−-]|juta|jt|ribu|rb|miliar|million|thousand/gi, '').toLowerCase());
    const maks = {}, isi = {};
    let k0 = 0;
    const kelompok = b.map(r => pisah(r) ? (k0++, '') : k0 + satuan(r));
    b.forEach((r, i) => {
      const n = kelompok[i];
      if (n) maks[n] = Math.max(maks[n] || 0, angka(r[2]), dua ? angka(r[3]) : 0), isi[n] = (isi[n] || 0) + 1;
    });
    return (judul ? `<div class="kunci">${teks(judul)}</div>` : '') + (dua ? `<div class="kunci"><span><i class="lalu"></i>${teks(kunci[0])}</span><span><i></i>${teks(kunci[1])}</span></div>` : '') +
      b.map((r, i) => {
        const n = kelompok[i];
        if (!n) return '';
        const x = nilai(dua ? ubah(r) : r[3]);
        return `<div class="banding"><div><b>${teks(r[0]).replace(/\s*!$/, en ? ' (a rise is bad)' : ' (naik itu jelek)')}</b><span>${teks(r[1])}</span></div><div>` +
          (dua && !r[3] ? '' : dua ? batang(angka(r[2]), maks[n], ' class="lalu"') + batang(angka(r[3]), maks[n], '') : isi[n] > 1 ? batang(angka(r[2]), maks[n], '') : '') + // angka tunggal tanpa pembanding selalu tampak penuh
          `</div><div>${dua && r[3] ? `${teks(r[2])} ${ke} ${teks(r[3])}` : teks(r[2])}</div><b class="${x.kelas}">${x.isi}</b></div>`;
      }).join('');
  },
  bagian: (k, b) => {
    const n = {};
    return `<div class="bagian" style="grid-template-columns:${b.map(r => angka(r[0]) + 'fr').join(' ')}">` + b.map(([v, t]) => {
      const x = nilai(v), w = WARNA[x.kelas], u = n[x.kelas] = (n[x.kelas] ?? -1) + 1;
      return `<div><i style="background:${w[Math.min(u, 2)]}"></i><b class="${x.kelas}">${x.isi}</b>${teks(t)}</div>`;
    }).join('') + '</div>';
  },
  garis: (k, b, ke) => {
    if (b.length < 2) return BLOK.lain(k, b);
    const v = b.map(r => angka(r[1])), maks = Math.max(...v), min = Math.min(...v);
    const besar = 10 ** Math.floor(Math.log10(maks || 1)), awal = min > maks / 2 ? Math.floor((min - (maks - min) / 2) / besar * 10) * besar / 10 : 0;
    const x = n => +(20 + n * 616 / (b.length - 1)).toFixed(1), y = a => +(190 - (a - awal) / (maks - awal || 1) * 150).toFixed(1);
    const t = v.map((a, n) => `${x(n)},${y(a)}`), putus = b.findIndex(r => r[2]), z = putus > 0 ? putus : b.length, akhir = b.length - 1;
    const titik = n => `<circle cx="${x(n)}" cy="${y(v[n])}" r="7" fill="var(--biru)"/><text x="${x(n)}" y="${y(v[n]) - 18}"${n ? ' text-anchor="middle"' : ''} font-weight="600">${teks(b[n][1])}</text><text x="${x(n)}" y="222"${n ? ' text-anchor="middle"' : ''}>${teks(b[n][0])}</text>`;
    const catatan = [awal && `${en ? 'The axis starts at' : 'Sumbu mulai dari'} ${awal.toLocaleString(en ? 'en' : 'id')}.`, z < b.length && (en ? 'Dashed line: incomplete data.' : 'Garis putus-putus: data belum lengkap.')].filter(Boolean).join(' ');
    return `<svg viewBox="0 0 680 236" style="width:100%;overflow:visible;font-size:16px" fill="CanvasText"><path d="M20 190H636" stroke="var(--garisbantu)"/><g fill="none" stroke="var(--biru)" stroke-width="5" stroke-linejoin="round"><polyline points="${t.slice(0, z).join(' ')}"/>${z < b.length ? `<polyline points="${t.slice(z - 1).join(' ')}" stroke-dasharray="9 7"/>` : ''}</g>${titik(0)}${titik(akhir)}</svg>${catatan ? `<small>${catatan}</small>` : ''}`;
  },
  chat: (k, b, ke) => `<div class="chat"><p class="tanya">${teks(k)}</p>` + b.map((r, n) => `<p><small>${[en ? 'Before' : 'Sebelum', en ? 'After' : 'Sesudah'][n] || ''}</small>${r.map(teks).join(' | ')}</p>`).join('') + '</div>',
  tabel: (k, b) => `<table><tr>${k.split(' | ').map(h => `<th>${teks(h)}</th>`).join('')}</tr>${b.map(r => `<tr>${r.map(c => { const x = nilai(c); return `<td${x.kelas ? ` class="${x.kelas}"` : ''}>${x.isi}</td>`; }).join('')}</tr>`).join('')}</table>`
};

// Pengaman: sel yang katanya tidak ada di gambar ditulis sebagai paragraf, supaya salah tulis tidak pernah menghilangkan isi.
const kata = s => (s.toLowerCase().match(/\p{L}{3,}|\d[\d.,]*/gu) || []).map(w => w.replace(/[.,]/g, ''));
const hilang = (isi, html) => {
  const ada = new Set(kata(html.replace(/<a href="([^"]*)"[^>]*>/g, ' $1 ').replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' ')));
  let nama = '';
  return isi.split('\n').flatMap(b => {
    const m = b.match(/^@(\w+):?\s*(.*)$/);
    if (m) nama = NAMA[m[1].toLowerCase()] || m[1].toLowerCase();
    if (nama === 'garis' && !m) return []; // grafik garis hanya menulis titik pertama dan terakhir
    return (m ? m[2] : b).split(' | ').filter((s, n) => !(nama === 'alur' && !n && IKON[s.toLowerCase()]) &&
      kata(nama === 'sumber' ? s.replace(new RegExp(`\\b${KODE}\\b`, 'gi'), '') : s).some(w => !ada.has(w)));
  });
};

const gambar = () => {
  const asal = document.getElementById('v');
  if (!asal) return;
  // Rapikan dulu: pagar kode, tebal markdown, "|" tanpa spasi atau di ujung baris, dan sumber tanpa "@".
  const isi = asal.textContent.replace(/\*\*/g, '').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('```'))
    .map(s => (s[0] === '|' ? s.replace(/^\|\s*|\s*\|$/g, '') : s).replace(/\s*\|\s*/g, ' | ').trim().replace(/^(?=(sumber|source)\s*:)/i, '@sumber ')).join('\n'), blok = [];
  en = /^@(sumber|source):? Source/im.test(isi);
  sebab = !/pagespeed|lighthouse/i.test(isi) && !/sebab\w*[^.|\n]{0,40}\bbelum\b|\bbelum (tahu|diketahui)\b|\bcause\b[^.|\n]{0,40}\b(not|unknown)\b/i.test(isi.replace(/^@(cek|sumber).*$/gm, '')); // @cek bicara tentang pencatatan, bukan tentang temuan utamanya
  for (const b of isi.split('\n')) {
    const m = b.match(/^@(\w+):?\s*(.*)$/), nama = m && (NAMA[m[1].toLowerCase()] || m[1].toLowerCase());
    if (b.startsWith('# ')) blok.push(['', `<h1>${teks(b.slice(2))}</h1>`]);
    else if (m) blok.push([BLOK[nama] ? nama : 'lain', m[2], []]);
    else if (blok.length && blok[blok.length - 1][2] && !/^(sorot|tebakan|cek|sumber)$/.test(blok[blok.length - 1][0])) blok[blok.length - 1][2].push(b.split('|').map(s => s.trim()));
    else blok.push(['', `<p>${teks(b)}</p>`]);
  }
  for (const x of blok) if (x[2]) x[2] = x[2].filter(r => r.length < 2 || !r.every(s => /^:?-{2,}:?$/.test(s))); // pemisah tabel markdown
  for (const x of blok) if (/^(tugas|alur|bagian|garis)$/.test(x[0]) && x[1].includes(' | ')) x[2].unshift(x[1].split(' | ')), x[1] = ''; // baris pertama yang tertulis di baris "@"
  for (const x of blok) if (x[0] === 'banding') x.splice(1, 2, ...susun(x[1], x[2], isi));
  persen = new Set(blok.filter(([n, k]) => n === 'banding' && k.kunci).flatMap(([, , r]) => r.map(ubah)));
  const bagian = blok.map(([n, k, r]) => n ? BLOK[n](k, r, en ? 'to' : 'ke') : k), sisa = hilang(isi, bagian.join(' '));
  if (sisa.length) bagian.splice(blok[blok.length - 1][0] === 'sumber' ? -1 : bagian.length, 0, ...sisa.map(s => `<p>${teks(s)}</p>`));
  // Alamat web panjang boleh pindah baris sesudah "/", supaya tabel tidak melebar di HP. SVG dilewati: <wbr> di dalamnya menelan sisa tulisan.
  const html = bagian.join('').replace(/<svg[^]*?<\/svg>|>[^<]+/g, t => t[0] === '<' ? t : t.replace(/[^\s>]{20,}/g, s => s.replace(/([\w.-])\/(?=[\w-])/g, '$1/<wbr>')));
  const gaya = document.createElement('style'), utama = document.createElement('main');
  gaya.textContent = CSS;
  utama.innerHTML = html;
  asal.replaceWith(gaya, utama);
};
document.readyState === 'loading' ? addEventListener('DOMContentLoaded', gambar) : gambar();
})();
