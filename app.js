/* ============================================================
   CardCraft — app.js
   Business Card Generator Logic
   ============================================================ */

// ── State ──────────────────────────────────────────────────
const state = {
  template: 1,
  color: 'violet',
  profileImage: null,   // base64 data URL
  data: {
    fullName: '',
    jobTitle: '',
    company: '',
    tagline: '',
    email: '',
    phone: '',
    website: '',
    location: '',
    linkedin: '',
    github: '',
    twitter: '',
    instagram: '',
    behance: '',
  }
};

// ── Color palettes ──────────────────────────────────────────
const colorPalettes = {
  violet:  { c1: '#6366f1', c2: '#a855f7' },
  rose:    { c1: '#f43f5e', c2: '#ec4899' },
  cyan:    { c1: '#06b6d4', c2: '#3b82f6' },
  emerald: { c1: '#10b981', c2: '#06b6d4' },
  amber:   { c1: '#f59e0b', c2: '#f97316' },
  slate:   { c1: '#334155', c2: '#64748b' },
  gold:    { c1: '#b7950b', c2: '#d4ac0d' },
  ruby:    { c1: '#be123c', c2: '#e11d48' },
};

// ── Init ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setupImageUpload();
  setupLivePreview();
  setupColorSwatches();
  generateCard(); // Render default card
});

// ── Image Upload ────────────────────────────────────────────
function setupImageUpload() {
  const input = document.getElementById('profileImageInput');
  const preview = document.getElementById('profileImagePreview');
  const placeholder = document.getElementById('imagePlaceholder');

  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showToast('⚠ Image must be under 5MB', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      state.profileImage = ev.target.result;
      preview.src = ev.target.result;
      preview.style.display = 'block';
      placeholder.style.display = 'none';
      generateCard();
      showToast('✓ Photo uploaded successfully', 'success');
    };
    reader.readAsDataURL(file);
  });

  // Drag & drop
  const area = document.getElementById('imageUploadArea');
  area.addEventListener('dragover', (e) => {
    e.preventDefault();
    area.style.borderColor = 'var(--accent-1, #6366f1)';
  });
  area.addEventListener('dragleave', () => {
    area.style.borderColor = '';
  });
  area.addEventListener('drop', (e) => {
    e.preventDefault();
    area.style.borderColor = '';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      input.files = e.dataTransfer.files;
      input.dispatchEvent(new Event('change'));
    }
  });
}

// ── Live Preview (real-time input updates) ──────────────────
function setupLivePreview() {
  const fields = ['fullName','jobTitle','company','tagline','email','phone','website','location','linkedin','github','twitter','instagram','behance'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        state.data[id] = el.value.trim();
        generateCard();
      });
    }
  });
}

// ── Color Swatches ──────────────────────────────────────────
function setupColorSwatches() {
  document.getElementById('colorGrid').addEventListener('click', (e) => {
    const swatch = e.target.closest('.color-swatch');
    if (!swatch) return;
    const color = swatch.dataset.color;
    if (color === state.color) return;
    state.color = color;
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    generateCard();
  });
}

// ── Template Selection ──────────────────────────────────────
function selectTemplate(n) {
  state.template = n;
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.template) === n);
  });
  generateCard();
}

