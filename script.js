/* ===================================================================
   FORENSIC EXPEDITOR — Main Application Script
   =================================================================== */

/* ===== CASE DATA ===== */
const cases = [
  {
    id: 'FX-2026-0471',
    title: 'HOMICIDE — DNA MATCH',
    status: 'OPEN',
    statusClass: 'status-open',
    detective: 'Det. Sarah Vance',
    tags: ['DNA', 'Blood Spatter', 'CODIS Match', 'Fiber Analysis'],
    desc: 'Victim found in residential area. DNA recovered from scene matches profile in CODIS database. Blood spatter pattern indicates blunt force trauma. Multiple fiber samples collected from suspect vehicle.',
    evidence: ['DNA Sample A-12', 'Fiber Sample B-7', 'Blood Pattern C-3', 'Fingerprint D-9', 'Witness Statement E-1', 'Phone Records F-4'],
    timeline: [
      { date: '2026-01-15', text: 'Body discovered at 0622 hrs' },
      { date: '2026-01-15', text: 'Crime scene secured, evidence collection initiated' },
      { date: '2026-01-18', text: 'DNA profile generated — CODIS hit confirmed' },
      { date: '2026-01-22', text: 'Suspect vehicle identified via fiber match' },
      { date: '2026-02-03', text: 'Arrest warrant issued' }
    ]
  },
  {
    id: 'FX-2026-0455',
    title: 'CYBER FRAUD NETWORK',
    status: 'SOLVED',
    statusClass: 'status-solved',
    detective: 'Det. Mark Chen',
    tags: ['Digital Forensics', 'IP Trace', 'Encryption', 'Blockchain'],
    desc: 'International cyber fraud ring dismantled through advanced digital forensics. Encrypted communications decrypted revealing network of 14 operatives across 6 countries.',
    evidence: ['Hard Drive Image', 'Encrypted Files', 'IP Logs', 'Blockchain Ledger', 'Email Headers', 'Chat Transcripts'],
    timeline: [
      { date: '2025-11-02', text: 'Suspicious transactions flagged by financial AI' },
      { date: '2025-11-20', text: 'Digital forensics team deployed' },
      { date: '2025-12-15', text: 'Encryption broken — communications revealed' },
      { date: '2026-01-10', text: 'All 14 suspects identified and located' },
      { date: '2026-02-01', text: 'Case SOLVED — convictions secured' }
    ]
  },
  {
    id: 'FX-2026-0438',
    title: 'ARSON INVESTIGATION',
    status: 'OPEN',
    statusClass: 'status-open',
    detective: 'Det. James Rivera',
    tags: ['Accelerant', 'Gas Chromatography', 'Burn Pattern', 'Pour Pattern'],
    desc: 'Commercial building destroyed by suspected arson. Gas chromatography confirms presence of petroleum-based accelerant. Distinctive pour patterns identified at three ignition points.',
    evidence: ['Accelerant Sample', 'Burn Debris', 'Security Footage', 'Insurance Records', 'Gas Chromo Report', 'Witness Testimony'],
    timeline: [
      { date: '2026-02-10', text: 'Fire reported at 0347 hrs — 3 alarm response' },
      { date: '2026-02-10', text: 'Scene secured after extinguishment' },
      { date: '2026-02-12', text: 'Accelerant identified via GC-MS analysis' },
      { date: '2026-02-18', text: 'Three distinct pour patterns mapped' }
    ]
  },
  {
    id: 'FX-2025-0399',
    title: 'TOXICOLOGY — POISONING',
    status: 'OPEN',
    statusClass: 'status-open',
    detective: 'Det. Olivia Park',
    tags: ['Toxicology', 'Mass Spectrometry', 'Alkaloid', 'Autopsy'],
    desc: 'Suspicious death under investigation. Post-mortem toxicology screen reveals presence of rare plant-derived alkaloid not consistent with any prescribed medications. Manner of death reclassified.',
    evidence: ['Blood Toxicology', 'Tissue Samples', 'Stomach Contents', 'Prescription History', 'Plant Material', 'Kitchen Swabs'],
    timeline: [
      { date: '2025-12-20', text: 'Death initially classified as natural causes' },
      { date: '2026-01-05', text: 'Toxicology results flag unknown compound' },
      { date: '2026-01-12', text: 'Alkaloid identified via mass spectrometry' },
      { date: '2026-01-25', text: 'Manner of death reclassified to homicide' }
    ]
  },
  {
    id: 'FX-2019-0112',
    title: 'COLD CASE — UNIDENTIFIED',
    status: 'COLD',
    statusClass: 'status-cold',
    detective: 'Det. Alan Cross',
    tags: ['Cold Case', 'Facial Reconstruction', 'Isotope Analysis', 'Dental Records'],
    desc: 'Unidentified remains recovered in 2019. Advanced isotope analysis and forensic facial reconstruction have generated new leads. Dental records comparison ongoing with national database.',
    evidence: ['Skeletal Remains', 'Isotope Data', 'Facial Reconstruction', 'Dental Impressions', 'Soil Samples', 'Clothing Fragments'],
    timeline: [
      { date: '2019-06-14', text: 'Remains discovered by hikers' },
      { date: '2019-07-01', text: 'No match found in missing persons database' },
      { date: '2024-09-15', text: 'Case reopened with new technology' },
      { date: '2025-11-30', text: 'Facial reconstruction completed via AI' }
    ]
  },
  {
    id: 'FX-2026-0462',
    title: 'HIT & RUN — FATAL',
    status: 'OPEN',
    statusClass: 'status-open',
    detective: 'Det. Rosa Gutierrez',
    tags: ['Paint Transfer', 'Glass Fragment', 'Tire Impression', 'CCTV'],
    desc: 'Fatal hit and run on Highway 7. Paint transfer analysis narrows vehicle to specific make/model. Glass fragment composition matched to aftermarket headlight. Tire impression cast preserved.',
    evidence: ['Paint Chips', 'Glass Fragments', 'Tire Cast', 'CCTV Footage', 'Vehicle Database', 'Victim Clothing'],
    timeline: [
      { date: '2026-02-22', text: 'Incident reported at 2215 hrs' },
      { date: '2026-02-22', text: 'Evidence collected from scene' },
      { date: '2026-02-24', text: 'Paint analysis — vehicle make identified' },
      { date: '2026-02-27', text: 'CCTV footage under enhancement' }
    ]
  }
];

