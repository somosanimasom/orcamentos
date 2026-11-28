/* ============================================================
   AnimaSom — Gestão de Orçamentos (SPA estática)
   ============================================================ */
'use strict';

const API_BASE = 'https://6a3onaaa35nbj3yyyvlzgw5bhi0lzgpj.lambda-url.eu-central-1.on.aws/';

const SERVICES = ['DJ', 'COREÓGRAFO', 'ANIMAÇÃO INFANTIL', 'KARAOKE', 'MÚSICA AO VIVO', 'ALUGUER', 'OUTROS'];
const EVENT_TYPES = ['Casamento', 'Batizado', 'Aniversário', 'Festa', 'Evento corporativo', 'Outro'];
const STATUS_LABEL = { rascunho: 'Em curso', confirmado: 'Confirmado', nao_confirmado: 'Não confirmado' };
const COMPANY = { telefone: '962 185 556', email: 'somosanimasom@gmail.com', site: 'www.instagram.com/somosanimasom' };

/* ---------- Ícones (traço lucide) ---------- */
const I = {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  banknote: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  bank: '<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
};
const ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24">${I[name]}</svg>`;

/* ---------- Helpers ---------- */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtEUR = (v) => '€ ' + Number(v || 0).toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtDate = (iso) => {
  if (!iso) return '—';
  const [y, m, d] = String(iso).slice(0, 10).split('-');
  return d && m && y ? `${d}/${m}/${y}` : '—';
};
const todayISO = () => new Date().toISOString().slice(0, 10);
const plusDaysISO = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const slug = (s) => String(s || 'cliente').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cliente';
const totalOf = (d) => (d.servicos || []).reduce((a, s) => a + (Number(s.valor) || 0), 0);

const state = {
  token: localStorage.getItem('animasom_token') || '',
  quotes: [],
  view: 'clientes',
  search: '',
  editing: null,      // dados do documento em edição
  editingId: null,
  editingStatus: 'rascunho',
};

/* ---------- API ---------- */
async function api(action, payload = {}) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(state.token ? { Authorization: 'Bearer ' + state.token } : {}) },
    body: JSON.stringify({ action, ...payload }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && action !== 'login') {
    state.token = '';
    localStorage.removeItem('animasom_token');
    showLogin();
    throw new Error('Sessão expirada — entre novamente.');
  }
  if (!res.ok) throw new Error(data.error || 'Erro no servidor');
  return data;
}

async function refreshQuotes() {
  const { quotes } = await api('list');
  state.quotes = quotes;
}

/* ---------- Toast & modal ---------- */
function toast(msg, type = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = ic(type === 'err' ? 'xCircle' : 'checkCircle') + esc(msg);
  $('#toasts').appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 320); }, 3200);
}

function confirmModal(title, text, okLabel = 'Confirmar', danger = false) {
  return new Promise((resolve) => {
    $('#modal-title').textContent = title;
    $('#modal-text').textContent = text;
    const ok = $('#modal-ok');
    ok.textContent = okLabel;
    ok.className = 'btn ' + (danger ? 'btn-danger' : 'btn-gold');
    $('#modal-back').classList.add('on');
    const done = (v) => { $('#modal-back').classList.remove('on'); ok.onclick = $('#modal-cancel').onclick = null; resolve(v); };
    ok.onclick = () => done(true);
    $('#modal-cancel').onclick = () => done(false);
  });
}

/* ---------- Login ---------- */
function showLogin() {
  $('#app').classList.remove('on');
  $('#login-screen').style.display = 'flex';
}
function showApp() {
  $('#login-screen').style.display = 'none';
  $('#app').classList.add('on');
}

$('#login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = $('#login-btn');
  btn.disabled = true;
  $('#login-error').textContent = '';
  try {
    const { token } = await api('login', { username: $('#login-user').value.trim(), password: $('#login-pass').value });
    state.token = token;
    localStorage.setItem('animasom_token', token);
    await refreshQuotes();
    showApp();
    render();
    toast('Bem-vindo de volta!', 'ok');
  } catch (err) {
    $('#login-error').textContent = err.message === 'Credenciais inválidas' ? 'Utilizador ou palavra-passe incorretos.' : err.message;
  } finally {
    btn.disabled = false;
  }
});

$('#logout-btn').innerHTML = ic('logout');
$('#logout-btn').addEventListener('click', () => {
  state.token = '';
  localStorage.removeItem('animasom_token');
  showLogin();
});

