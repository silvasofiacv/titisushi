const CATEGORIES = [...new Set(MENU.map(i => i.cat))];

function itemName(item) {
  return item.name;
}

function itemDesc(item) {
  return item.desc || "";
}

function catLabel(cat) {
  return (CAT_LABELS[currentLang] || CAT_LABELS.pt)[cat] || cat;
}

function formatPrice(value) {
  const n = Number(value);
  if (currentLang === 'en') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(n / 100);
  }
  return `${n.toLocaleString('pt-BR')} CVE`;
}

/* ── State ─────────────────────────────────────────────────── */
let cart = {};
let reservationPreOrder = {};
let currentCat = "Todos";
let currentLang = localStorage.getItem('titi_lang') || 'pt';
if (!UI[currentLang] || !CAT_LABELS[currentLang]) {
  currentLang = 'pt';
  localStorage.setItem('titi_lang', currentLang);
}

/* ── Open Status ───────────────────────────────────────────── */
function updateOpenStatus() {
  const d = new Date(), day = d.getDay(), h = d.getHours();
  const open = day >= 1 && day <= 6 && h >= 17 && h < 24;
  const el   = document.getElementById('openStatus');
  el.textContent = open ? UI[currentLang].open : UI[currentLang].closed;
  el.className   = 'hero-stat-val ' + (open ? 'open' : 'closed');
}

/* ── Render Menu ────────────────────────────────────────────── */
const PAGE_SIZE = 12;
let menuPage = 1;

function renderMenuCard(item) {
  const qty      = cart[item.id]?.qty || 0;
  const priceStr = item.price === 0 ? (currentLang === 'en' ? 'On request' : 'Sob consulta') : formatPrice(item.price);
  const photo    = item.photo ? `<img class="menu-thumb" src="${item.photo}" alt="${itemName(item)}" loading="lazy" onerror="this.outerHTML='<span>ティティ</span>'" />` : "";
  return `
  <div class="menu-card ${item.photo ? "" : "no-photo"}" data-id="${item.id}">
    <div class="menu-media">${photo || "<span>ティティ</span>"}</div>
    <div class="menu-card-body">
      <div class="menu-name">${itemName(item)}</div>
      ${itemDesc(item) ? `<div class="menu-desc">${itemDesc(item)}</div>` : ""}
      <div class="menu-footer">
        <div class="menu-price">${priceStr}</div>
        <div class="menu-add-row">
          <div class="qty-control">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-val" id="qty-${item.id}">${qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          </div>
          ${item.price > 0
            ? `<button class="add-to-cart" onclick="addToCart(${item.id})">${UI[currentLang].addCart}</button>`
            : `<span style="font-size:.75rem;color:var(--muted)">${UI[currentLang].contactUs}</span>`}
        </div>
      </div>
    </div>
  </div>`;
}

function renderMenu() {
  const allCats = ["Todos", ...CATEGORIES];
  document.getElementById('menuCats').innerHTML = allCats.map(c =>
    `<button class="cat-btn ${c === currentCat ? 'active' : ''}" onclick="filterMenu('${c}')">${catLabel(c)}</button>`
  ).join('');

  const filtered = currentCat === 'Todos' ? MENU : MENU.filter(i => i.cat === currentCat);
  const visible  = filtered.slice(0, menuPage * PAGE_SIZE);
  const remaining = filtered.length - visible.length;

  const grid = document.getElementById('menuGrid');
  grid.innerHTML = visible.map(renderMenuCard).join('');

  // "Ver mais" button
  let btn = document.getElementById('menuLoadMore');
  if (!btn) {
    btn = document.createElement('div');
    btn.id = 'menuLoadMore';
    btn.style.cssText = 'text-align:center;margin-top:28px';
    grid.parentNode.insertBefore(btn, grid.nextSibling);
  }
  btn.innerHTML = remaining > 0
    ? `<button class="btn btn-outline" style="border-color:var(--gold);color:var(--gold)" onclick="loadMoreMenu()">Ver mais ${Math.min(remaining, PAGE_SIZE)} itens ↓</button>`
    : '';

  renderPreOrderMenu();
}

