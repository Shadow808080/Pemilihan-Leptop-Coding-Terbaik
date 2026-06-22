const defaultKriteria = [
  { kode:'C1', nama:'Harga',            bobot:0.20, jenis:'Cost'    },
  { kode:'C2', nama:'RAM',              bobot:0.25, jenis:'Benefit' },
  { kode:'C3', nama:'Prosesor (GHz)',   bobot:0.25, jenis:'Benefit' },
  { kode:'C4', nama:'Penyimpanan (GB)', bobot:0.15, jenis:'Benefit' },
  { kode:'C5', nama:'Baterai (jam)',    bobot:0.15, jenis:'Benefit' },
];

const defaultAlternatif = [
  { kode:'A1',  nama:'MacBook Pro 14 M3',       brand:'Apple',   ket:'Apple M3, 16GB RAM, 512GB SSD' },
  { kode:'A2',  nama:'Dell XPS 15 9530',        brand:'Dell',    ket:'Intel i7-13700H, 16GB, 512GB'  },
  { kode:'A3',  nama:'Lenovo ThinkPad X1 Carbon', brand:'Lenovo',  ket:'Intel i7-1365U, 16GB, 512GB'  },
  { kode:'A4',  nama:'ASUS ROG Zephyrus G14',   brand:'ASUS',    ket:'AMD R9-7940HS, 16GB, 1TB'      },
  { kode:'A5',  nama:'HP Spectre x360 14',      brand:'HP',      ket:'Intel i7-1355U, 16GB, 512GB'   },
  { kode:'A6',  nama:'Microsoft Surface Laptop 5', brand:'Microsoft', ket:'Intel i7-1265U, 16GB, 512GB' },
  { kode:'A7',  nama:'Razer Blade 15',          brand:'Razer',   ket:'Intel i9-13950HX, 32GB, 1TB'   },
  { kode:'A8',  nama:'Acer Swift X 14',         brand:'Acer',    ket:'AMD R7-7840U, 16GB, 512GB'     },
  { kode:'A9',  nama:'LG Gram 16',              brand:'LG',      ket:'Intel i7-1360P, 16GB, 512GB'   },
  { kode:'A10', nama:'Samsung Galaxy Book3 Pro',  brand:'Samsung', ket:'Intel i7-1360P, 16GB, 512GB'   },
  { kode:'A11', nama:'MSI Prestige 16 AI',      brand:'MSI',     ket:'Intel U7-155H, 32GB, 1TB'      },
  { kode:'A12', nama:'Huawei MateBook X Pro',    brand:'Huawei',  ket:'Intel i7-1360P, 16GB, 1TB'     },
  { kode:'A13', nama:'Xiaomi Mi Notebook Pro 14', brand:'Xiaomi',  ket:'Intel i7-12650H, 16GB, 512GB'  },
  { kode:'A14', nama:'ASUS ProArt Studiobook 16', brand:'ASUS',   ket:'AMD R9-7945HX, 32GB, 1TB'      },
  { kode:'A15', nama:'Lenovo IdeaPad Slim 5i',   brand:'Lenovo',  ket:'Intel i5-13420H, 8GB, 512GB'   },
];

// Default nilai (alternatif × kriteria)
const defaultNilai = {
  A1:  [32, 16, 3.5, 512,  18],
  A2:  [29, 16, 5.0, 512,  13],
  A3:  [27, 16, 5.2, 512,  15],
  A4:  [25, 16, 5.0, 1024, 10],
  A5:  [24, 16, 4.8, 512,  17],
  A6:  [22, 16, 4.7, 512,  19],
  A7:  [35, 32, 5.6, 1024, 10],
  A8:  [17, 16, 4.9, 512,  12],
  A9:  [20, 16, 4.7, 512,  22],
  A10: [23, 16, 4.7, 512,  17],
  A11: [28, 32, 5.4, 1024, 14],
  A12: [26, 16, 4.7, 1024, 16],
  A13: [18, 16, 4.9, 512,  11],
  A14: [30, 32, 5.1, 1024, 10],
  A15: [11, 8,  4.2, 512,  10],
};