/* ---------- Navegação ---------- */
const NAV = [
  { view: 'clientes', icon: 'users', label: 'Clientes' },
  { view: 'confirmados', icon: 'checkCircle', label: 'Confirmados' },
  { view: 'nao_confirmados', icon: 'xCircle', label: 'Não confirmados' },
  { view: 'backups', icon: 'archive', label: 'Backups' },
  { view: 'definicoes', icon: 'settings', label: 'Definições' },
];

function renderNav() {
  const counts = {
    clientes: state.quotes.length,
    confirmados: state.quotes.filter((q) => q.status === 'confirmado').length,
    nao_confirmados: state.quotes.filter((q) => q.status === 'nao_confirmado').length,
  };
  const btn = (item) => {
    const active = state.view === item.view || (state.view === 'editor' && item.view === 'clientes');
    const count = counts[item.view];
    return `<button class="nav-item ${active ? 'active' : ''}" data-view="${item.view}">${ic(item.icon)}<span>${item.label}</span>${count != null ? `<span class="count">${count}</span>` : ''}</button>`;
  };
  $('#nav').innerHTML =
    '<div class="nav-title">Documentos</div>' + NAV.slice(0, 3).map(btn).join('') +
    '<div class="nav-title">Sistema</div>' + NAV.slice(3).map(btn).join('');
}
$('#nav').addEventListener('click', (e) => {
  const btn = e.target.closest('.nav-item');
  if (!btn) return;
  state.view = btn.dataset.view;
  state.search = '';
  render();
});

/* ---------- Render principal ---------- */
function render() {
  renderNav();
  const main = $('#main');
  if (state.view === 'editor') main.innerHTML = editorHTML();
  else if (state.view === 'backups') { main.innerHTML = backupsHTML(); loadBackups(); }
  else if (state.view === 'definicoes') main.innerHTML = settingsHTML();
  else main.innerHTML = listHTML();
  if (state.view === 'editor') { bindEditor(); scalePreview(); }
  if (state.view === 'backups') updateInstallCard();
}