function filterMenu(cat) { currentCat = cat; menuPage = 1; renderMenu(); }
function loadMoreMenu() { menuPage++; renderMenu(); }

/* ── Cart ───────────────────────────────────────────────────── */
function addToCart(id) {
  const item = MENU.find(m => m.id === id);
  if (!item || item.price === 0) return;
  if (!cart[id]) cart[id] = { item, qty: 0 };
  cart[id].qty++;
  updateCartUI();
  showToast(currentLang === 'en' ? `✓ ${itemName(item)} added` : `✓ ${itemName(item)} adicionado`);
}

function changeQty(id, delta) {
  if (!cart[id] && delta > 0) { addToCart(id); return; }
  if (!cart[id]) return;
  cart[id].qty = Math.max(0, cart[id].qty + delta);
  if (cart[id].qty === 0) delete cart[id];
  updateCartUI(); renderMenu();
}

function removeFromCart(id) { delete cart[id]; updateCartUI(); renderMenu(); }

function updateCartUI() {
  const items = Object.values(cart);
  const count = items.reduce((s,i) => s + i.qty, 0);
  const total = items.reduce((s,i) => s + i.item.price * i.qty, 0);

  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = formatPrice(total);

  // Drawer
  const el = document.getElementById('cartItems');
  el.innerHTML = items.length === 0
    ? `<div class="cart-empty">${UI[currentLang].emptyCart}</div>`
    : items.map(({item, qty}) => `
        <div class="cart-item">
          <div style="flex:1">
            <div class="cart-item-name">${itemName(item)}</div>
            <div class="cart-item-sub">${qty}× · ${formatPrice(item.price * qty)}</div>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
        </div>`).join('');

  // Order preview
  const prev = document.getElementById('orderCartPreview');
  prev.innerHTML = items.length === 0
    ? `<p>${UI[currentLang].noCart}</p>`
    : items.map(({item,qty}) =>
        `<div class="preview-item"><span>${qty}× ${itemName(item)}</span><span>${formatPrice(item.price * qty)}</span></div>`
      ).join('') +
      `<div class="preview-item preview-total"><span>${UI[currentLang].total}</span><span>${formatPrice(total)}</span></div>`;

  MENU.forEach(m => { const e=document.getElementById(`qty-${m.id}`); if(e) e.textContent=cart[m.id]?.qty||0; });
}

function openCart()  { document.getElementById('cart-overlay').classList.add('open'); document.getElementById('cart-drawer').classList.add('open'); }
function closeCart() { document.getElementById('cart-overlay').classList.remove('open'); document.getElementById('cart-drawer').classList.remove('open'); }