/* ===== FORENSIC TOOLS DATA ===== */
const tools = [
  {
    icon: '🧬',
    name: 'DNA ANALYSIS',
    desc: 'STR profiling, mitochondrial DNA sequencing, and CODIS database matching for biological evidence processing.',
    stat: '2,341 profiles processed this month'
  },
  {
    icon: '🔬',
    name: 'TRACE EVIDENCE',
    desc: 'Microscopic fiber analysis, paint chip comparison, glass fragment matching, and soil composition profiling.',
    stat: '847 samples analyzed this month'
  },
  {
    icon: '💻',
    name: 'DIGITAL FORENSICS',
    desc: 'Data recovery, encrypted device access, network traffic analysis, and blockchain transaction tracing.',
    stat: '156 devices processed this month'
  },
  {
    icon: '☣️',
    name: 'TOXICOLOGY',
    desc: 'Mass spectrometry screening, blood alcohol quantification, drug metabolite identification, and poison detection.',
    stat: '1,105 screens completed this month'
  }
];

/* ===== PARTICLE & TAG KEYWORDS ===== */
const PARTICLES = [
  'LUMINOL', 'PCR', 'CODIS', 'AFIS', 'GC-MS', 'BALLISTICS',
  'SEROLOGY', 'ENTOMOLOGY', 'LATENT PRINT', 'STR PROFILE',
  'RIGOR MORTIS', 'AUTOPSY', 'CHROMATOGRAPHY', 'SPECTROSCOPY',
  'ELECTROPHORESIS'
];

const DRIFT_TAGS = [
  'EVIDENCE_TAG_001', 'CHAIN_OF_CUSTODY', 'EXHIBIT_A',
  'SEALED_EVIDENCE', 'CLASSIFIED_MATERIAL', 'FORENSIC_REPORT',
  'CASE_FILE', 'LAB_SPECIMEN'
];