/* ---------- PWA / instalação ---------- */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  updateInstallCard();
});
function updateInstallCard() {
  const btn = $('#install-btn'), desc = $('#install-desc');
  if (!btn || !desc) return;
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (installed) {
    desc.textContent = 'Aplicação instalada neste dispositivo — está a usar a versão app. ✓';
    btn.style.display = 'none';
  } else if (deferredPrompt) {
    btn.style.display = '';
  }
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

const VIEW_META = {
  clientes: ['Clientes', 'Todos os orçamentos e documentos preenchidos'],
  confirmados: ['Confirmados', 'Orçamentos aceites pelos clientes'],
  nao_confirmados: ['Não confirmados', 'Orçamentos recusados ou sem resposta'],
};

function filteredQuotes() {
  let list = state.quotes;
  if (state.view === 'confirmados') list = list.filter((q) => q.status === 'confirmado');
  if (state.view === 'nao_confirmados') list = list.filter((q) => q.status === 'nao_confirmado');
  const s = state.search.trim().toLowerCase();
  if (s) list = list.filter((q) => [q.client_name, q.data?.cliente?.local, q.data?.cliente?.email, q.data?.cliente?.tipo].join(' ').toLowerCase().includes(s));
  return list;
}

function listHTML() {
  const [title, crumb] = VIEW_META[state.view];
  const list = filteredQuotes();
  const rows = list.map((q) => {
    const d = q.data || {};
    const c = d.cliente || {};
    const moves = [];
    if (q.status !== 'confirmado') moves.push(`<button class="icon-btn ok" data-act="move" data-id="${q.id}" data-status="confirmado" title="Mover para Confirmados">${ic('check')}</button>`);
    if (q.status !== 'nao_confirmado') moves.push(`<button class="icon-btn no" data-act="move" data-id="${q.id}" data-status="nao_confirmado" title="Mover para Não confirmados">${ic('x')}</button>`);
    if (q.status !== 'rascunho') moves.push(`<button class="icon-btn" data-act="move" data-id="${q.id}" data-status="rascunho" title="Voltar para Clientes (em curso)">${ic('refresh')}</button>`);
    return `<tr>
      <td class="q-num">Nº ${esc(q.number)}</td>
      <td><div class="q-client">${esc(q.client_name || 'Sem nome')}</div><div class="q-sub">${esc(c.local || '')}</div></td>
      <td><div>${fmtDate(c.data)}</div><div class="q-sub">${esc(c.tipo || '')}</div></td>
      <td class="q-total">${fmtEUR(totalOf(d))}</td>
      <td><span class="pill ${q.status}">${STATUS_LABEL[q.status]}</span></td>
      <td><div class="row-actions">
        <button class="icon-btn gold" data-act="edit" data-id="${q.id}" title="Editar documento">${ic('pencil')}</button>
        <button class="icon-btn gold" data-act="pdf" data-id="${q.id}" title="Descarregar PDF">${ic('download')}</button>
        ${moves.join('')}
        <button class="icon-btn no" data-act="del" data-id="${q.id}" title="Eliminar">${ic('trash')}</button>
      </div></td>
    </tr>`;
  }).join('');

  const emptyMsg = {
    clientes: ['Ainda não há orçamentos', 'Crie o primeiro documento para um cliente.'],
    confirmados: ['Nenhum orçamento confirmado', 'Use o botão ✓ num documento para o marcar como confirmado.'],
    nao_confirmados: ['Nenhum orçamento não confirmado', 'Use o botão ✗ num documento para o marcar como não confirmado.'],
  }[state.view];

  return `
    <div class="topbar">
      <div><h2>${title}</h2><div class="crumb">${crumb}</div></div>
      <div class="spacer"></div>
      <div class="search">${ic('search')}<input id="search-input" placeholder="Procurar cliente, local…" value="${esc(state.search)}"></div>
      <button class="btn btn-gold" data-act="new">${ic('plus')} Novo Orçamento</button>
    </div>
    <div class="panel">
      ${list.length ? `<table class="list">
        <thead><tr><th>Nº</th><th>Cliente</th><th>Evento</th><th>Total</th><th>Estado</th><th style="text-align:right">Ações</th></tr></thead>
        <tbody>${rows}</tbody></table>`
      : `<div class="empty">${ic('inbox')}<h3>${emptyMsg[0]}</h3><p>${emptyMsg[1]}</p></div>`}
    </div>`;
}

/* ---------- Documento (preview + PDF) ---------- */
function docHTML(d) {
  const c = d.cliente || {};
  const svcs = (d.servicos || []).map((s, i) =>
    `<tr><td class="idx">${String(i + 1).padStart(2, '0')}</td><td style="text-transform:uppercase">${esc(s.label)}</td><td class="val">${fmtEUR(s.valor)}</td></tr>`).join('');
  const pays = [];
  if (d.pagamentos?.dinheiro) pays.push(`<div>${ic('banknote')} Dinheiro</div>`);
  if (d.pagamentos?.transferencia) pays.push(`<div>${ic('bank')} Transferência bancária</div>`);
  if (d.pagamentos?.mbway) pays.push(`<div>${ic('phone')} Mbway</div>`);
  const cell = (label, val) => `<div><div class="doc-label">${label}</div><div class="doc-value">${esc(val || '—')}</div></div>`;

  return `
  <div class="pdf-page">
    <img class="doc-banner" src="assets/banner.png" alt="Somos AnimaSom">
    <div class="doc-meta">
      <div><div class="doc-label">Orçamento Nº</div><div class="doc-value">${d.numero ? esc(d.numero) : '—'}</div></div>
      <div><div class="doc-label">Emitido em</div><div class="doc-value">${fmtDate(d.emitidoEm)}</div></div>
      <div><div class="doc-label">Válido até</div><div class="doc-value">${fmtDate(d.validoAte)}</div></div>
    </div>
    <div class="doc-section">
      <div class="doc-title">Dados do cliente</div>
      <div class="doc-client">
        ${cell('Nome', c.nome)}${cell('Telefone', c.telefone)}
        ${cell('Email', c.email)}${cell('Data', fmtDate(c.data) === '—' ? '' : fmtDate(c.data))}
        ${cell('Local', c.local)}${cell('Tipo de evento', c.tipo)}
      </div>
    </div>
    <div class="doc-section">
      <div class="doc-title">Orçamento</div>
      <table class="doc-table">
        <thead><tr><th>Item</th><th>Serviço</th><th>Valor</th></tr></thead>
        <tbody>${svcs}
          <tr class="doc-total"><td></td><td style="text-align:right">TOTAL</td><td class="val">${fmtEUR(totalOf(d))}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="pdf-page">
    <div class="doc-section" style="margin-top:0">
      <div class="doc-title">Descrição do serviço</div>
      <div class="doc-text">${esc(d.descricao || '—')}</div>
    </div>
    <div class="doc-section">
      <div class="doc-title">Extras</div>
      <div class="doc-text">${esc(d.extras || '—')}</div>
    </div>
    <div class="doc-section">
      <div class="doc-title">Métodos de pagamento</div>
      ${pays.length ? `<div class="doc-pay" style="grid-template-columns:repeat(${pays.length},1fr)">${pays.join('')}</div>` : '<div class="doc-text">—</div>'}
    </div>
    <div class="doc-spacer"></div>
    <div class="doc-footer">
      <div class="cols">
        <div><div class="doc-label">Telefone</div><div class="doc-value">${COMPANY.telefone}</div></div>
        <div><div class="doc-label">Email</div><div class="doc-value">${COMPANY.email}</div></div>
        <div><div class="doc-label">Site</div><div class="doc-value">${COMPANY.site}</div></div>
      </div>
    </div>
  </div>`;
}

/* ---------- Editor ---------- */
function newQuoteData() {
  return {
    numero: null,
    emitidoEm: todayISO(),
    validoAte: plusDaysISO(365),
    cliente: { nome: '', telefone: '', email: '', data: '', local: '', tipo: 'Casamento' },
    servicos: SERVICES.map((label) => ({ label, valor: 0 })),
    descricao: '',
    extras: '',
    pagamentos: { dinheiro: true, transferencia: true, mbway: true },
  };
}

function editorHTML() {
  const d = state.editing;
  const c = d.cliente;
  const svcRows = d.servicos.map((s, i) => `
    <div class="svc-row">
      <span class="idx">${String(i + 1).padStart(2, '0')}</span>
      <input data-svc-label="${i}" value="${esc(s.label)}" title="Nome do serviço">
      <input class="valor" data-svc-valor="${i}" type="number" min="0" step="0.01" value="${Number(s.valor) || 0}" title="Valor em euros">
    </div>`).join('');
  const pays = d.pagamentos || {};
  const payCheck = (key, label) => `<label class="check ${pays[key] ? 'on' : ''}"><input type="checkbox" data-pay="${key}" ${pays[key] ? 'checked' : ''}>${label}</label>`;

  return `
    <div class="topbar">
      <button class="btn btn-ghost" data-act="back">${ic('back')} Voltar</button>
      <div><h2>${state.editingId ? 'Editar orçamento' : 'Novo orçamento'}</h2>
      <div class="crumb">${state.editingId ? `Nº ${esc(d.numero)} · ` : ''}${esc(c.nome || 'Cliente por preencher')}</div></div>
      <div class="spacer"></div>
      <button class="btn" data-act="edpdf">${ic('download')} Descarregar PDF</button>
      <button class="btn btn-gold" data-act="save">${ic('save')} Guardar</button>
    </div>
    <div class="editor-grid">
      <div class="form-col">
        <div class="fcard">
          <h3>Documento</h3>
          <div class="frow">
            <div class="field"><label>Emitido em</label><input type="date" id="f-emitido" value="${esc(d.emitidoEm)}"></div>
            <div class="field"><label>Válido até</label><input type="date" id="f-valido" value="${esc(d.validoAte)}"></div>
          </div>
          <div class="field"><label>Estado</label>
            <select id="f-status">
              <option value="rascunho" ${state.editingStatus === 'rascunho' ? 'selected' : ''}>Em curso (Clientes)</option>
              <option value="confirmado" ${state.editingStatus === 'confirmado' ? 'selected' : ''}>Confirmado</option>
              <option value="nao_confirmado" ${state.editingStatus === 'nao_confirmado' ? 'selected' : ''}>Não confirmado</option>
            </select>
          </div>
        </div>
        <div class="fcard">
          <h3>Dados do cliente</h3>
          <div class="field"><label>Nome</label><input id="f-nome" value="${esc(c.nome)}" placeholder="Nome do cliente"></div>
          <div class="frow">
            <div class="field"><label>Telefone</label><input id="f-telefone" value="${esc(c.telefone)}"></div>
            <div class="field"><label>Data do evento</label><input type="date" id="f-data" value="${esc(c.data)}"></div>
          </div>
          <div class="field"><label>Email</label><input id="f-email" type="email" value="${esc(c.email)}"></div>
          <div class="field"><label>Local</label><input id="f-local" value="${esc(c.local)}" placeholder="Quinta / salão / localidade"></div>
          <div class="field"><label>Tipo de evento</label>
            <select id="f-tipo">${EVENT_TYPES.map((t) => `<option ${c.tipo === t ? 'selected' : ''}>${t}</option>`).join('')}
            ${!EVENT_TYPES.includes(c.tipo) && c.tipo ? `<option selected>${esc(c.tipo)}</option>` : ''}</select>
          </div>
        </div>
        <div class="fcard">
          <h3>Orçamento</h3>
          ${svcRows}
          <div class="svc-total"><span>TOTAL</span><b id="f-total">${fmtEUR(totalOf(d))}</b></div>
        </div>
        <div class="fcard">
          <h3>Descrição do serviço</h3>
          <div class="field"><textarea id="f-descricao" placeholder="Ex.: Aluguer Touro Mecânico&#10;Duração: 2 horas mais 1 hora de oferta">${esc(d.descricao)}</textarea></div>
        </div>
        <div class="fcard">
          <h3>Extras</h3>
          <div class="field"><textarea id="f-extras" placeholder="Notas, ofertas, condições adicionais…">${esc(d.extras)}</textarea></div>
        </div>
        <div class="fcard">
          <h3>Métodos de pagamento</h3>
          <div class="checks">${payCheck('dinheiro', 'Dinheiro')}${payCheck('transferencia', 'Transferência bancária')}${payCheck('mbway', 'Mbway')}</div>
        </div>
      </div>
      <div class="preview-col">
        <div class="preview-head">${ic('file')} Pré-visualização do documento <div class="spacer"></div> 2 páginas A4</div>
        <div class="doc-stage" id="doc-stage"><div class="doc-scale" id="doc-scale">${docHTML(d)}</div></div>
      </div>
    </div>`;
}

function collectForm() {
  const d = state.editing;
  d.emitidoEm = $('#f-emitido').value;
  d.validoAte = $('#f-valido').value;
  d.cliente = {
    nome: $('#f-nome').value, telefone: $('#f-telefone').value, email: $('#f-email').value,
    data: $('#f-data').value, local: $('#f-local').value, tipo: $('#f-tipo').value,
  };
  d.servicos = d.servicos.map((s, i) => ({
    label: document.querySelector(`[data-svc-label="${i}"]`).value || SERVICES[i] || 'Serviço',
    valor: Number(document.querySelector(`[data-svc-valor="${i}"]`).value) || 0,
  }));
  d.descricao = $('#f-descricao').value;
  d.extras = $('#f-extras').value;
  d.pagamentos = {
    dinheiro: document.querySelector('[data-pay="dinheiro"]').checked,
    transferencia: document.querySelector('[data-pay="transferencia"]').checked,
    mbway: document.querySelector('[data-pay="mbway"]').checked,
  };
  state.editingStatus = $('#f-status').value;
  return d;
}

function scalePreview() {
  const stage = $('#doc-stage'), scale = $('#doc-scale');
  if (!stage || !scale) return;
  const pad = parseFloat(getComputedStyle(stage).paddingLeft) * 2;
  const s = (stage.clientWidth - pad) / 794;
  scale.style.transform = `scale(${s})`;
  scale.style.width = '794px';
  stage.style.height = (2262 * s + pad) + 'px';
}
window.addEventListener('resize', scalePreview);

function bindEditor() {
  $('#main').addEventListener('input', onEditorInput);
  $('#main').addEventListener('change', onEditorInput);
}
function onEditorInput(e) {
  if (state.view !== 'editor') return;
  if (e.target.matches('.check input')) e.target.closest('.check').classList.toggle('on', e.target.checked);
  collectForm();
  $('#f-total').textContent = fmtEUR(totalOf(state.editing));
  $('#doc-scale').innerHTML = docHTML(state.editing);
  scalePreview();
}

/* ---------- PDF ---------- */
async function downloadPDF(d) {
  toast('A gerar PDF…');
  const root = $('#pdf-root');
  const prevScroll = window.scrollY;
  const prevOverflowX = document.documentElement.style.overflowX;
  root.innerHTML = docHTML(d);
  root.classList.add('on');
  // O html2canvas captura elementos fixos em branco quando a página está rolada:
  // o contentor é absolute no topo do documento e voltamos ao topo antes de capturar.
  document.documentElement.style.overflowX = 'hidden';
  window.scrollTo(0, 0);
  await document.fonts.ready;
  await new Promise((r) => setTimeout(r, 150));
  const name = `Orcamento-${d.numero || 'novo'}-${slug(d.cliente?.nome)}.pdf`;
  try {
    // Captura página a página: o fatiamento multi-página do html2pdf gerava páginas em branco.
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const pages = root.querySelectorAll('.pdf-page');
    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvas(pages[i], {
        scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false, scrollX: 0, scrollY: 0,
      });
      if (i) pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, 210, 297);
    }
    pdf.save(name);
    toast('PDF descarregado.', 'ok');
  } catch (err) {
    toast('Erro ao gerar PDF: ' + err.message, 'err');
  } finally {
    root.classList.remove('on');
    root.innerHTML = '';
    document.documentElement.style.overflowX = prevOverflowX;
    window.scrollTo(0, prevScroll);
  }
}