/* ── Order ──────────────────────────────────────────────────── */
function timeToMinutes(time) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function minutesToTime(total) {
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function roundUpToNextSlot(date, stepMins) {
  const mins = date.getHours() * 60 + date.getMinutes();
  return Math.ceil(mins / stepMins) * stepMins;
}

function renderTakeawayTimes() {
  const select = document.getElementById('ordTime');
  if (!select) return;

  const step = 30;
  const openMins = timeToMinutes('17:00');
  const lastSlotMins = timeToMinutes('23:30');
  const now = new Date();
  const minPickupMins = roundUpToNextSlot(new Date(now.getTime() + 60 * 60000), step);
  const firstSlotMins = Math.max(openMins, minPickupMins);
  const options = [];

  for (let mins = firstSlotMins; mins <= lastSlotMins; mins += step) {
    const time = minutesToTime(mins);
    options.push(`<option value="${time}">${time}</option>`);
  }

  select.innerHTML = options.length
    ? `<option value="">${UI[currentLang].chooseTime}</option>${options.join('')}`
    : `<option value="">${UI[currentLang].noTimes}</option>`;
  select.disabled = options.length === 0;
}

function toggleOrderType(radio) {
  const d = radio.value === 'delivery';
  document.getElementById('deliveryFields').style.display = d ? 'block' : 'none';
  document.getElementById('takeawayFields').style.display = d ? 'none'  : 'block';
  document.getElementById('rcDelivery').classList.toggle('selected', d);
  document.getElementById('rcTakeaway').classList.toggle('selected', !d);
  if (!d) renderTakeawayTimes();
}

function buildWAMessage() {
  const items = Object.values(cart);
  const total = items.reduce((s,i) => s + i.item.price * i.qty, 0);
  const name  = document.getElementById('ordName').value.trim();
  const phone = document.getElementById('ordPhone').value.trim();
  const tipo  = document.querySelector('input[name="tipo"]:checked').value;
  const isD   = tipo === 'delivery';
  const addr  = document.getElementById('ordAddress').value.trim();
  const time  = document.getElementById('ordTime').value;
  const notes = isD ? document.getElementById('ordNotes').value.trim() : document.getElementById('ordNotesTkw').value.trim();
  const stamp = new Date().toLocaleString('pt-PT', {dateStyle:'short', timeStyle:'short'});

  let m = `🍣 *NOVO PEDIDO – TITI SUSHI LOUNGE*\n`;
  m += `━━━━━━━━━━━━━━━━━━━━\n`;
  m += `*Tipo:* ${isD ? 'Delivery 🚚' : 'Takeaway 🏃'}\n`;
  m += `*Nome:* ${name || '(não indicado)'}\n`;
  m += `*Contacto:* ${phone || '(não indicado)'}\n`;
  m += `━━━━━━━━━━━━━━━━━━━━\n*Itens:*\n`;
  items.forEach(({item,qty}) => m += `  ${qty}× ${itemName(item)} — ${formatPrice(item.price * qty)}\n`);
  m += `━━━━━━━━━━━━━━━━━━━━\n`;
  m += `*Total:* ${formatPrice(total)}\n`;
  if (isD && addr) m += `*Morada:* ${addr}\n`;
  if (!isD && time) m += `*Levantar às:* ${time}\n`;
  if (notes) m += `*Notas:* ${notes}\n`;
  m += `*Hora do pedido:* ${stamp}\n`;
  return m;
}

function previewOrder() {
  const items = Object.values(cart);
  const name  = document.getElementById('ordName').value.trim();
  const phone = document.getElementById('ordPhone').value.trim();
  if (!items.length) { showToast('⚠️ Carrinho vazio!'); return; }
  if (!name)         { showToast('⚠️ Indique o seu nome!'); return; }
  if (!phone)        { showToast('⚠️ Indique o contacto!'); return; }
  const tipo = document.querySelector('input[name="tipo"]:checked').value;
  if (tipo === 'delivery' && !document.getElementById('ordAddress').value.trim()) {
    showToast('⚠️ Indique a morada!'); return;
  }
  if (tipo === 'takeaway' && !document.getElementById('ordTime').value) {
    showToast('⚠️ Escolha o horário de levantamento!'); return;
  }
  document.getElementById('wa-preview').textContent = buildWAMessage();
  document.getElementById('wa-modal-overlay').classList.add('open');
}

function closeWAModal() { document.getElementById('wa-modal-overlay').classList.remove('open'); }

async function sendOrder() {
  const msg   = buildWAMessage();
  const name  = document.getElementById('ordName').value.trim();
  const phone = document.getElementById('ordPhone').value.trim();
  const tipo  = document.querySelector('input[name="tipo"]:checked').value;
  const addr  = tipo === 'delivery' ? document.getElementById('ordAddress').value.trim() : '';
  const items = Object.values(cart);
  const total = items.reduce((s,i) => s + i.item.price * i.qty, 0);
  closeWAModal();
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  try { await notionCreateOrder({name, phone, tipo, addr, items, total}); } catch(e) {}
  document.getElementById('orderSuccess').style.display = 'block';
  showToast('✅ Pedido enviado!');
  setTimeout(() => { cart = {}; updateCartUI(); renderMenu(); }, 1500);
}

/* ── Reservas ───────────────────────────────────────────────── */
function togglePreOrder(radio) {
  const s = radio.value === 'sim';
  document.getElementById('preOrderSection').classList.toggle('visible', s);
  document.getElementById('rcPreNo').classList.toggle('selected', !s);
  document.getElementById('rcPreYes').classList.toggle('selected', s);
  if (s) renderPreOrderMenu();
}

function renderPreOrderMenu() {
  document.getElementById('preOrderMenu').innerHTML =
    MENU.filter(m => m.price > 0 && !["Cervejas","Vinhos","Outras bebidas","Kombini"].includes(m.cat)).map(item => `
      <div class="pre-order-row">
        <div class="pre-order-main">
          <span class="pre-order-name">${itemName(item)}</span>
          <span class="pre-order-price">${formatPrice(item.price)}</span>
        </div>
        <div class="qty-control">
          <button class="qty-btn" type="button" onclick="changePreOrderQty(${item.id},-1)">−</button>
          <span class="qty-val" id="preqty-${item.id}">${reservationPreOrder[item.id]?.qty || 0}</span>
          <button class="qty-btn" type="button" onclick="changePreOrderQty(${item.id},1)">+</button>
        </div>
      </div>`).join('');
}

function changePreOrderQty(id, delta) {
  const item = MENU.find(m => m.id === id);
  if (!item || item.price === 0) return;
  if (!reservationPreOrder[id]) reservationPreOrder[id] = { item, qty: 0 };
  reservationPreOrder[id].qty = Math.max(0, reservationPreOrder[id].qty + delta);
  if (reservationPreOrder[id].qty === 0) delete reservationPreOrder[id];
  const el = document.getElementById(`preqty-${id}`);
  if (el) el.textContent = reservationPreOrder[id]?.qty || 0;
}

function checkAvailability(date, time) {
  const bookings = JSON.parse(localStorage.getItem('titisushi_bookings') || '[]');
  const s = new Date(`${date}T${time}`);
  const e = new Date(s.getTime() + CONFIG.slotDurationMins * 60000);
  const conflicts = bookings.filter(b => {
    const bs = new Date(`${b.date}T${b.time}`);
    const be = new Date(bs.getTime() + CONFIG.slotDurationMins * 60000);
    return !(e <= bs || s >= be);
  });
  return conflicts.length < CONFIG.maxTablesPerSlot;
}

async function submitReserva() {
  const name   = document.getElementById('resName').value.trim();
  const phone  = document.getElementById('resPhone').value.trim();
  const date   = document.getElementById('resDate').value;
  const time   = document.getElementById('resTime').value;
  const people = document.getElementById('resPeople').value;
  const notes  = document.getElementById('resNotes').value.trim();
  const pre    = document.querySelector('input[name="preorder"]:checked').value === 'sim';
  const avEl   = document.getElementById('avail-result');

  if (!name || !phone || !date || !time || !people) { showToast('⚠️ Preencha todos os campos!'); return; }
  const [yy, mm, dd] = date.split('-').map(Number);
  if (new Date(yy, mm - 1, dd).getDay() === 0) {
    avEl.className='err'; avEl.style.display='block';
    avEl.textContent = currentLang === 'en'
      ? '😔 Closed on Sunday. Please choose another day.'
      : '😔 Fechado ao domingo. Escolha outro dia.';
    return;
  }
  const h = parseInt(time.split(':')[0]);
  if (h < 17 || h >= 23) {
    avEl.className='err'; avEl.style.display='block';
    avEl.textContent='❌ Reservas entre 17:00 e 22:30.'; return;
  }
  if (!checkAvailability(date, time)) {
    avEl.className='err'; avEl.style.display='block';
    avEl.textContent='❌ Sem disponibilidade. Tente outro horário ou contacte-nos.'; return;
  }
  avEl.className='ok'; avEl.style.display='block'; avEl.textContent='✅ Horário disponível! A registar...';

  let preItems = [];
  if (pre) {
    preItems = Object.values(reservationPreOrder).filter(i => i.qty > 0);
  }

  const bookings = JSON.parse(localStorage.getItem('titisushi_bookings') || '[]');
  bookings.push({ date, time, people, name });
  localStorage.setItem('titisushi_bookings', JSON.stringify(bookings));

  const dateStr = new Date(date).toLocaleDateString('pt-PT');
  let wm = `📅 *RESERVA – TITI SUSHI LOUNGE*\n━━━━━━━━━━━━━━━━━━━━\n`;
  wm += `*Nome:* ${name}\n*Contacto:* ${phone}\n*Data:* ${dateStr}\n*Hora:* ${time}\n*Pessoas:* ${people}\n`;
  if (preItems.length) {
    wm += `\n*Pré-pedido:*\n`;
    preItems.forEach(({item, qty}) => wm += `  ${qty}× ${itemName(item)} — ${formatPrice(item.price * qty)}\n`);
    const preTotal = preItems.reduce((s, {item, qty}) => s + item.price * qty, 0);
    wm += `*Total pré-pedido:* ${formatPrice(preTotal)}\n`;
  }
  if (notes) wm += `\n*Notas:* ${notes}\n`;

  try { await notionCreateReservation({name, phone, date, time, people, notes, preItems}); } catch(e) {}

  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(wm)}`, '_blank');
  document.getElementById('resSuccess').style.display = 'block';
  avEl.textContent = '✅ Mesa reservada com sucesso!';
  showToast('✅ Reserva efetuada!');
}

/* ── Notion API ─────────────────────────────────────────────── */
async function notionAPI(ep, body) {
  if (!CONFIG.notionToken || CONFIG.notionToken === 'SEU_TOKEN_NOTION_AQUI') return;
  return fetch(`https://api.notion.com/v1/${ep}`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${CONFIG.notionToken}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then(r => r.json());
}