/* ===== LIVE FEED MESSAGES ===== */
const feedMessages = [
  'NEW: Evidence submitted — Case FX-2026-0471',
  'UPDATE: DNA profile matched — CODIS Hit',
  'ALERT: Toxicology results pending review',
  'NEW: Witness statement recorded — FX-2026-0462',
  'UPDATE: Digital forensics report filed',
  'ALERT: Cold case reopened — FX-2019-0112',
  'NEW: Accelerant sample logged — FX-2026-0438',
  'UPDATE: Suspect vehicle narrowed to 3 models'
];

let feedIdx = 0;

/* ===================================================================
   RENDER FUNCTIONS
   =================================================================== */

/**
 * Render case cards into the grid, optionally filtered by keyword
 */
function renderCases(filter = '') {
  const grid = document.getElementById('casesGrid');
  const f = filter.toLowerCase();

  const filtered = cases.filter(c =>
    !f ||
    c.title.toLowerCase().includes(f) ||
    c.id.toLowerCase().includes(f) ||
    c.tags.some(t => t.toLowerCase().includes(f)) ||
    c.desc.toLowerCase().includes(f) ||
    c.status.toLowerCase().includes(f)
  );

  grid.innerHTML = filtered.map((c, i) => {
    const originalIdx = cases.indexOf(c);
    return `
      <div class="case-card levitate"
           style="animation-delay:${i * 0.4}s"
           onclick="openModal(${originalIdx})"
           data-idx="${originalIdx}">
        <div class="case-id">${c.id}</div>
        <h3 class="case-title">${c.title}</h3>
        <p class="case-desc">${c.desc.substring(0, 120)}...</p>
        <div class="evidence-tags">
          ${c.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="case-meta">
          <span>▷ ${c.detective}</span>
          <span class="case-status ${c.statusClass}">${c.status}</span>
        </div>
      </div>`;
  }).join('');
}

/**
 * Render forensic tool cards
 */
function renderTools() {
  const grid = document.getElementById('toolsGrid');
  grid.innerHTML = tools.map((t, i) => `
    <div class="tool-card levitate" style="animation-delay:${i * 0.5 + 0.2}s">
      <span class="tool-icon">${t.icon}</span>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <div class="tool-stat">▲ ${t.stat}</div>
    </div>`).join('');
}

/* ===================================================================
   MODAL
   =================================================================== */

/**
 * Open detailed case modal
 */