/* ---------- Definições ---------- */
function settingsHTML() {
  return `
    <div class="topbar">
      <div><h2>Definições</h2><div class="crumb">Segurança e acesso ao painel</div></div>
    </div>
    <div class="backup-grid">
      <div class="bcard">
        <h3>${ic('lock')} Alterar palavra-passe</h3>
        <p class="desc">A nova palavra-passe passa a ser pedida em todos os dispositivos no próximo início de sessão. Guarde-a num local seguro: sem ela não é possível entrar no painel.</p>
        <div class="field"><label>Palavra-passe atual</label><input type="password" id="p-current" autocomplete="current-password"></div>
        <div class="field"><label>Nova palavra-passe (mín. 6 caracteres)</label><input type="password" id="p-new" autocomplete="new-password"></div>
        <div class="field"><label>Confirmar nova palavra-passe</label><input type="password" id="p-confirm" autocomplete="new-password"></div>
        <div class="actions" style="margin-top:16px">
          <button class="btn btn-gold" data-act="change-pass">${ic('save')} Guardar nova palavra-passe</button>
        </div>
      </div>
      <div class="bcard">
        <h3>${ic('settings')} Acesso ao painel</h3>
        <p class="desc">Utilizador de entrada: <b>animasom</b> (fixo). A palavra-passe é guardada no servidor de forma cifrada (hash), nunca em texto simples.</p>
        <p class="desc" style="margin-bottom:0">As sessões abertas continuam válidas até expirar o tempo de sessão (12 horas); a nova palavra-passe aplica-se aos próximos inícios de sessão.</p>
      </div>
    </div>`;
}