async function notionCreateOrder({name, phone, tipo, addr, items, total}) {
  await notionAPI('pages', {
    parent: { database_id: CONFIG.notionOrdersDbId },
    properties: {
      "Nome":      { title: [{ text: { content: name || 'Sem nome' } }] },
      "Telefone":  { phone_number: phone },
      "Tipo":      { select: { name: tipo === 'delivery' ? 'Delivery' : 'Takeaway' } },
      "Morada":    { rich_text: [{ text: { content: addr } }] },
      "Itens":     { rich_text: [{ text: { content: items.map(({item,qty}) => `${qty}× ${itemName(item)}`).join(', ') } }] },
      "Total CVE": { number: total },
      "Data":      { date: { start: new Date().toISOString() } },
      "Estado":    { select: { name: 'Pendente' } },
    },
  });
}

async function notionCreateReservation({name, phone, date, time, people, notes, preItems}) {
  await notionAPI('pages', {
    parent: { database_id: CONFIG.notionReservationsDbId },
    properties: {
      "Nome":       { title: [{ text: { content: name } }] },
      "Telefone":   { phone_number: phone },
      "Data":       { date: { start: `${date}T${time}:00` } },
      "Pessoas":    { rich_text: [{ text: { content: people } }] },
      "Pré-pedido": { rich_text: [{ text: { content: preItems.map(({item, qty}) => `${qty}× ${itemName(item)}`).join(', ') || 'Nenhum' } }] },
      "Notas":      { rich_text: [{ text: { content: notes || '' } }] },
      "Estado":     { select: { name: 'Confirmada' } },
    },
  });
}