// ── Generate Card ───────────────────────────────────────────
function generateCard() {
  const card = document.getElementById('businessCard');

  // Update classes
  card.className = `business-card template-${state.template} color-${state.color}`;

  // Collect data
  const d = {
    fullName:  document.getElementById('fullName').value.trim()  || 'Your Name',
    jobTitle:  document.getElementById('jobTitle').value.trim()  || '',
    company:   document.getElementById('company').value.trim()   || '',
    tagline:   document.getElementById('tagline').value.trim()   || '',
    email:     document.getElementById('email').value.trim()     || '',
    phone:     document.getElementById('phone').value.trim()     || '',
    website:   document.getElementById('website').value.trim()   || '',
    location:  document.getElementById('location').value.trim()  || '',
    linkedin:  document.getElementById('linkedin').value.trim()  || '',
    github:    document.getElementById('github').value.trim()    || '',
    twitter:   document.getElementById('twitter').value.trim()   || '',
    instagram: document.getElementById('instagram').value.trim() || '',
    behance:   document.getElementById('behance').value.trim()   || '',
  };

  const initials = getInitials(d.fullName);
  const imgSrc = state.profileImage;
  const avatarHTML = (cls, size='') => imgSrc
    ? `<img class="${cls}" src="${imgSrc}" alt="${d.fullName}" />`
    : `<div class="${cls.replace('t6-avatar','t6-avatar-ph').replace('t5-avatar','t5-avatar-ph').replace('t4-avatar','t4-avatar-ph').replace('t3-avatar','t3-avatar-ph').replace('t2-avatar','t2-avatar-ph').replace('t1-avatar','t1-avatar-placeholder')}">${initials}</div>`;

  const contacts = (ciClass, iconClass) => {
    let html = '';
    if (d.email)    html += contactItem(ciClass, iconClass, '✉', d.email);
    if (d.phone)    html += contactItem(ciClass, iconClass, '☎', d.phone);
    if (d.website)  html += contactItem(ciClass, iconClass, '🌐', formatUrl(d.website));
    if (d.location) html += contactItem(ciClass, iconClass, '📍', d.location);
    return html;
  };

  const socials = (chipClass) => {
    let s = [];
    if (d.linkedin)  s.push(['in', d.linkedin]);
    if (d.github)    s.push(['gh', d.github]);
    if (d.twitter)   s.push(['𝕏', d.twitter]);
    if (d.instagram) s.push(['ig', d.instagram]);
    if (d.behance)   s.push(['bē', d.behance]);
    return s.slice(0,4).map(([icon, val]) =>
      `<span class="${chipClass}">${icon}</span>`
    ).join('');
  };

  const socialLines = (lineClass) => {
    let s = [];
    if (d.linkedin)  s.push(['LinkedIn', d.linkedin]);
    if (d.github)    s.push(['GitHub', d.github]);
    if (d.twitter)   s.push(['Twitter', d.twitter]);
    if (d.instagram) s.push(['IG', d.instagram]);
    if (d.behance)   s.push(['Behance', d.behance]);
    return s.slice(0,3).map(([name, val]) =>
      `<div class="${lineClass}">${name}: ${truncate(val, 22)}</div>`
    ).join('');
  };

  const p = colorPalettes[state.color];
  let html = '';

  switch (state.template) {
    case 1:
      html = `
        <div class="t1-left" style="background:linear-gradient(160deg,${p.c1},${p.c2})">
          ${imgSrc ? `<img class="t1-avatar" src="${imgSrc}" alt="${d.fullName}" />` : `<div class="t1-avatar-placeholder">${initials}</div>`}
          ${d.company ? `<div class="t1-initials">${d.company}</div>` : ''}
        </div>
        <div class="t1-right">
          <div>
            <div class="t1-name">${d.fullName}</div>
            ${d.jobTitle ? `<div class="t1-title">${d.jobTitle}</div>` : ''}
            <div class="t1-divider" style="background:linear-gradient(90deg,${p.c1},${p.c2})"></div>
          </div>
          <div class="t1-contacts">
            ${d.email    ? `<div class="t1-contact-item"><span class="ci-icon">✉</span>${d.email}</div>` : ''}
            ${d.phone    ? `<div class="t1-contact-item"><span class="ci-icon">☎</span>${d.phone}</div>` : ''}
            ${d.website  ? `<div class="t1-contact-item"><span class="ci-icon">🌐</span>${formatUrl(d.website)}</div>` : ''}
            ${d.location ? `<div class="t1-contact-item"><span class="ci-icon">📍</span>${d.location}</div>` : ''}
          </div>
          <div class="t1-socials">
            ${d.linkedin  ? `<span class="t1-social-chip">LinkedIn</span>` : ''}
            ${d.github    ? `<span class="t1-social-chip">GitHub</span>` : ''}
            ${d.twitter   ? `<span class="t1-social-chip">𝕏</span>` : ''}
            ${d.instagram ? `<span class="t1-social-chip">IG</span>` : ''}
            ${d.behance   ? `<span class="t1-social-chip">Bē</span>` : ''}
          </div>
        </div>`;
      break;

    case 2:
      html = `
        <div class="t2-bar" style="background:linear-gradient(90deg,${p.c1},${p.c2})"></div>
        <div class="t2-body">
          ${imgSrc ? `<img class="t2-avatar" src="${imgSrc}" alt="${d.fullName}" style="border-color:${p.c1}" />` : `<div class="t2-avatar-ph" style="background:linear-gradient(135deg,${p.c1},${p.c2})">${initials}</div>`}
          <div class="t2-info">
            <div class="t2-name">${d.fullName}</div>
            ${d.jobTitle ? `<div class="t2-title" style="color:${p.c1}">${d.jobTitle}</div>` : ''}
            ${d.company  ? `<div class="t2-company">${d.company}</div>` : ''}
            <div class="t2-contacts">
              ${d.email   ? `<div class="t2-ci"><span>✉</span><span>${d.email}</span></div>` : ''}
              ${d.phone   ? `<div class="t2-ci"><span>☎</span><span>${d.phone}</span></div>` : ''}
              ${d.website ? `<div class="t2-ci"><span>🌐</span><span>${formatUrl(d.website)}</span></div>` : ''}
            </div>
          </div>
          <div class="t2-right">
            ${d.tagline ? `<div class="t2-tagline">${d.tagline}</div>` : ''}
            <div class="t2-socials">
              ${d.linkedin  ? `<div class="t2-social">LinkedIn</div>` : ''}
              ${d.github    ? `<div class="t2-social">GitHub</div>` : ''}
              ${d.twitter   ? `<div class="t2-social">𝕏 Twitter</div>` : ''}
              ${d.instagram ? `<div class="t2-social">Instagram</div>` : ''}
            </div>
          </div>
        </div>`;
      break;

    case 3:
      html = `
        <div class="t3-accent-line" style="background:linear-gradient(90deg,${p.c1},${p.c2})"></div>
        <div class="t3-corner-dot"></div>
        <div class="t3-top">
          ${imgSrc ? `<img class="t3-avatar" src="${imgSrc}" alt="${d.fullName}" />` : `<div class="t3-avatar-ph" style="background:linear-gradient(135deg,${p.c1},${p.c2})">${initials}</div>`}
          <div class="t3-name-block">
            <div class="t3-name">${d.fullName}</div>
            ${d.jobTitle ? `<div class="t3-title" style="color:${p.c1}">${d.jobTitle}</div>` : ''}
            ${d.company  ? `<div class="t3-company">${d.company}</div>` : ''}
          </div>
        </div>
        <div class="t3-divider" style="background:linear-gradient(90deg,${p.c1},transparent)"></div>
        <div class="t3-bottom">
          <div class="t3-contacts">
            ${d.email    ? `<div class="t3-ci"><span class="t3-ci-icon" style="color:${p.c1}">✉</span>${d.email}</div>` : ''}
            ${d.phone    ? `<div class="t3-ci"><span class="t3-ci-icon" style="color:${p.c1}">☎</span>${d.phone}</div>` : ''}
            ${d.location ? `<div class="t3-ci"><span class="t3-ci-icon" style="color:${p.c1}">📍</span>${d.location}</div>` : ''}
            ${d.website  ? `<div class="t3-ci"><span class="t3-ci-icon" style="color:${p.c1}">🌐</span>${formatUrl(d.website)}</div>` : ''}
          </div>
          <div class="t3-socials">
            ${d.linkedin  ? `<div class="t3-social">LinkedIn</div>` : ''}
            ${d.github    ? `<div class="t3-social">GitHub</div>` : ''}
            ${d.twitter   ? `<div class="t3-social">𝕏 Twitter</div>` : ''}
            ${d.instagram ? `<div class="t3-social">Instagram</div>` : ''}
          </div>
        </div>`;
      break;

    case 4:
      html = `
        <div class="t4-pattern"></div>
        <div class="t4-left">
          ${imgSrc ? `<img class="t4-avatar" src="${imgSrc}" alt="${d.fullName}" />` : `<div class="t4-avatar-ph">${initials}</div>`}
        </div>
        <div class="t4-right">
          <div>
            <div class="t4-name">${d.fullName}</div>
            ${d.jobTitle ? `<div class="t4-title">${d.jobTitle}</div>` : ''}
            ${d.company  ? `<div class="t4-company">${d.company}</div>` : ''}
            <div class="t4-sep"></div>
            <div class="t4-contacts">
              ${d.email    ? `<div class="t4-ci"><span class="t4-ci-icon">✉</span>${d.email}</div>` : ''}
              ${d.phone    ? `<div class="t4-ci"><span class="t4-ci-icon">☎</span>${d.phone}</div>` : ''}
              ${d.location ? `<div class="t4-ci"><span class="t4-ci-icon">📍</span>${d.location}</div>` : ''}
              ${d.website  ? `<div class="t4-ci"><span class="t4-ci-icon">🌐</span>${formatUrl(d.website)}</div>` : ''}
            </div>
          </div>
          <div class="t4-socials">
            ${d.linkedin  ? `<span class="t4-social-chip">in</span>` : ''}
            ${d.github    ? `<span class="t4-social-chip">gh</span>` : ''}
            ${d.twitter   ? `<span class="t4-social-chip">𝕏</span>` : ''}
            ${d.instagram ? `<span class="t4-social-chip">ig</span>` : ''}
            ${d.behance   ? `<span class="t4-social-chip">bē</span>` : ''}
          </div>
        </div>`;
      break;

    case 5:
      html = `
        <div class="t5-topbar" style="background:linear-gradient(90deg,${p.c1},${p.c2})"></div>
        <div class="t5-body">
          ${imgSrc ? `<img class="t5-avatar" src="${imgSrc}" alt="${d.fullName}" style="border-color:${p.c1}44" />` : `<div class="t5-avatar-ph" style="color:${p.c1};border-color:${p.c1}44">${initials}</div>`}
          <div class="t5-info">
            <div class="t5-name">${d.fullName}</div>
            ${d.jobTitle ? `<div class="t5-title" style="color:${p.c1}">${d.jobTitle}</div>` : ''}
            ${d.company  ? `<div class="t5-company">${d.company}</div>` : ''}
            <div class="t5-sep" style="background:linear-gradient(90deg,${p.c1},transparent)"></div>
            <div class="t5-contacts">
              ${d.email    ? `<div class="t5-ci"><span class="t5-ci-icon" style="color:${p.c1}">✉</span>${d.email}</div>` : ''}
              ${d.phone    ? `<div class="t5-ci"><span class="t5-ci-icon" style="color:${p.c1}">☎</span>${d.phone}</div>` : ''}
              ${d.location ? `<div class="t5-ci"><span class="t5-ci-icon" style="color:${p.c1}">📍</span>${d.location}</div>` : ''}
            </div>
          </div>
        </div>
        <div class="t5-bottom-bar" style="background:${p.c1}10;border-color:${p.c1}20">
          <div class="t5-socials">
            ${d.linkedin  ? `<span class="t5-social" style="color:${p.c1}">LinkedIn</span>` : ''}
            ${d.github    ? `<span class="t5-social" style="color:${p.c1}">GitHub</span>` : ''}
            ${d.twitter   ? `<span class="t5-social" style="color:${p.c1}">𝕏</span>` : ''}
            ${d.instagram ? `<span class="t5-social" style="color:${p.c1}">Instagram</span>` : ''}
          </div>
          ${d.tagline ? `<div class="t5-tagline">${d.tagline}</div>` : (d.website ? `<div class="t5-tagline">${formatUrl(d.website)}</div>` : '')}
        </div>`;
      break;

    case 6:
      html = `
        <div class="t6-left" style="background:linear-gradient(160deg,${p.c1},${p.c2})">
          ${imgSrc ? `<img class="t6-avatar" src="${imgSrc}" alt="${d.fullName}" />` : `<div class="t6-avatar-ph">${initials}</div>`}
          <div class="t6-left-name">${d.fullName}</div>
        </div>
        <div class="t6-right">
          <div>
            ${d.jobTitle ? `<div class="t6-tag" style="color:${p.c1};background:${p.c1}18;border-color:${p.c1}30">${d.jobTitle}</div>` : ''}
            <div class="t6-name">${d.fullName}</div>
            ${d.company ? `<div class="t6-company">${d.company}</div>` : ''}
          </div>
          <div class="t6-contacts">
            ${d.email    ? `<div class="t6-ci"><span class="t6-ci-icon" style="color:${p.c1}">✉</span>${truncate(d.email, 22)}</div>` : ''}
            ${d.phone    ? `<div class="t6-ci"><span class="t6-ci-icon" style="color:${p.c1}">☎</span>${d.phone}</div>` : ''}
            ${d.location ? `<div class="t6-ci"><span class="t6-ci-icon" style="color:${p.c1}">📍</span>${d.location}</div>` : ''}
          </div>
          <div class="t6-socials">
            ${d.linkedin  ? `<span class="t6-social-chip">LinkedIn</span>` : ''}
            ${d.github    ? `<span class="t6-social-chip">GitHub</span>` : ''}
            ${d.twitter   ? `<span class="t6-social-chip">𝕏</span>` : ''}
            ${d.instagram ? `<span class="t6-social-chip">IG</span>` : ''}
          </div>
        </div>`;
      break;
  }

  card.innerHTML = html;

  // Animate card
  card.style.opacity = '0';
  card.style.transform = 'scale(0.97)';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      card.style.opacity = '1';
      card.style.transform = '';
    });
  });
}

