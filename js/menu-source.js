/* ═══════════════════════════════════════════════════
   FONTE DO MENU
   Carrega o menu da API do Pagali Food ou, em alternativa,
   o menu local de js/menu-data.js.
═══════════════════════════════════════════════════ */

// Categorias de bebidas do menu local (ficam fora do pré-pedido das reservas).
const LOCAL_DRINK_CATS = ["Cervejas", "Vinhos", "Outras bebidas", "Kombini"];

const MENU_FETCH_TIMEOUT_MS = 10000;

function menuSourceName() {
  const fromUrl = new URLSearchParams(window.location.search).get('menu');
  const name = fromUrl || CONFIG.menuSource;
  return name === 'local' || (CONFIG.pagali && CONFIG.pagali[name]) ? name : 'local';
}

function localMenu() {
  return {
    source: 'local',
    items: LOCAL_MENU,
    categories: [...new Set(LOCAL_MENU.map(i => i.cat))],
    drinkCats: LOCAL_DRINK_CATS,
  };
}

// Converte a resposta de GET /food/restaurants/:id/menu para o formato do site.
function mapPagaliMenu(data) {
  const cats = new Map((data.categories || []).map(c => [c.id, c]));

  const rootOf = (cat) => {
    let current = cat;
    for (let depth = 0; current && current.parentId && cats.has(current.parentId) && depth < 10; depth++) {
      current = cats.get(current.parentId);
    }
    return current;
  };
  const isDrinkCat = (cat) => /^bebidas$/i.test((rootOf(cat) || {}).name || '');

  const items = (data.items || [])
    .filter(i => Number(i.available) === 1 && i.status === 'A' && Number(i.price) > 0)
    .map(i => {
      const cat = cats.get(i.categoryId);
      return {
        id: i.id,
        pagaliId: i.id,
        cat: (cat && cat.name) || i.categoryName || 'Outros',
        name: i.name,
        desc: i.description || '',
        price: Number(i.price),
        photo: i.imageUrl || null,
        drink: cat ? isDrinkCat(cat) : false,
      };
    });

  // Ordem: comida antes de bebidas, depois a ordem definida no Pagali Food.
  const orderKey = (name) => {
    const cat = [...cats.values()].find(c => c.name === name);
    if (!cat) return [1, 999, 999, name];
    const root = rootOf(cat) || cat;
    return [isDrinkCat(cat) ? 1 : 0, root.displayOrder || 0, cat.displayOrder || 0, name];
  };
  const compare = (a, b) => {
    const ka = orderKey(a), kb = orderKey(b);
    for (let n = 0; n < ka.length; n++) {
      if (ka[n] < kb[n]) return -1;
      if (ka[n] > kb[n]) return 1;
    }
    return 0;
  };

  const categories = [...new Set(items.map(i => i.cat))].sort(compare);
  const drinkCats = [...new Set(items.filter(i => i.drink).map(i => i.cat))];
  return { items, categories, drinkCats };
}

async function loadMenu() {
  const source = menuSourceName();
  if (source === 'local') return localMenu();

  const { apiBase, restaurantId } = CONFIG.pagali[source];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MENU_FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(`${apiBase}/food/restaurants/${restaurantId}/menu`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    // A API devolve 200 com items vazios para um restaurante que não existe.
    if (!json.success || !json.data || !json.data.items || !json.data.items.length) {
      throw new Error('menu vazio');
    }
    const menu = mapPagaliMenu(json.data);
    if (!menu.items.length) throw new Error('sem itens disponíveis');
    return { source, ...menu };
  } catch (err) {
    console.warn(`[menu] Pagali Food (${source}) indisponível, a usar o menu local:`, err);
    return localMenu();
  } finally {
    clearTimeout(timer);
  }
}