/* ---------- Backups ---------- */
function backupsHTML() {
  return `
    <div class="topbar">
      <div><h2>Backups</h2><div class="crumb">Cópias de segurança de todos os documentos e exportações</div></div>
      <div class="spacer"></div>
      <button class="btn btn-gold" data-act="backup-create">${ic('archive')} Criar backup agora</button>
    </div>
    <div class="backup-grid">
      <div class="bcard full">
        <h3>${ic('archive')} Backups no servidor</h3>
        <p class="desc">Cada backup guarda uma cópia completa de todos os orçamentos. Pode descarregar, restaurar ou eliminar cada cópia.</p>
        <div id="backup-list"><div class="empty" style="padding:30px">A carregar…</div></div>
      </div>
      <div class="bcard">
        <h3>${ic('download')} Exportar / Importar</h3>
        <p class="desc">Descarregue todos os documentos num ficheiro JSON, ou importe um ficheiro exportado anteriormente (os documentos existentes com o mesmo número são atualizados).</p>
        <div class="actions">
          <button class="btn" data-act="export-json">${ic('download')} Descarregar tudo (JSON)</button>
          <button class="btn" data-act="import-json">${ic('upload')} Importar JSON</button>
          <input type="file" id="import-file" accept=".json,application/json" style="display:none">
        </div>
      </div>
      <div class="bcard">
        <h3>${ic('github')} Publicar no GitHub</h3>
        <p class="desc">Descarregue um ZIP com o site completo, pronto para alojar no GitHub Pages. A aplicação continua a ligar-se ao servidor de dados, por isso funciona a partir de qualquer alojamento.</p>
        <div class="actions">
          <button class="btn btn-gold" data-act="zip">${ic('github')} Descarregar ZIP do site</button>
        </div>
      </div>
      <div class="bcard full">
        <h3>${ic('phone')} Instalar no telemóvel</h3>
        <p class="desc" id="install-desc">A aplicação pode ser instalada como uma app normal: fica com ícone no ecrã principal, abre em ecrã inteiro e continua a funcionar mesmo sem internet (os dados sincronizam quando voltar a ligação).</p>
        <div class="actions">
          <button class="btn btn-gold" data-act="install" id="install-btn" style="display:none">${ic('download')} Instalar aplicação</button>
        </div>
        <p class="desc" style="margin:14px 0 0">
          <b>Android (Chrome):</b> menu ⋮ → “Adicionar ao ecrã principal” / “Instalar aplicação”.<br>
          <b>iPhone (Safari):</b> botão Partilhar → “Adicionar ao ecrã principal”.
        </p>
      </div>
    </div>`;
}