// ── Download as PNG ─────────────────────────────────────────
async function downloadAsPNG() {
  const btn = document.getElementById('downloadPng');
  const card = document.getElementById('businessCard');
  const origText = btn.innerHTML;

  btn.innerHTML = `<div class="btn-dl-icon"><span class="loading-spinner"></span></div><div class="btn-dl-text"><span class="btn-dl-title">Generating…</span></div>`;
  btn.disabled = true;

  try {
    // Temporarily scale up for high-res export
    const scale = 3;
    const canvas = await html2canvas(card, {
      scale,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false,
      width: card.offsetWidth,
      height: card.offsetHeight,
    });

    const link = document.createElement('a');
    link.download = `${sanitizeFilename(getNameValue())}_business_card.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('✓ PNG downloaded successfully!', 'success');
  } catch (err) {
    console.error(err);
    showToast('⚠ Export failed. Try again.', 'error');
  } finally {
    btn.innerHTML = origText;
    btn.disabled = false;
  }
}

// ── Download as PDF ─────────────────────────────────────────
async function downloadAsPDF() {
  const btn = document.getElementById('downloadPdf');
  const card = document.getElementById('businessCard');
  const origText = btn.innerHTML;

  btn.innerHTML = `<div class="btn-dl-icon"><span class="loading-spinner"></span></div><div class="btn-dl-text"><span class="btn-dl-title">Generating…</span></div>`;
  btn.disabled = true;

  try {
    const scale = 4;
    const canvas = await html2canvas(card, {
      scale,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false,
      width: card.offsetWidth,
      height: card.offsetHeight,
    });

    const { jsPDF } = window.jspdf;

    // Standard business card: 3.5in x 2in at 96dpi
    const cardW = 88.9;  // mm  (3.5 inches)
    const cardH = 50.8;  // mm  (2.0 inches)

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: [cardW, cardH],
    });

    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 0, 0, cardW, cardH);
    pdf.save(`${sanitizeFilename(getNameValue())}_business_card.pdf`);

    showToast('✓ PDF downloaded successfully!', 'success');
  } catch (err) {
    console.error(err);
    showToast('⚠ Export failed. Try again.', 'error');
  } finally {
    btn.innerHTML = origText;
    btn.disabled = false;
  }
}

// ── Copy Card Details ───────────────────────────────────────
function copyCardDetails() {
  const d = {
    fullName:  document.getElementById('fullName').value.trim(),
    jobTitle:  document.getElementById('jobTitle').value.trim(),
    company:   document.getElementById('company').value.trim(),
    email:     document.getElementById('email').value.trim(),
    phone:     document.getElementById('phone').value.trim(),
    website:   document.getElementById('website').value.trim(),
    location:  document.getElementById('location').value.trim(),
    linkedin:  document.getElementById('linkedin').value.trim(),
    github:    document.getElementById('github').value.trim(),
    twitter:   document.getElementById('twitter').value.trim(),
    instagram: document.getElementById('instagram').value.trim(),
    behance:   document.getElementById('behance').value.trim(),
  };

  const lines = [];
  if (d.fullName)  lines.push(`👤 ${d.fullName}`);
  if (d.jobTitle)  lines.push(`💼 ${d.jobTitle}`);
  if (d.company)   lines.push(`🏢 ${d.company}`);
  if (d.email)     lines.push(`✉ ${d.email}`);
  if (d.phone)     lines.push(`☎ ${d.phone}`);
  if (d.website)   lines.push(`🌐 ${d.website}`);
  if (d.location)  lines.push(`📍 ${d.location}`);
  if (d.linkedin)  lines.push(`in ${d.linkedin}`);
  if (d.github)    lines.push(`gh ${d.github}`);
  if (d.twitter)   lines.push(`𝕏 ${d.twitter}`);
  if (d.instagram) lines.push(`ig ${d.instagram}`);
  if (d.behance)   lines.push(`bē ${d.behance}`);

  const text = lines.join('\n');
  if (!text) {
    showToast('⚠ Fill in your details first!', 'error');
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    showToast('✓ Card details copied to clipboard!', 'success');
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      showToast('✓ Card details copied!', 'success');
    } catch {
      showToast('⚠ Copy failed. Try manually.', 'error');
    }
    document.body.removeChild(ta);
  });
}

// ── Helpers ─────────────────────────────────────────────────
function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(n => n[0].toUpperCase())
    .join('');
}

function getNameValue() {
  return document.getElementById('fullName').value.trim() || 'business_card';
}

function sanitizeFilename(name) {
  return name.replace(/[^a-z0-9_\-]/gi, '_').toLowerCase();
}

function formatUrl(url) {
  return url.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

function truncate(str, max) {
  if (!str) return '';
  return str.length > max ? str.slice(0, max) + '…' : str;
}

function contactItem(ciClass, iconClass, icon, val) {
  return `<div class="${ciClass}"><span class="${iconClass}">${icon}</span>${val}</div>`;
}

// ── Toast ───────────────────────────────────────────────────
let toastTimeout;
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