/* ── Toast ──────────────────────────────────────────────────── */
let tt;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2800);
}

/* ── Mobile Nav ─────────────────────────────────────────────── */
function toggleMenu() { document.getElementById('navLinks').classList.toggle('open'); }

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.textContent = value;
}

function setHTML(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = value;
}

function setPlaceholder(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.placeholder = value;
}

function applyStaticText() {
  const t = UI[currentLang];
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt';
  document.getElementById('langToggle').textContent = currentLang === 'en' ? 'PT' : 'EN';

  setText('.nav-links a[href="#menu"]', t.navMenu);
  setText('.nav-links a[href="#order"]', t.navOrder);
  setText('.nav-links a[href="#reservas"]', t.navReservations);
  setText('.nav-links a[href="#footer"]', t.navContact);
  setText('.cart-label', currentLang === 'en' ? 'Cart' : 'Carrinho');

  setHTML('.hero-eyebrow', `<span class="hero-eyebrow-dot"></span>${t.heroEyebrow}`);
  setText('.hero-subtitle', t.heroSubtitle);
  setText('.hero-desc', t.heroDesc);
  setText('.hero-ctas .btn-gold', t.seeMenu);
  setText('.hero-ctas .btn-outline', t.reserveTable);
  const statLabels = document.querySelectorAll('.hero-stat-label');
  [t.status, t.schedule, t.location, t.phone].forEach((txt, i) => { if (statLabels[i]) statLabels[i].textContent = txt; });

  const ticker = [t.tickerDelivery, t.tickerTakeaway, t.tickerReservations, t.tickerLocation, `📞 +238 587 02 56`, t.tickerSchedule];
  document.querySelectorAll('.ticker-item').forEach((el, i) => { el.textContent = ticker[i % ticker.length]; });

  setText('#menu .badge', t.menuBadge);
  setText('#menu .section-title', t.menuTitle);
  setText('#menu .section-sub', t.menuSub);

  setText('#order .badge', t.orderBadge);
  setText('#order .section-title', t.orderTitle);
  setText('#order .section-sub', t.orderSub);
  setText('.order-form h3', t.orderForm);
  setHTML('.order-note', t.orderNote);
  setText('.cart-header h3', currentLang === 'en' ? '🛒 Cart' : '🛒 Carrinho');
  setText('.cart-total span:first-child', t.total);
  setText('.cart-footer .btn', t.finalOrder);

  const orderLabels = document.querySelectorAll('.order-form .form-group > label');
  [t.name, t.contact, t.orderType, t.address, t.orderNotes, t.pickupTime, t.orderNotes].forEach((txt, i) => {
    if (orderLabels[i]) orderLabels[i].textContent = txt;
  });
  setHTML('#rcDelivery', `<input type="radio" name="tipo" value="delivery" ${document.querySelector('input[name="tipo"][value="delivery"]').checked ? 'checked' : ''} onchange="toggleOrderType(this)" /> ${t.deliver}`);
  setHTML('#rcTakeaway', `<input type="radio" name="tipo" value="takeaway" ${document.querySelector('input[name="tipo"][value="takeaway"]').checked ? 'checked' : ''} onchange="toggleOrderType(this)" /> ${t.pickup}`);
  setText('#takeawayFields small', t.pickupHint);
  setText('.order-form .btn-full', t.previewSend);
  setPlaceholder('#ordName', currentLang === 'en' ? 'Ex: Ana Silva' : 'Ex: Ana Silva');
  setPlaceholder('#ordPhone', '+238 9xx xx xx');
  setPlaceholder('#ordAddress', currentLang === 'en' ? 'Street, number, area, Praia' : 'Rua, nº, bairro, Praia');
  setPlaceholder('#ordNotes', currentLang === 'en' ? 'Allergy, floor...' : 'Alergia, piso...');
  setPlaceholder('#ordNotesTkw', currentLang === 'en' ? 'Any notes?' : 'Alguma observação?');

  setText('#reservas .badge', t.reservationBadge);
  setText('#reservas .section-title', t.reservationTitle);
  setText('#reservas .section-sub', t.reservationSub);
  setText('.reservas-info h2', t.resInfoTitle);
  setText('.reservas-info p', t.resInfoText);
  const feats = document.querySelectorAll('.res-feat');
  [t.resFeat1, t.resFeat2, t.resFeat3, t.resFeat4].forEach((txt, i) => { if (feats[i]) feats[i].textContent = txt; });
  setText('.res-form h3', t.resForm);
  const resLabels = document.querySelectorAll('.res-form .form-group > label');
  [t.name, t.contact, t.date, t.time, t.people, t.preorderAsk, t.preorderItems, t.orderNotes].forEach((txt, i) => {
    if (resLabels[i]) resLabels[i].textContent = txt;
  });
  setHTML('#rcPreNo', `<input type="radio" name="preorder" value="nao" ${document.querySelector('input[name="preorder"][value="nao"]').checked ? 'checked' : ''} onchange="togglePreOrder(this)" /> ${t.no}`);
  setHTML('#rcPreYes', `<input type="radio" name="preorder" value="sim" ${document.querySelector('input[name="preorder"][value="sim"]').checked ? 'checked' : ''} onchange="togglePreOrder(this)" /> ${t.yes}`);
  setText('.res-form .btn-full', t.verifyReserve);
  setPlaceholder('#resName', currentLang === 'en' ? 'Ex: John Monteiro' : 'Ex: João Monteiro');
  setPlaceholder('#resPhone', '+238 9xx xx xx');
  setPlaceholder('#resNotes', currentLang === 'en' ? 'Birthday, allergies, etc.' : 'Aniversário, alergias, etc.');

  setText('.footer-col:nth-of-type(2) h4', t.footerHours);
  setText('.footer-col:nth-of-type(3) h4', t.footerContacts);
  setText('#closedDayFooter', t.closedFooter);

  document.querySelectorAll('#resTime option[value=""], #resPeople option[value=""]').forEach(o => o.textContent = t.select);
  updateOpenStatus();
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'pt' : 'en';
  localStorage.setItem('titi_lang', currentLang);
  applyStaticText();
  renderTakeawayTimes();
  renderMenu();
  updateCartUI();
  updateReservationWeekday();
}