// ============================================================
//  STATE & LOCALSTORAGE INIT
// ============================================================
const STORAGE_KEY = 'spk_laptop_state';
const savedData = localStorage.getItem(STORAGE_KEY);

// Ambil dari localStorage jika ada, jika tidak gunakan default
let state = savedData ? JSON.parse(savedData) : {
  kriteria:   JSON.parse(JSON.stringify(defaultKriteria)),
  alternatif: JSON.parse(JSON.stringify(defaultAlternatif)),
  nilai:      JSON.parse(JSON.stringify(defaultNilai)),
  hasilSAW:   null,
};

// Helper: Simpan state ke localStorage
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ============================================================
//  ANIMATED BACKGROUND (Canvas)
// ============================================================
(function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if(!canvas) return;
  const ctx    = canvas.getContext('2d');

  let W, H, particles = [], lines = [];
  const N_PART = 55;
  const COLORS = ['#3b82f6','#8b5cf6','#06b6d4','#10b981'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < N_PART; i++) {
    particles.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .45,
      vy: (Math.random() - .5) * .45,
      r:  Math.random() * 1.8 + .6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * .5 + .2,
    });
  }

  const codeFrags = [
    'function()', 'const x =', 'return true', 'SAW', 'SPK',
    'while(i<n)', 'arr.sort()', 'new Array()', 'Math.max',
    'for(let i)', '0.75', '1.00', 'V = Σwᵢrᵢⱼ', 'normalize()',
  ];
  for (let i = 0; i < 12; i++) {
    lines.push({
      text: codeFrags[i % codeFrags.length],
      x: Math.random() * W,
      y: Math.random() * H,
      vy: Math.random() * .35 + .12,
      alpha: Math.random() * .12 + .03,
      size: Math.random() * 4 + 9,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 140) {
          ctx.strokeStyle = `rgba(59,130,246,${.04 * (1 - dist / 140)})`;
          ctx.lineWidth = .7;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2,'0');
      ctx.fill();

      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });

    lines.forEach(l => {
      ctx.font = `${l.size}px 'JetBrains Mono', monospace`;
      ctx.fillStyle = `rgba(99,179,237,${l.alpha})`;
      ctx.fillText(l.text, l.x, l.y);
      l.y += l.vy;
      if (l.y > H + 20) { l.y = -20; l.x = Math.random() * W; }
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

// ============================================================
//  NAVIGATION
// ============================================================
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');

  const navItem = document.querySelector(`.nav-item[data-page="${name}"]`);
  if (navItem) navItem.classList.add('active');

  document.getElementById('sidebar')?.classList.remove('open');
  document.querySelector('.sidebar-overlay')?.classList.remove('open');

  if (name === 'kriteria')   renderKriteria();
  if (name === 'alternatif') renderAlternatif();
  if (name === 'nilai')      renderNilaiTable();
  if (name === 'perhitungan') document.getElementById('perhitungan-result').innerHTML = '';
  if (name === 'hasil')      renderHasil();
  if (name === 'dashboard')  updateDashboardStats();
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    showPage(item.dataset.page);
  });
});

const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');

if(sidebar && menuToggle) {
  const overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay';
  document.body.appendChild(overlay);

  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });
}

// ============================================================
//  TOAST & MODALS
// ============================================================
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.className = `toast show ${type}`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

function openModal(id) {
  const m = document.getElementById(id);
  if(m) m.classList.add('open');
}

function closeModal(id) {
  const m = document.getElementById(id);
  if(m) m.classList.remove('open');
}

document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', (e) => {
    if (e.target === el) closeModal(el.id);
  });
});

// ============================================================
//  DASHBOARD
// ============================================================
function updateDashboardStats() {
  const elKrit = document.getElementById('cnt-kriteria');
  const elAlt  = document.getElementById('cnt-alternatif');
  const elBest = document.getElementById('cnt-best');

  if(elKrit) elKrit.textContent = state.kriteria.length;
  if(elAlt)  elAlt.textContent  = state.alternatif.length;

  if (elBest) {
    if (state.hasilSAW && state.hasilSAW.length > 0) {
      elBest.textContent = state.hasilSAW[0].nama.split(' ').slice(0, 2).join(' ');
    } else {
      elBest.textContent = '—';
    }
  }
}