async function loadBackups() {
  try {
    const { backups } = await api('backup_list');
    const el = $('#backup-list');
    if (!el) return;
    el.innerHTML = backups.length ? backups.map((b) => `
      <div class="backup-row">
        ${ic('archive')}
        <div><div class="when">${new Date(b.created_at).toLocaleString('pt-PT')}</div>
        <div class="meta">${b.count} documento${b.count === 1 ? '' : 's'}${b.label && b.label !== b.created_at ? ' · ' + esc(b.label) : ''}</div></div>
        <div class="row-actions">
          <button class="icon-btn gold" data-act="backup-download" data-id="${b.id}" title="Descarregar JSON">${ic('download')}</button>
          <button class="icon-btn ok" data-act="backup-restore" data-id="${b.id}" title="Restaurar este backup">${ic('refresh')}</button>
          <button class="icon-btn no" data-act="backup-del" data-id="${b.id}" title="Eliminar backup">${ic('trash')}</button>
        </div>
      </div>`).join('')
      : `<div class="empty" style="padding:30px">${ic('inbox')}<h3>Sem backups</h3><p>Crie o primeiro backup com o botão acima.</p></div>`;
  } catch (err) { toast(err.message, 'err'); }
}

function downloadBlob(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

async function makeZip() {
  toast('A preparar ZIP…');
  const base = new URL('.', location.href).href;
  const files = ['index.html', 'css/app.css', 'js/app.js', 'manifest.webmanifest', 'sw.js',
    'assets/banner.png', 'assets/logo.png', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png'];
  const zip = new JSZip();
  for (const f of files) {
    const res = await fetch(base + f);
    if (!res.ok) throw new Error('Falha ao obter ' + f);
    zip.file(f, await res.blob());
  }
  zip.file('README.md', `# Somos AnimaSom — Gestão de Orçamentos

Aplicação de gestão de propostas de orçamento (clientes, confirmados, não confirmados, backups e download em PDF).

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e carregue o conteúdo deste ZIP (ficheiros na raiz do repositório).
2. Em Settings → Pages, escolha a branch principal e a pasta raiz (/root) como origem.
3. A aplicação fica disponível em https://<utilizador>.github.io/<repositorio>/.

Os dados e o login continuam no servidor da aplicação (API OpenKBS), pelo que o site funciona em qualquer alojamento estático.

## Instalar no telemóvel (PWA)
A aplicação inclui manifest e service worker: no telemóvel, use "Adicionar ao ecrã principal"
(Android/Chrome) ou Partilhar → "Adicionar ao ecrã principal" (iPhone/Safari).
Fica com ícone próprio, abre em ecrã inteiro e funciona offline (sincroniza ao voltar a ligação).
`);
  const blob = await zip.generateAsync({ type: 'blob' });
  downloadBlob(blob, 'animasom-orcamentos-github.zip');
  toast('ZIP descarregado — pronto para o GitHub.', 'ok');
}

/* ---------- Ações (delegação) ---------- */
$('#main').addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  const id = btn.dataset.id;
  const quote = state.quotes.find((q) => q.id === id);

  try {
    switch (act) {
      case 'new':
        state.editing = newQuoteData();
        state.editingId = null;
        state.editingStatus = 'rascunho';
        state.view = 'editor';
        render();
        break;

      case 'edit':
        state.editing = JSON.parse(JSON.stringify(quote.data));
        state.editing.servicos = state.editing.servicos || newQuoteData().servicos;
        state.editingId = quote.id;
        state.editingStatus = quote.status;
        state.view = 'editor';
        render();
        break;

      case 'back':
        $('#main').removeEventListener('input', onEditorInput);
        $('#main').removeEventListener('change', onEditorInput);
        state.view = 'clientes';
        state.editing = null;
        render();
        break;

      case 'save': {
        const data = collectForm();
        btn.disabled = true;
        const { quote: saved } = await api('save', { id: state.editingId, data, status: state.editingStatus });
        state.editingId = saved.id;
        state.editing.numero = saved.number;
        state.editingStatus = saved.status;
        await refreshQuotes();
        renderNav();
        $('#doc-scale').innerHTML = docHTML(state.editing);
        scalePreview();
        toast(`Orçamento Nº ${saved.number} guardado.`, 'ok');
        btn.disabled = false;
        break;
      }

      case 'pdf':
        await downloadPDF(quote.data);
        break;

      case 'edpdf':
        await downloadPDF(collectForm());
        break;

      case 'move':
        await api('move', { id, status: btn.dataset.status });
        await refreshQuotes();
        render();
        toast(`Movido para ${STATUS_LABEL[btn.dataset.status]}.`, 'ok');
        break;

      case 'del':
        if (await confirmModal('Eliminar orçamento', `O documento Nº ${quote.number} de ${quote.client_name || 'cliente sem nome'} será eliminado definitivamente.`, 'Eliminar', true)) {
          await api('delete', { id });
          await refreshQuotes();
          render();
          toast('Orçamento eliminado.', 'ok');
        }
        break;

      case 'backup-create': {
        btn.disabled = true;
        const r = await api('backup_create', {});
        toast(`Backup criado com ${r.count} documentos.`, 'ok');
        loadBackups();
        btn.disabled = false;
        break;
      }

      case 'backup-download': {
        const { backup } = await api('backup_get', { id });
        downloadBlob(new Blob([JSON.stringify(backup.payload, null, 2)], { type: 'application/json' }),
          `backup-animasom-${backup.created_at.slice(0, 10)}.json`);
        break;
      }

      case 'backup-restore':
        if (await confirmModal('Restaurar backup', 'Todos os orçamentos atuais serão substituídos pelos deste backup. Esta ação não pode ser desfeita.', 'Restaurar', true)) {
          const r = await api('backup_restore', { id });
          await refreshQuotes();
          render();
          toast(`Backup restaurado (${r.count} documentos).`, 'ok');
        }
        break;

      case 'backup-del':
        if (await confirmModal('Eliminar backup', 'Esta cópia de segurança será eliminada definitivamente.', 'Eliminar', true)) {
          await api('backup_delete', { id });
          loadBackups();
          toast('Backup eliminado.', 'ok');
        }
        break;

      case 'export-json':
        downloadBlob(new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), quotes: state.quotes }, null, 2)], { type: 'application/json' }),
          `animasom-orcamentos-${todayISO()}.json`);
        toast('Exportação descarregada.', 'ok');
        break;

      case 'import-json':
        $('#import-file').click();
        break;

      case 'zip':
        btn.disabled = true;
        await makeZip();
        btn.disabled = false;
        break;

      case 'change-pass': {
        const current = $('#p-current').value;
        const next = $('#p-new').value;
        const confirm = $('#p-confirm').value;
        if (!current || !next || !confirm) { toast('Preencha os três campos.', 'err'); break; }
        if (next.length < 6) { toast('A nova palavra-passe deve ter pelo menos 6 caracteres.', 'err'); break; }
        if (next !== confirm) { toast('A confirmação não coincide com a nova palavra-passe.', 'err'); break; }
        btn.disabled = true;
        await api('password_change', { current, next });
        $('#p-current').value = $('#p-new').value = $('#p-confirm').value = '';
        toast('Palavra-passe alterada com sucesso.', 'ok');
        btn.disabled = false;
        break;
      }

      case 'install':
        if (deferredPrompt) {
          deferredPrompt.prompt();
          const { outcome } = await deferredPrompt.userChoice;
          deferredPrompt = null;
          updateInstallCard();
          toast(outcome === 'accepted' ? 'Aplicação instalada.' : 'Instalação cancelada.', outcome === 'accepted' ? 'ok' : '');
        } else {
          toast('No browser: menu → “Adicionar ao ecrã principal”.');
        }
        break;
    }
  } catch (err) {
    toast(err.message, 'err');
    btn.disabled = false;
  }
});