function openModal(idx) {
  const c = cases[idx];
  const modalContent = document.getElementById('modalContent');

  modalContent.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="case-id">${c.id}</div>
    <h2>${c.title}</h2>
    <span class="case-status ${c.statusClass}" style="display:inline-block;margin-bottom:15px">${c.status}</span>
    <p class="modal-desc">${c.desc}</p>

    <h4 class="modal-section-label">EVIDENCE INVENTORY</h4>
    <div class="evidence-grid">
      ${c.evidence.map(e => `<div class="evidence-item">${e}</div>`).join('')}
    </div>

    <h4 class="modal-section-label">CASE TIMELINE</h4>
    <div class="timeline">
      ${c.timeline.map(t => `
        <div class="timeline-item">
          <div class="timeline-date">${t.date}</div>
          <div class="timeline-text">${t.text}</div>
        </div>`).join('')}
    </div>

    <div class="modal-detective">Lead Investigator: ${c.detective}</div>`;

  document.getElementById('modalOverlay').classList.add('active');
}

/**
 * Close modal
 */
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

/* ===================================================================
   LIVE UTC CLOCK
   =================================================================== */

function updateClock() {
  const d = new Date();
  const h = String(d.getUTCHours()).padStart(2, '0');
  const m = String(d.getUTCMinutes()).padStart(2, '0');
  const s = String(d.getUTCSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = `${h}:${m}:${s} UTC`;
}

/* ===================================================================
   ANIMATED STAT COUNTERS
   =================================================================== */

function animateCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

/* ===================================================================
   LIVE CASE FEED
   =================================================================== */

function addFeedItem() {
  const container = document.getElementById('feed-container');
  const div = document.createElement('div');
  div.className = 'feed-item';
  div.textContent = '› ' + feedMessages[feedIdx % feedMessages.length];
  container.prepend(div);

  // Keep only last 4 items
  if (container.children.length > 4) {
    container.removeChild(container.lastChild);
  }

  feedIdx++;
}

/* ===================================================================
   FLOATING FORENSIC PARTICLES
   =================================================================== */

function spawnParticle() {
  const p = document.createElement('div');
  p.className = 'particle';
  p.textContent = PARTICLES[Math.floor(Math.random() * PARTICLES.length)];
  p.style.left = (Math.random() * 90 + 5) + '%';
  p.style.animationDuration = (8 + Math.random() * 8) + 's';
  p.style.animationDelay = (Math.random() * 2) + 's';
  p.style.fontSize = (9 + Math.random() * 4) + 'px';
  document.body.appendChild(p);

  // Clean up after animation
  setTimeout(() => p.remove(), 18000);
}

/* ===================================================================
   DRIFTING EVIDENCE TAGS
   =================================================================== */

function createDriftTags() {
  DRIFT_TAGS.forEach((tag, i) => {
    const el = document.createElement('div');
    el.className = 'drift-tag';
    el.textContent = tag;

    const side = i % 4;
    if (side === 0) {
      el.style.left = '10px';
      el.style.top = (15 + i * 10) + '%';
    } else if (side === 1) {
      el.style.right = '10px';
      el.style.top = (20 + i * 8) + '%';
    } else if (side === 2) {
      el.style.left = (10 + i * 8) + '%';
      el.style.top = '10px';
    } else {
      el.style.right = (5 + i * 6) + '%';
      el.style.bottom = '80px';
    }

    el.style.animationDelay = (i * 1.5) + 's';
    el.style.animationDuration = (15 + Math.random() * 10) + 's';
    document.body.appendChild(el);
  });
}

/* ===================================================================
   CURSOR GLOW TRAIL
   =================================================================== */

const trailDots = [];
const TRAIL_COUNT = 12;

function initCursorTrail() {
  for (let i = 0; i < TRAIL_COUNT; i++) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.style.opacity = '0';
    document.body.appendChild(dot);
    trailDots.push({ el: dot, x: 0, y: 0 });
  }
}

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateTrail() {
  let prevX = mouseX;
  let prevY = mouseY;

  trailDots.forEach((dot, i) => {
    const speed = 0.35 - i * 0.02;
    dot.x += (prevX - dot.x) * speed;
    dot.y += (prevY - dot.y) * speed;

    dot.el.style.left = dot.x + 'px';
    dot.el.style.top = dot.y + 'px';
    dot.el.style.opacity = ((1 - i / trailDots.length) * 0.6).toString();

    const size = (8 - i * 0.5) + 'px';
    dot.el.style.width = size;
    dot.el.style.height = size;

    prevX = dot.x;
    prevY = dot.y;
  });

  requestAnimationFrame(animateTrail);
}

/* ===================================================================
   SEARCH FUNCTIONALITY
   =================================================================== */

function initSearch() {
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    renderCases(e.target.value);
  });
}

/* ===================================================================
   MODAL EVENT LISTENERS
   =================================================================== */

function initModalEvents() {
  // Click outside to close
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  });

  // ESC key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

/* ===================================================================
   SMOOTH SCROLL FOR NAV & CTA
   =================================================================== */

function initSmoothScroll() {
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.scrollTo);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ===================================================================
   INITIALIZATION
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Render content
  renderCases();
  renderTools();

  // Start animations
  animateCounters();
  createDriftTags();
  initCursorTrail();
  animateTrail();

  // Clock
  updateClock();
  setInterval(updateClock, 1000);

  // Particles — spawn one immediately, then every 2s
  spawnParticle();
  setInterval(spawnParticle, 2000);

  // Live feed — first item immediately, then every 3.5s
  addFeedItem();
  setInterval(addFeedItem, 3500);

  // Event listeners
  initSearch();
  initModalEvents();
  initSmoothScroll();
});