function localDateValue(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function updateReservationWeekday() {
  const input = document.getElementById('resDate');
  const label = document.getElementById('resDateWeekday');
  if (!input || !label || !input.value) return;

  const [y, m, d] = input.value.split('-').map(Number);
  const selected = new Date(y, m - 1, d);
  const today = localDateValue() === input.value;
  const locale = currentLang === 'en' ? 'en-US' : 'pt-PT';
  const weekday = selected.toLocaleDateString(locale, { weekday: 'long' });
  const fullDate = selected.toLocaleDateString(locale, { day: '2-digit', month: 'long', year: 'numeric' });
  label.textContent = `${today ? (currentLang === 'en' ? 'Today, ' : 'Hoje, ') : ''}${weekday}, ${fullDate}`;
}

/* ── Init ───────────────────────────────────────────────────── */
document.getElementById('resDate').min = localDateValue();
document.getElementById('resDate').value = localDateValue();
applyStaticText();
renderTakeawayTimes();
renderMenu();
updateCartUI();

// ── Mobile scroll hint ──────────────────────────────────────────
(function() {
  const cats = document.getElementById('menuCats');
  const hint = document.getElementById('catsScrollHint');
  if (!cats || !hint) return;
  function checkScroll() {
    const atEnd = cats.scrollLeft + cats.clientWidth >= cats.scrollWidth - 8;
    hint.classList.toggle('hidden', atEnd);
  }
  cats.addEventListener('scroll', checkScroll, { passive: true });
  // Also hide hint if content doesn't overflow
  window.addEventListener('resize', checkScroll);
  checkScroll();
})();
