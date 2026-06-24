// app.js — Campus Staff Locator Logic

let currentView = 'grid';
let filtered = [...staffData];

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('totalCount').textContent = staffData.length + ' staff members';
  document.getElementById('searchInput').addEventListener('input', applyFilters);
  applyFilters();
});

// ── Filter Logic ──
function applyFilters() {
  const q    = document.getElementById('searchInput').value.trim().toLowerCase();
  const dept = document.getElementById('deptFilter').value;
  const role = document.getElementById('roleFilter').value;
  const blk  = document.getElementById('blockFilter').value;

  // show/hide clear button
  document.getElementById('clearBtn').classList.toggle('visible', q.length > 0);

  filtered = staffData.filter(s =>
    (!q   || s.name.toLowerCase().includes(q) || s.room.toLowerCase().includes(q) ||
             s.dept.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)) &&
    (!dept || s.dept === dept) &&
    (!role || s.role === role) &&
    (!blk  || s.block === blk)
  );

  document.getElementById('resultCount').textContent =
    filtered.length === staffData.length
      ? '' : `${filtered.length} result${filtered.length !== 1 ? 's' : ''}`;

  renderView();
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  applyFilters();
  document.getElementById('searchInput').focus();
}

// ── View Switching ──
function setView(v) {
  currentView = v;
  ['grid','list','map'].forEach(id => {
    document.getElementById('tab-' + id).classList.toggle('active', id === v);
  });
  renderView();
}

function renderView() {
  if (currentView === 'grid') renderGrid();
  else if (currentView === 'list') renderList();
  else renderMap();
}

// ── Avatar HTML ──
function avatarHTML(s, size = 56, fontSize = 17, cls = 'avatar') {
  const c = deptColors[s.dept] || { bg:'#e5e7eb', text:'#374151' };
  return `<div class="${cls}" style="width:${size}px;height:${size}px;background:${c.bg};color:${c.text};font-size:${fontSize}px;">${getInitials(s.name)}</div>`;
}

function badgeHTML(s) {
  const c = deptColors[s.dept] || { bg:'#e5e7eb', text:'#374151' };
  return `<span class="dept-badge" style="background:${c.bg};color:${c.text};">${s.dept}</span>`;
}

// ── Grid View ──
function renderGrid() {
  const el = document.getElementById('mainContent');
  if (!filtered.length) { el.innerHTML = emptyState(); return; }
  el.innerHTML = `<div class="staff-grid">${filtered.map(s => `
    <div class="staff-card" onclick="openModal(${s.id})" tabindex="0"
         onkeydown="if(event.key==='Enter') openModal(${s.id})"
         aria-label="${s.name}, ${s.role}, ${s.dept}">
      ${avatarHTML(s)}
      <div class="card-name">${s.name}</div>
      <div class="card-role">${s.role}</div>
      ${badgeHTML(s)}
      <div class="card-room">Room ${s.room} · Block ${s.block}</div>
      <div style="font-size:11px;margin-top:2px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${s.available?'#10b981':'#ef4444'};margin-right:4px;vertical-align:middle;"></span>
        ${s.available ? 'Available' : 'Not Available'}
      </div>
    </div>`).join('')}</div>`;
}

// ── List View ──
function renderList() {
  const el = document.getElementById('mainContent');
  if (!filtered.length) { el.innerHTML = emptyState(); return; }
  el.innerHTML = `<div class="staff-list">${filtered.map(s => `
    <div class="list-item" onclick="openModal(${s.id})" tabindex="0"
         onkeydown="if(event.key==='Enter') openModal(${s.id})">
      ${avatarHTML(s, 42, 14, 'list-avatar')}
      <div class="list-info">
        <div class="list-name">${s.name}</div>
        <div class="list-meta">${s.role} · ${s.dept} · <a href="mailto:${s.email}" onclick="event.stopPropagation()" style="color:inherit;">${s.email}</a></div>
      </div>
      <div class="list-right">
        <div class="list-room">Room ${s.room}</div>
        <div class="list-block">Block ${s.block}</div>
      </div>
    </div>`).join('')}</div>`;
}

// ── Map View ──
function renderMap() {
  const el = document.getElementById('mainContent');
  if (!filtered.length) { el.innerHTML = emptyState(); return; }

  // Group by block → floor
  const blocks = {};
  filtered.forEach(s => {
    if (!blocks[s.block]) blocks[s.block] = {};
    if (!blocks[s.block][s.floor]) blocks[s.block][s.floor] = [];
    blocks[s.block][s.floor].push(s);
  });

  const blockIcons = { A:'🏛️', B:'🏢', C:'🏗️', Admin:'🏠', Library:'📚' };

  el.innerHTML = `<div class="campus-map">${
    Object.entries(blocks).map(([block, floors]) => `
      <div class="block-section">
        <div class="block-header">${blockIcons[block] || '🏢'} Block ${block}
          <span style="opacity:.75;font-weight:400;font-size:12px;">· ${Object.values(floors).flat().length} staff</span>
        </div>
        <div class="block-body">${
          Object.entries(floors).map(([floor, members]) => `
            <div class="floor-group">
              <div class="floor-label">Floor ${floor}</div>
              <div class="room-pills">${members.map(s => `
                <div class="room-pill" onclick="openModal(${s.id})">
                  <strong>Room ${s.room}</strong>
                  ${s.name.replace(/^Dr\.|^Mr\.|^Ms\./, '').trim()}
                </div>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </div>`).join('')}
  </div>`;
}

// ── Modal ──
function openModal(id) {
  const s = staffData.find(x => x.id === id);
  if (!s) return;
  const c = deptColors[s.dept] || { bg:'#e5e7eb', text:'#374151' };

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-header">
      <div class="modal-avatar" style="background:${c.bg};color:${c.text};">${getInitials(s.name)}</div>
      <div>
        <div class="modal-name">${s.name}</div>
        <div class="modal-role">${s.role} · ${badgeHTML(s)}</div>
      </div>
    </div>
    <div class="modal-details">
      <div class="detail-row">
        <span class="detail-icon">📍</span>
        <div>
          <span class="detail-label">Location</span>
          <span class="detail-val">Room ${s.room}, Block ${s.block}, Floor ${s.floor}</span>
        </div>
      </div>
      <div class="detail-row">
        <span class="detail-icon">📧</span>
        <div>
          <span class="detail-label">Email</span>
          <a href="mailto:${s.email}" class="detail-val" style="color:#1a56db;">${s.email}</a>
        </div>
      </div>
      <div class="detail-row">
        <span class="detail-icon">📞</span>
        <div>
          <span class="detail-label">Phone</span>
          <span class="detail-val">${s.phone}</span>
        </div>
      </div>
      <div class="detail-row">
        <span class="detail-icon">${s.available ? '🟢' : '🔴'}</span>
        <div>
          <span class="detail-label">Status</span>
          <span class="detail-val">${s.available ? 'Available in cabin' : 'Currently unavailable'}</span>
        </div>
      </div>
    </div>`;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Keyboard close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ── Empty State ──
function emptyState() {
  return `<div class="empty">
    <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#9ca3af" stroke-width="2">
      <circle cx="28" cy="28" r="18"/><line x1="41" y1="41" x2="58" y2="58"/>
      <line x1="20" y1="28" x2="36" y2="28"/><line x1="28" y1="20" x2="28" y2="36"/>
    </svg>
    <p>No staff found</p>
    <small>Try a different name, room, or department</small>
  </div>`;
}