/* Pesquisa + import (delegação de input/change no main) */
$('#main').addEventListener('input', (e) => {
  if (e.target.id === 'search-input') {
    state.search = e.target.value;
    const panel = $('#main .panel');
    const list = filteredQuotes();
    // re-render apenas o painel, mantendo o foco na pesquisa
    const tmp = document.createElement('div');
    tmp.innerHTML = listHTML();
    panel.replaceWith(tmp.querySelector('.panel'));
    const si = $('#search-input');
    si.focus();
    si.setSelectionRange(si.value.length, si.value.length);
  }
});
$('#main').addEventListener('change', async (e) => {
  if (e.target.id !== 'import-file') return;
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const quotes = Array.isArray(parsed) ? parsed : parsed.quotes;
    if (!Array.isArray(quotes)) throw new Error('Ficheiro sem lista de orçamentos.');
    if (!(await confirmModal('Importar documentos', `${quotes.length} documentos serão importados/atualizados a partir de "${file.name}".`, 'Importar'))) return;
    for (const q of quotes) {
      await api('save', { id: q.id, data: q.data, status: q.status });
    }
    await refreshQuotes();
    render();
    toast(`${quotes.length} documentos importados.`, 'ok');
  } catch (err) {
    toast('Importação falhou: ' + err.message, 'err');
  }
});

/* ---------- Arranque ---------- */
(async function boot() {
  if (!state.token) { showLogin(); return; }
  try {
    await refreshQuotes();
    showApp();
    render();
  } catch {
    showLogin();
  }
})();