// ============================================================
//  KRITERIA
// ============================================================
function renderKriteria() {
  const tbody = document.getElementById('tbody-kriteria');
  if(!tbody) return;
  tbody.innerHTML = '';

  if (!state.kriteria.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-msg">Belum ada data kriteria.</td></tr>';
    return;
  }

  state.kriteria.forEach((k, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td><code style="color:#93c5fd;font-family:'JetBrains Mono',monospace;">${k.kode}</code></td>
      <td>${k.nama}</td>
      <td><strong style="color:#a78bfa;">${k.bobot}</strong></td>
      <td><span class="badge ${k.jenis === 'Benefit' ? 'badge-benefit' : 'badge-cost'}">${k.jenis}</span></td>
      <td style="display:flex;gap:8px;">
        <button class="btn-edit" onclick="editKriteria(${i})">✏️ Edit</button>
        <button class="btn-del"  onclick="confirmDelete('kriteria',${i})">🗑️ Hapus</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function openModal_kriteria_new() {
  document.getElementById('kriteria-edit-idx').value  = '';
  document.getElementById('inp-kode-kriteria').value  = `C${state.kriteria.length + 1}`;
  document.getElementById('inp-nama-kriteria').value  = '';
  document.getElementById('inp-bobot-kriteria').value = '';
  document.getElementById('inp-jenis-kriteria').value = 'Benefit';
  document.getElementById('modal-kriteria-title').textContent = 'Tambah Kriteria';
  openModal('modal-kriteria');
}

function editKriteria(i) {
  const k = state.kriteria[i];
  document.getElementById('kriteria-edit-idx').value  = i;
  document.getElementById('inp-kode-kriteria').value  = k.kode;
  document.getElementById('inp-nama-kriteria').value  = k.nama;
  document.getElementById('inp-bobot-kriteria').value = k.bobot;
  document.getElementById('inp-jenis-kriteria').value = k.jenis;
  document.getElementById('modal-kriteria-title').textContent = 'Edit Kriteria';
  openModal('modal-kriteria');
}

function saveKriteria() {
  const idx   = document.getElementById('kriteria-edit-idx').value;
  const kode  = document.getElementById('inp-kode-kriteria').value.trim();
  const nama  = document.getElementById('inp-nama-kriteria').value.trim();
  const bobot = parseFloat(document.getElementById('inp-bobot-kriteria').value);
  const jenis = document.getElementById('inp-jenis-kriteria').value;

  if (!kode || !nama || isNaN(bobot)) {
    showToast('Harap isi semua field!', 'error'); return;
  }
  if (bobot < 0 || bobot > 1) {
    showToast('Bobot harus antara 0 dan 1!', 'error'); return;
  }

  if (idx === '') {
    state.kriteria.push({ kode, nama, bobot, jenis });
    showToast('✅ Kriteria berhasil ditambahkan!', 'success');
  } else {
    state.kriteria[parseInt(idx)] = { kode, nama, bobot, jenis };
    showToast('✅ Kriteria berhasil diperbarui!', 'success');
  }

  saveState(); // Simpan ke LocalStorage
  closeModal('modal-kriteria');
  renderKriteria();
  updateDashboardStats();
}

// ============================================================
//  ALTERNATIF
// ============================================================
function renderAlternatif() {
  const tbody = document.getElementById('tbody-alternatif');
  if(!tbody) return;
  tbody.innerHTML = '';

  if (!state.alternatif.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-msg">Belum ada data alternatif.</td></tr>';
    return;
  }

  state.alternatif.forEach((a, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td><code style="color:#93c5fd;font-family:'JetBrains Mono',monospace;">${a.kode}</code></td>
      <td><strong>${a.nama}</strong></td>
      <td><span style="color:#a78bfa;font-size:13px;">${a.brand}</span></td>
      <td style="font-size:12px;color:#64748b;max-width:200px;">${a.ket}</td>
      <td style="display:flex;gap:8px;">
        <button class="btn-edit" onclick="editAlternatif(${i})">✏️ Edit</button>
        <button class="btn-del"  onclick="confirmDelete('alternatif',${i})">🗑️ Hapus</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function openModal_alternatif_new() {
  document.getElementById('alt-edit-idx').value  = '';
  document.getElementById('inp-kode-alt').value  = `A${state.alternatif.length + 1}`;
  document.getElementById('inp-nama-alt').value  = '';
  document.getElementById('inp-brand-alt').value = '';
  document.getElementById('inp-ket-alt').value   = '';
  document.getElementById('modal-alt-title').textContent = 'Tambah Alternatif';
  openModal('modal-alternatif');
}

function editAlternatif(i) {
  const a = state.alternatif[i];
  document.getElementById('alt-edit-idx').value  = i;
  document.getElementById('inp-kode-alt').value  = a.kode;
  document.getElementById('inp-nama-alt').value  = a.nama;
  document.getElementById('inp-brand-alt').value = a.brand;
  document.getElementById('inp-ket-alt').value   = a.ket;
  document.getElementById('modal-alt-title').textContent = 'Edit Alternatif';
  openModal('modal-alternatif');
}

function saveAlternatif() {
  const idx   = document.getElementById('alt-edit-idx').value;
  const kode  = document.getElementById('inp-kode-alt').value.trim();
  const nama  = document.getElementById('inp-nama-alt').value.trim();
  const brand = document.getElementById('inp-brand-alt').value.trim();
  const ket   = document.getElementById('inp-ket-alt').value.trim();

  if (!kode || !nama || !brand) {
    showToast('Harap isi kode, nama, dan brand!', 'error'); return;
  }

  if (idx === '') {
    state.alternatif.push({ kode, nama, brand, ket });
    showToast('✅ Alternatif berhasil ditambahkan!', 'success');
  } else {
    state.alternatif[parseInt(idx)] = { kode, nama, brand, ket };
    showToast('✅ Alternatif berhasil diperbarui!', 'success');
  }

  saveState(); // Simpan ke LocalStorage
  closeModal('modal-alternatif');
  renderAlternatif();
  updateDashboardStats();
}

// ============================================================
//  NILAI ALTERNATIF
// ============================================================
function renderNilaiTable() {
  const wrap = document.getElementById('nilai-table-wrap');
  if(!wrap) return;

  if (!state.kriteria.length || !state.alternatif.length) {
    wrap.innerHTML = '<p class="empty-msg">Belum ada data nilai. Pastikan kriteria dan alternatif sudah diisi.</p>';
    return;
  }

  let html = '<table class="data-table"><thead><tr><th>No</th><th>Kode</th><th>Nama Laptop</th>';
  state.kriteria.forEach(k => {
    html += `<th>${k.kode}<br/><small style="color:#64748b;font-weight:400;font-size:10px;">${k.nama}</small></th>`;
  });
  html += '</tr></thead><tbody>';

  state.alternatif.forEach((a, i) => {
    const vals = state.nilai[a.kode] || [];
    html += `<tr>
      <td>${i + 1}</td>
      <td><code style="color:#93c5fd;font-family:'JetBrains Mono',monospace;">${a.kode}</code></td>
      <td><strong>${a.nama}</strong></td>`;
    state.kriteria.forEach((k, j) => {
      const v = vals[j] !== undefined ? vals[j] : '—';
      html += `<td style="font-family:'JetBrains Mono',monospace;color:#a78bfa;">${v}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table>';
  wrap.innerHTML = html;
}

function openModalNilai() {
  if (!state.kriteria.length || !state.alternatif.length) {
    showToast('Tambahkan kriteria dan alternatif terlebih dahulu!', 'error'); return;
  }

  const body = document.getElementById('modal-nilai-body');
  body.innerHTML = '';

  const grid = document.createElement('div');
  grid.className = 'nilai-form-grid';

  state.alternatif.forEach((a, i) => {
    const vals = state.nilai[a.kode] || [];
    let rowHtml = `<div class="nilai-row"><div><div class="nilai-row-label">${a.kode} – ${a.nama}</div><div class="nilai-row-krit" style="font-size:11px;color:#64748b;">${a.brand}</div></div>`;
    state.kriteria.forEach((k, j) => {
      rowHtml += `<div>
        <label style="font-size:10px;color:#64748b;display:block;margin-bottom:3px;">${k.kode}: ${k.nama} (${k.jenis})</label>
        <input type="number" step="0.01"
          id="nval_${a.kode}_${j}"
          value="${vals[j] !== undefined ? vals[j] : ''}"
          placeholder="0"/>
      </div>`;
    });
    rowHtml += '</div>';
    grid.innerHTML += rowHtml;
  });

  body.appendChild(grid);
  openModal('modal-nilai');
}

function saveNilai() {
  state.alternatif.forEach((a) => {
    const vals = [];
    state.kriteria.forEach((k, j) => {
      const inp = document.getElementById(`nval_${a.kode}_${j}`);
      vals.push(inp ? parseFloat(inp.value) || 0 : 0);
    });
    state.nilai[a.kode] = vals;
  });

  state.hasilSAW = null; // Reset hasil jika nilai berubah
  saveState();           // Simpan ke LocalStorage
  
  closeModal('modal-nilai');
  renderNilaiTable();
  showToast('✅ Nilai berhasil disimpan!', 'success');
}

// ============================================================
//  DELETE CONFIRM
// ============================================================
function confirmDelete(type, idx) {
  const item = type === 'kriteria'
    ? state.kriteria[idx].nama
    : state.alternatif[idx].nama;

  document.getElementById('confirm-msg').textContent = `Yakin ingin menghapus "${item}"?`;
  openModal('modal-confirm');

  document.getElementById('confirm-ok-btn').onclick = () => {
    if (type === 'kriteria') {
      state.kriteria.splice(idx, 1);
      renderKriteria();
      showToast('🗑️ Kriteria dihapus.', 'info');
    } else {
      const kode = state.alternatif[idx].kode;
      delete state.nilai[kode];
      state.alternatif.splice(idx, 1);
      renderAlternatif();
      showToast('🗑️ Alternatif dihapus.', 'info');
    }
    
    state.hasilSAW = null;
    saveState(); // Simpan ke LocalStorage
    
    closeModal('modal-confirm');
    updateDashboardStats();
  };
}

// ============================================================
//  SEARCH / FILTER TABLE
// ============================================================
function filterTable(tableId, query) {
  const q = query.toLowerCase();
  const tbody = document.querySelector(`#${tableId} tbody`);
  if (!tbody) return;
  tbody.querySelectorAll('tr').forEach(tr => {
    tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

// ============================================================
//  SAW CALCULATION
// ============================================================
function hitungSAW() {
  if (!state.kriteria.length || !state.alternatif.length) {
    showToast('Data kriteria dan alternatif belum lengkap!', 'error'); return;
  }

  const K = state.kriteria.length;
  const A = state.alternatif.length;

  const matrix = state.alternatif.map(a => {
    const vals = state.nilai[a.kode] || [];
    return state.kriteria.map((k, j) => vals[j] || 0);
  });

  const normalized = [];
  for (let i = 0; i < A; i++) normalized.push(new Array(K).fill(0));

  for (let j = 0; j < K; j++) {
    const col = matrix.map(row => row[j]);
    const maxVal = Math.max(...col);
    const minVal = Math.min(...col);

    for (let i = 0; i < A; i++) {
      if (state.kriteria[j].jenis === 'Benefit') {
        normalized[i][j] = maxVal === 0 ? 0 : matrix[i][j] / maxVal;
      } else {
        normalized[i][j] = matrix[i][j] === 0 ? 0 : minVal / matrix[i][j];
      }
    }
  }

  const scores = normalized.map((row, i) => {
    const V = row.reduce((sum, r, j) => sum + state.kriteria[j].bobot * r, 0);
    return {
      kode:  state.alternatif[i].kode,
      nama:  state.alternatif[i].nama,
      brand: state.alternatif[i].brand,
      score: V,
      normRow: row,
      rawRow:  matrix[i],
    };
  });

  scores.sort((a, b) => b.score - a.score);
  state.hasilSAW = scores;

  saveState(); // Simpan riwayat perhitungan ke LocalStorage

  renderPerhitungan(matrix, normalized, scores);
  updateDashboardStats();
  showToast('✅ Perhitungan SAW selesai!', 'success');
}

function renderPerhitungan(matrix, normalized, scores) {
  const wrap = document.getElementById('perhitungan-result');
  if(!wrap) return;

  let html = `
  <div class="calc-section">
    <div class="calc-title">Langkah 1 — Matriks Keputusan (X)</div>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Alternatif</th>`;

  state.kriteria.forEach(k => html += `<th>${k.kode}<br/><small style="font-size:10px;color:#64748b;">${k.jenis}</small></th>`);
  html += '</tr></thead><tbody>';

  state.alternatif.forEach((a, i) => {
    html += `<tr><td><code style="color:#93c5fd;">${a.kode}</code> ${a.nama}</td>`;
    state.kriteria.forEach((k, j) => {
      html += `<td style="font-family:'JetBrains Mono',monospace;">${matrix[i][j]}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table></div></div>';

  html += `
  <div class="calc-section">
    <div class="calc-title">Langkah 2 — Matriks Normalisasi (R)</div>
    <p style="font-size:13px;color:#64748b;margin-bottom:14px;">
      Benefit: r<sub>ij</sub> = x<sub>ij</sub> / max(x<sub>ij</sub>) &nbsp;|&nbsp;
      Cost: r<sub>ij</sub> = min(x<sub>ij</sub>) / x<sub>ij</sub>
    </p>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Alternatif</th>`;

  state.kriteria.forEach(k => html += `<th>${k.kode} (${k.jenis})</th>`);
  html += '</tr></thead><tbody>';

  state.alternatif.forEach((a, i) => {
    html += `<tr><td><code style="color:#93c5fd;">${a.kode}</code></td>`;
    normalized[i].forEach(v => {
      html += `<td style="font-family:'JetBrains Mono',monospace;color:#a78bfa;">${v.toFixed(4)}</td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table></div></div>';

  html += `
  <div class="calc-section">
    <div class="calc-title">Langkah 3 — Nilai Preferensi (V)</div>
    <p style="font-size:13px;color:#64748b;margin-bottom:14px;">
      V<sub>i</sub> = Σ w<sub>j</sub> × r<sub>ij</sub>
    </p>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Rank</th><th>Kode</th><th>Nama Laptop</th>`;

  state.kriteria.forEach(k => html += `<th>w×r (${k.kode})</th>`);
  html += '<th style="color:#fbbf24;">V (Skor)</th></tr></thead><tbody>';

  scores.forEach((s, rank) => {
    html += `<tr ${rank === 0 ? 'style="background:rgba(245,158,11,0.05);"' : ''}>
      <td><strong style="color:${rank===0?'#fbbf24':rank===1?'#94a3b8':rank===2?'#b47a3c':'inherit'}">${rank + 1}</strong></td>
      <td><code style="color:#93c5fd;font-family:'JetBrains Mono',monospace;">${s.kode}</code></td>
      <td>${s.nama}</td>`;

    s.normRow.forEach((r, j) => {
      const contrib = (state.kriteria[j].bobot * r).toFixed(4);
      html += `<td style="font-family:'JetBrains Mono',monospace;font-size:12px;">${contrib}</td>`;
    });

    html += `<td style="font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:700;color:${rank===0?'#fbbf24':'#93c5fd'};">${s.score.toFixed(4)}</td>`;
    html += '</tr>';
  });

  html += '</tbody></table></div></div>';
  wrap.innerHTML = html;
}

// ============================================================
//  HASIL & RANKING
// ============================================================
function renderHasil() {
  const wrap = document.getElementById('hasil-content');
  if(!wrap) return;

  if (!state.hasilSAW || !state.hasilSAW.length) {
    wrap.innerHTML = '<p class="empty-msg">Belum ada hasil. Silakan jalankan perhitungan SAW terlebih dahulu.</p>';
    return;
  }

  const scores = state.hasilSAW;
  const maxScore = scores[0].score;

  const medals = ['🥇', '🥈', '🥉'];
  let html = `
  <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px 28px;margin-bottom:28px;">
    <div class="bar-chart-title">🏆 Rekomendasi Terbaik</div>
    <div style="display:flex;align-items:center;gap:20px;padding:16px;background:linear-gradient(135deg,rgba(245,158,11,0.12),rgba(59,130,246,0.08));border-radius:12px;border:1px solid rgba(245,158,11,0.3);">
      <div style="font-size:48px;">🥇</div>
      <div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:800;color:#fbbf24;">${scores[0].nama}</div>
        <div style="color:#94a3b8;font-size:14px;">${scores[0].brand} — Skor SAW: <strong style="font-family:'JetBrains Mono',monospace;color:#93c5fd;">${scores[0].score.toFixed(4)}</strong></div>
        <div style="margin-top:8px;font-size:13px;color:#64748b;">Laptop ini mendapatkan skor tertinggi berdasarkan evaluasi kriteria menggunakan metode SAW.</div>
      </div>
    </div>
  </div>`;

  html += `<div class="ranking-grid">`;
  scores.forEach((s, i) => {
    const rankClass = i < 3 ? `rank-${i+1}` : '';
    html += `
    <div class="rank-card ${rankClass}">
      <div class="rank-num">${i + 1}</div>
      <div class="rank-info">
        <div class="rank-name">${s.nama}</div>
        <div class="rank-brand">${s.brand}</div>
      </div>
      <div class="rank-score">
        <div class="score-val">${s.score.toFixed(4)}</div>
        <div class="score-label">Nilai Preferensi</div>
      </div>
      ${i < 3 ? `<div class="rank-medal">${medals[i]}</div>` : ''}
    </div>`;
  });
  html += '</div>';

  html += `
  <div class="bar-chart-wrap">
    <div class="bar-chart-title">📊 Grafik Nilai Preferensi</div>`;

  scores.forEach((s, i) => {
    const pct = (s.score / maxScore * 100).toFixed(1);
    html += `
    <div class="bar-item">
      <div class="bar-label">${s.kode} ${s.nama.split(' ').slice(0,2).join(' ')}</div>
      <div class="bar-track">
        <div class="bar-fill" style="width:0%" data-width="${pct}%">
          <span>${s.score.toFixed(4)}</span>
        </div>
      </div>
    </div>`;
  });
  html += '</div>';

  html += `
  <div class="table-wrap" style="margin-bottom:28px;">
    <table class="data-table">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Kode</th>
          <th>Nama Laptop</th>
          <th>Brand</th>
          <th>Skor SAW</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>`;

  scores.forEach((s, i) => {
    const status = i === 0 ? '✅ Terbaik' : i < 3 ? '⭐ Unggul' : '—';
    const statusColor = i === 0 ? '#34d399' : i < 3 ? '#fbbf24' : '#64748b';
    html += `
      <tr>
        <td><strong style="color:${i===0?'#fbbf24':i===1?'#94a3b8':i===2?'#b47a3c':'inherit'}">${i + 1}</strong></td>
        <td><code style="color:#93c5fd;font-family:'JetBrains Mono',monospace;">${s.kode}</code></td>
        <td>${s.nama}</td>
        <td style="color:#a78bfa;">${s.brand}</td>
        <td style="font-family:'JetBrains Mono',monospace;font-weight:700;color:#93c5fd;">${s.score.toFixed(4)}</td>
        <td style="color:${statusColor};font-weight:700;">${status}</td>
      </tr>`;
  });

  html += '</tbody></table></div>';
  wrap.innerHTML = html;

  setTimeout(() => {
    wrap.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.width;
    });
  }, 120);
}

// ============================================================
//  INIT
// ============================================================
updateDashboardStats();
renderKriteria();
showPage('dashboard');