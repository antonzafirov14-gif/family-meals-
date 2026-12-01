(function () {
  'use strict';
  var ING = window.FM_INGREDIENTS, RECIPES = window.FM_RECIPES;
  var KEY = 'fm-state-v1';
  var SLOTS = ['breakfast', 'lunch', 'snack', 'dinner'];
  var SLOT_TIME = { breakfast: '08:00', lunch: '13:00', snack: '16:30', dinner: '19:30' };

  var T = {
    bg: {
      morning: 'Добро утро', day: 'Добър ден', evening: 'Добър вечер',
      inPantry: 'В килера имаш', pantryEmpty: 'Какво имаш вкъщи?', pantryEmptyHint: 'Докосни продуктите, които имаш:',
      whatCook: 'Какво да сготвя?', onMenu: 'В менюто днес', swap: 'Смени',
      breakfast: 'Закуска', lunch: 'Обяд', dinner: 'Вечеря', snack: 'Междинно', all: 'Всички',
      toBuy: 'За пазаруване', products: 'продукта в списъка', pantry: 'Килер', inPantryCount: 'продукта вкъщи',
      today: 'Днес', recipes: 'Рецепти', shopping: 'Покупки', me: 'Аз',
      searchPh: 'Търси рецепта или продукт', cookNow: 'Мога да сготвя', canCook: 'Можеш да го сготвиш сега',
      missing: 'Липсват', min: 'мин', serves: 'порции', ingredients: 'Продукти', steps: 'Приготвяне',
      addMissing: 'Добави липсващите в покупки', putMenu: 'Сложи в менюто днес', close: 'Затвори',
      addedShop: 'Добавено в покупки', addedMenu: 'Сложено в менюто', list: 'Списък',
      addItem: 'Добави продукт', add: 'Добави', moveToPantry: 'Прибери купеното в килера',
      movedPantry: 'Прибрано в килера', shopEmpty: 'Списъкът е празен. Добави продукт отгоре или от рецепта.',
      pantryEmptyList: 'Килерът е празен. Добави какво имаш вкъщи, за да ти предлагаме ястия.',
      quickAdd: 'Бързо добавяне', noResults: 'Няма такава рецепта.',
      settings: 'Настройки', language: 'Език', theme: 'Тема', light: 'Светла', dark: 'Тъмна', auto: 'Авто',
      yourName: 'Твоето име', namePh: 'напр. Зафи', guestNote: 'Гост режим: данните се пазят само на този телефон.',
      reset: 'Изтрий всички данни', resetConfirm: 'Натисни пак, за да изтриеш', install: 'Сложи на началния екран',
      installHint: 'iPhone: Сподели → „Добави към началния екран“. Android: менюто ⋮ → „Инсталирай приложение“.',
      tagline: 'Какво да сготвим днес?', intro: 'Кажи какво имаш вкъщи и ще ти предложим ястие. Планирай деня и пазарувай без да забравяш нищо.',
      tryGuest: 'Започни без регистрация', familySoon: 'Семеен профил — скоро', guestLocal: 'Гост режимът пази данните само на този телефон',
      demoHave: 'Имаш: пилешко, ориз, моркови', done: 'Готово', staple: 'вкъщи', cooked: 'Сготвено',
      nothingCook: 'Още няма ястие само от твоите продукти. Ето най-близките:',
      mine: 'Мои', newRecipe: 'Нова рецепта', editRecipe: 'Редактирай рецептата', recipeName: 'Име на рецептата', recipeNamePh: 'напр. Мусака на мама',
      type: 'Вид', timeMin: 'Време (мин)', servings: 'Порции', ingName: 'Продукт', amount: 'Количество', addIng: 'Добави продукт',
      stepsHint: 'Всяка стъпка на нов ред', save: 'Запази', saved: 'Рецептата е запазена', edit: 'Редактирай', del: 'Изтрий',
      delConfirm: 'Натисни пак, за да изтриеш', deleted: 'Рецептата е изтрита', needName: 'Напиши име на рецептата', needIng: 'Добави поне един продукт',
      myRecipe: 'Моя рецепта', removeRow: 'Премахни'
    },
    en: {
      morning: 'Good morning', day: 'Good afternoon', evening: 'Good evening',
      inPantry: 'In your pantry', pantryEmpty: 'What do you have at home?', pantryEmptyHint: 'Tap the things you have:',
      whatCook: 'What can I cook?', onMenu: 'On the menu today', swap: 'Swap',
      breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snack: 'Snack', all: 'All',
      toBuy: 'To buy', products: 'items on the list', pantry: 'Pantry', inPantryCount: 'items at home',
      today: 'Today', recipes: 'Recipes', shopping: 'Shopping', me: 'Me',
      searchPh: 'Search a recipe or ingredient', cookNow: 'I can cook', canCook: 'You can cook this now',
      missing: 'Missing', min: 'min', serves: 'servings', ingredients: 'Ingredients', steps: 'Steps',
      addMissing: 'Add missing to shopping', putMenu: 'Put on today’s menu', close: 'Close',
      addedShop: 'Added to shopping', addedMenu: 'Added to the menu', list: 'List',
      addItem: 'Add an item', add: 'Add', moveToPantry: 'Move bought items to pantry',
      movedPantry: 'Moved to pantry', shopEmpty: 'The list is empty. Add an item above or from a recipe.',
      pantryEmptyList: 'Your pantry is empty. Add what you have so we can suggest meals.',
      quickAdd: 'Quick add', noResults: 'No such recipe.',
      settings: 'Settings', language: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark', auto: 'Auto',
      yourName: 'Your name', namePh: 'e.g. Zafi', guestNote: 'Guest mode: your data stays on this phone only.',
      reset: 'Delete all data', resetConfirm: 'Tap again to delete', install: 'Add to home screen',
      installHint: 'iPhone: Share → “Add to Home Screen”. Android: menu ⋮ → “Install app”.',
      tagline: 'What shall we cook today?', intro: 'Tell us what you have at home and we’ll suggest a meal. Plan the day and shop without forgetting anything.',
      tryGuest: 'Start without signing up', familySoon: 'Family profile — coming soon', guestLocal: 'Guest mode keeps your data on this phone only',
      demoHave: 'You have: chicken, rice, carrots', done: 'Done', staple: 'at home', cooked: 'Cooked',
      nothingCook: 'Nothing fully matches your pantry yet. Closest options:',
      mine: 'Mine', newRecipe: 'New recipe', editRecipe: 'Edit recipe', recipeName: 'Recipe name', recipeNamePh: 'e.g. Mum’s moussaka',
      type: 'Type', timeMin: 'Time (min)', servings: 'Servings', ingName: 'Ingredient', amount: 'Amount', addIng: 'Add ingredient',
      stepsHint: 'One step per line', save: 'Save', saved: 'Recipe saved', edit: 'Edit', del: 'Delete',
      delConfirm: 'Tap again to delete', deleted: 'Recipe deleted', needName: 'Give the recipe a name', needIng: 'Add at least one ingredient',
      myRecipe: 'My recipe', removeRow: 'Remove'
    }
  };
  var UNITS_EN = [['скилидки', 'cloves'], ['скилидка', 'clove'], ['консерви', 'cans'], ['филии', 'slices'], ['с.л.', 'tbsp'], ['ч.л.', 'tsp'],
    ['мл', 'ml'], ['кг', 'kg'], ['г', 'g'], ['л', 'l'], ['на вкус', 'to taste'], ['щипка', 'pinch'], ['за поливане', 'to drizzle']];

  // ---------- state ----------
  function defaults() {
    return { v: 1, started: false, lang: 'bg', theme: 'auto', name: '',
      pantry: [], shopping: [], menu: {}, eaten: {}, custom: [] };
  }
  var S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = defaults(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var ui = { view: 'today', filter: 'all', query: '', shopTab: 'list', sheet: null, resetArmed: false };

  function t(k) { return (T[S.lang] && T[S.lang][k]) || T.bg[k] || k; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ingName(k) { return ING[k] ? ING[k][S.lang] : k.replace(/^txt:/, ''); }
  function qty(q) { if (S.lang !== 'en') return q; var out = q; UNITS_EN.forEach(function (u) { out = out.split(u[0]).join(u[1]); }); return out; }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function all() { return RECIPES.concat(S.custom || []); }
  function byId(id) { var a = all(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function uid() { return Math.random().toString(36).slice(2, 9); }

  function matchKey(text) {
    var n = text.trim().toLowerCase();
    if (!n) return null;
    for (var k in ING) { if (ING[k].bg.toLowerCase() === n || ING[k].en.toLowerCase() === n) return k; }
    return null;
  }
  function pantryHas(k) { return S.pantry.indexOf(k) !== -1; }
  function match(r) {
    var need = r.ings.map(function (i) { return i[0]; }).filter(function (k) { return !(ING[k] && ING[k].staple); });
    var have = need.filter(pantryHas);
    var missing = need.filter(function (k) { return !pantryHas(k); });
    return { need: need.length, have: have.length, missing: missing, score: need.length ? have.length / need.length : 0, can: missing.length === 0 };
  }

  // ---------- today's menu ----------
  function seeded(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }
  function pickFor(slot, exclude) {
    var pool = all().filter(function (r) { return r.cat === slot && r.id !== exclude; });
    if (!pool.length) pool = all().filter(function (r) { return r.cat === slot; });
    var day = todayKey();
    pool.sort(function (a, b) { return (match(b).score - match(a).score) || (seeded(day + a.id) - seeded(day + b.id)); });
    return pool[0] ? pool[0].id : null;
  }
  function todayMenu() {
    var d = todayKey();
    if (!S.menu[d]) { S.menu = {}; S.menu[d] = {}; }
    SLOTS.forEach(function (s) { if (!S.menu[d][s] || !byId(S.menu[d][s])) S.menu[d][s] = pickFor(s); });
    if (!S.eaten[d]) { S.eaten = {}; S.eaten[d] = {}; }
    save();
    return S.menu[d];
  }

  // ---------- icons ----------
  var I = {
    home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/></svg>',
    book: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M9 9h6M9 13h4"/></svg>',
    cart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h2l2 11h10l2-8H7"/><circle cx="10" cy="20" r="1"/><circle cx="17" cy="20" r="1"/></svg>',
    user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    swap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>',
    plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    logo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 3v8a2 2 0 002 2v8M11 3v6M7 7h4M17 3c-2 2-2 6 0 8v10"/></svg>'
  };

  function langSeg() {
    return '<div class="seg" role="group" aria-label="' + t('language') + '">' +
      '<button data-act="lang" data-v="bg" class="' + (S.lang === 'bg' ? 'on' : '') + '" aria-pressed="' + (S.lang === 'bg') + '">BG</button>' +
      '<button data-act="lang" data-v="en" class="' + (S.lang === 'en' ? 'on' : '') + '" aria-pressed="' + (S.lang === 'en') + '">EN</button></div>';
  }

  // ---------- screens ----------
  function welcome() {
    return '<div class="welcome">' +
      '<div class="row between"><div class="row"><div class="logo">' + I.logo + '</div><span class="display" style="font-size:17px">Family Meals</span></div>' + langSeg() + '</div>' +
      '<div class="art"><div style="background:rgba(255,255,255,.12);border-radius:14px;padding:12px 14px;font-size:14px">' + t('demoHave') + '</div>' +
      '<div style="background:#fff;color:#17211C;border-radius:14px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:14px;font-weight:600">' +
      esc(byId('chicken-rice').name[S.lang]) + '</span><span style="font-size:12px;color:#1F5A3D;font-weight:700">35 ' + t('min') + '</span></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:10px"><h1 style="font-size:30px;line-height:1.15">' + t('tagline') + '</h1>' +
      '<p class="muted" style="margin:0;font-size:15px;line-height:1.5">' + t('intro') + '</p></div>' +
      '<div style="display:flex;flex-direction:column;gap:10px"><button class="btn btn-primary btn-block" style="min-height:54px;font-size:16px" data-act="start">' + t('tryGuest') + '</button>' +
      '<button class="btn btn-ghost btn-block" style="min-height:54px;font-size:16px" disabled aria-disabled="true">' + t('familySoon') + '</button>' +
      '<span class="tiny muted" style="text-align:center">' + t('guestLocal') + '</span></div></div>';
  }

  function greeting() { var h = new Date().getHours(); return h < 12 ? t('morning') : h < 18 ? t('day') : t('evening'); }

  function todayView() {
    var menu = todayMenu(), d = todayKey();
    var dateStr = new Date().toLocaleDateString(S.lang === 'bg' ? 'bg-BG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    dateStr = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    var h = '<div class="row between"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><span class="small muted">' + esc(dateStr) + '</span>' +
      '<h1 style="font-size:26px">' + greeting() + (S.name ? ', ' + esc(S.name) : '') + '</h1></div>' + langSeg() + '</div>';

    // pantry hero
    h += '<section class="hero" aria-label="' + t('pantry') + '">';
    if (S.pantry.length && !ui.picking) {
      var shown = S.pantry.slice(0, 5);
      h += '<span class="label">' + t('inPantry') + '</span><div class="chips">' + shown.map(function (k) { return '<span class="chip">' + esc(ingName(k)) + '</span>'; }).join('') +
        (S.pantry.length > 5 ? '<span class="chip">+' + (S.pantry.length - 5) + '</span>' : '') +
        '<button class="chip" style="border:0;color:#fff;font-weight:700" data-act="pick" aria-label="' + t('addItem') + '">+</button></div>';
      h += '<button class="btn btn-hero" data-act="whatCook">' + I.search + t('whatCook') + '</button>';
    } else {
      h += '<span class="label">' + t('pantryEmpty') + '</span><span class="small" style="color:var(--hero-label)">' + t('pantryEmptyHint') + '</span><div class="chips">' +
        ['chicken', 'rice', 'eggs', 'milk', 'potato', 'onion', 'carrot', 'tomato', 'pepper', 'pasta', 'mince', 'oats', 'banana', 'lentils'].map(function (k) {
          var on = pantryHas(k);
          return '<button class="chip" style="border:0;min-height:34px;' + (on ? 'background:#fff;color:#1F5A3D;font-weight:600' : 'color:#fff') + '" data-act="pickToggle" data-k="' + k + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '+ ') + esc(ingName(k)) + '</button>';
        }).join('') + '</div>';
      h += S.pantry.length ? '<button class="btn btn-hero" data-act="pickDone">' + t('done') + ' · ' + t('whatCook') + '</button>' : '';
    }
    h += '</section>';

    // menu
    h += '<section style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:18px">' + t('onMenu') + '</h2><div class="card list">';
    SLOTS.forEach(function (s) {
      var r = byId(menu[s]); if (!r) return;
      var eaten = S.eaten[d] && S.eaten[d][s];
      var slotStyle = s === 'dinner' ? 'background:var(--brand);color:var(--brand-ink)' : s === 'breakfast' ? 'background:var(--amber-bg);color:var(--amber)' : 'background:var(--brand-soft);color:var(--brand-text)';
      h += '<div class="item"><div class="slot" style="' + slotStyle + '">' + SLOT_TIME[s] + '</div>' +
        '<button data-act="open" data-id="' + r.id + '" style="border:0;background:none;padding:0;text-align:left" class="grow"><span class="tiny muted">' + t(s) + ' · ' + r.time + ' ' + t('min') + '</span>' +
        '<span class="title ' + (eaten ? 'done-text' : '') + '">' + esc(r.name[S.lang]) + '</span></button>' +
        '<button class="icon-btn plain" style="width:36px;height:36px;border-radius:10px" data-act="swap" data-slot="' + s + '" aria-label="' + t('swap') + '">' + I.swap + '</button>' +
        '<button class="check ' + (eaten ? 'on' : '') + '" style="background:' + (eaten ? 'var(--brand)' : 'none') + '" data-act="eaten" data-slot="' + s + '" aria-label="' + t('cooked') + '" aria-pressed="' + !!eaten + '">' + (eaten ? I.check : '') + '</button></div>';
    });
    h += '</div></section>';

    var open = S.shopping.filter(function (i) { return !i.done; }).length;
    h += '<div class="grid2"><button class="card stat" data-act="go" data-v="shop" data-tab="list"><span class="tiny muted">' + t('toBuy') + '</span><span class="num">' + open + '</span><span class="tiny muted">' + t('products') + '</span></button>' +
      '<button class="card stat" data-act="go" data-v="shop" data-tab="pantry"><span class="tiny muted">' + t('pantry') + '</span><span class="num">' + S.pantry.length + '</span><span class="tiny muted">' + t('inPantryCount') + '</span></button></div>';
    return '<main class="screen">' + h + '</main>';
  }

  function recipesView() {
    var f = ['all', 'cookNow', 'breakfast', 'lunch', 'dinner', 'snack'];
    if ((S.custom || []).length) f.splice(2, 0, 'mine');
    return '<main class="screen"><div class="row between"><h1 style="font-size:26px">' + t('recipes') + '</h1><div class="row">' + langSeg() +
      '<button class="icon-btn" data-act="newRecipe" aria-label="' + t('newRecipe') + '">' + I.plus + '</button></div></div>' +
      '<label class="search">' + I.search + '<input id="q" type="search" placeholder="' + t('searchPh') + '" aria-label="' + t('searchPh') + '" value="' + esc(ui.query) + '"></label>' +
      '<div class="filters" role="group">' + f.map(function (k) { return '<button data-act="filter" data-v="' + k + '" class="' + (ui.filter === k ? 'on' : '') + '" aria-pressed="' + (ui.filter === k) + '">' + t(k) + '</button>'; }).join('') + '</div>' +
      '<div id="rlist" style="display:flex;flex-direction:column;gap:10px">' + recipeList() + '</div></main>';
  }

  function recipeList() {
    var q = ui.query.trim().toLowerCase();
    var list = all().filter(function (r) {
      if (ui.filter === 'mine') { if (!r.custom) return false; }
      else if (ui.filter !== 'all' && ui.filter !== 'cookNow' && r.cat !== ui.filter) return false;
      if (!q) return true;
      if (r.name.bg.toLowerCase().indexOf(q) !== -1 || r.name.en.toLowerCase().indexOf(q) !== -1) return true;
      return r.ings.some(function (i) { var g = ING[i[0]]; return g && (g.bg.toLowerCase().indexOf(q) !== -1 || g.en.toLowerCase().indexOf(q) !== -1); });
    });
    var pre = '';
    if (ui.filter === 'cookNow') {
      list.sort(function (a, b) { return match(b).score - match(a).score; });
      var full = list.filter(function (r) { return match(r).can; });
      if (full.length) list = full; else { list = list.slice(0, 6); pre = '<p class="small muted" style="margin:0">' + t('nothingCook') + '</p>'; }
    }
    if (!list.length) return '<div class="empty">' + t('noResults') + '</div>';
    var first = list[0], rest = list.slice(1);
    var h = pre + rcard(first, true);
    if (rest.length) h += '<div class="grid2">' + rest.map(function (r) { return rcard(r, false); }).join('') + '</div>';
    return h;
  }

  function rcard(r, big) {
    var m = match(r);
    var badge = m.can ? '<span class="badge">' + (big ? t('canCook') : '✓') + '</span>'
      : (m.have ? '<span class="badge partial">' + t('missing') + ': ' + m.missing.length + '</span>' : '');
    if (r.custom) badge = '<span class="badge" style="background:#1F5A3D;color:#fff;margin-right:4px">' + t('mine') + '</span>' + badge;
    return '<button class="rcard ' + (big ? 'big' : '') + '" data-act="open" data-id="' + r.id + '"><div class="img" style="background:' + r.tint + '">' + badge + '</div>' +
      '<div class="body"><span class="' + (big ? 'display' : 'title') + '" style="' + (big ? 'font-size:17px' : 'font-size:14px') + '">' + esc(r.name[S.lang]) + '</span>' +
      '<span class="tiny muted">' + r.time + ' ' + t('min') + ' · ' + (big ? r.serves + ' ' + t('serves') + ' · ' : '') + t(r.cat) + '</span></div></button>';
  }

  function shopView() {
    var h = '<div class="row between"><h1 style="font-size:26px">' + (ui.shopTab === 'list' ? t('shopping') : t('pantry')) + '</h1>' +
      '<div class="seg" role="group"><button data-act="shopTab" data-v="list" class="' + (ui.shopTab === 'list' ? 'on' : '') + '">' + t('list') + '</button>' +
      '<button data-act="shopTab" data-v="pantry" class="' + (ui.shopTab === 'pantry' ? 'on' : '') + '">' + t('pantry') + '</button></div></div>';
    var dl = '<datalist id="ings">' + Object.keys(ING).filter(function (k) { return !ING[k].staple; }).map(function (k) { return '<option value="' + esc(ING[k][S.lang]) + '">'; }).join('') + '</datalist>';
    if (ui.shopTab === 'list') {
      h += '<form class="addrow" data-form="shop"><input name="item" list="ings" placeholder="' + t('addItem') + '" aria-label="' + t('addItem') + '" autocomplete="off"><button class="icon-btn" aria-label="' + t('add') + '">' + I.plus + '</button></form>' + dl;
      if (!S.shopping.length) h += '<div class="card empty">' + t('shopEmpty') + '</div>';
      else {
        var items = S.shopping.slice().sort(function (a, b) { return a.done - b.done; });
        h += '<div class="card list">' + items.map(function (i) {
          return '<div class="item"><button class="check ' + (i.done ? 'on' : '') + '" data-act="toggle" data-id="' + i.id + '" aria-pressed="' + i.done + '" aria-label="' + esc(i.name) + '">' + (i.done ? I.check : '') + '</button>' +
            '<span class="grow title ' + (i.done ? 'done-text' : '') + '">' + esc(i.key ? ingName(i.key) : i.name) + '</span>' +
            '<button class="icon-btn plain" style="width:36px;height:36px;border-radius:10px" data-act="delShop" data-id="' + i.id + '" aria-label="✕">' + I.x + '</button></div>';
        }).join('') + '</div>';
        var bought = S.shopping.filter(function (i) { return i.done; }).length;
        if (bought) h += '<button class="btn btn-primary btn-block" data-act="toPantry">' + t('moveToPantry') + ' (' + bought + ')</button>';
      }
    } else {
      h += '<form class="addrow" data-form="pantry"><input name="item" list="ings" placeholder="' + t('addItem') + '" aria-label="' + t('addItem') + '" autocomplete="off"><button class="icon-btn" aria-label="' + t('add') + '">' + I.plus + '</button></form>' + dl;
      if (!S.pantry.length) h += '<div class="card empty">' + t('pantryEmptyList') + '</div>';
      else h += '<div class="chips">' + S.pantry.map(function (k) { return '<span class="pchip">' + esc(ingName(k)) + '<button data-act="pantryDel" data-k="' + esc(k) + '" aria-label="✕ ' + esc(ingName(k)) + '">' + I.x + '</button></span>'; }).join('') + '</div>';
      var sugg = Object.keys(ING).filter(function (k) { return !ING[k].staple && !pantryHas(k); }).slice(0, 14);
      if (sugg.length) h += '<h2 style="font-size:16px">' + t('quickAdd') + '</h2><div class="chips">' + sugg.map(function (k) {
        return '<button class="pchip" style="border:0;padding:8px 12px;min-height:36px" data-act="pantryAdd" data-k="' + k + '">+ ' + esc(ingName(k)) + '</button>'; }).join('') + '</div>';
    }
    return '<main class="screen">' + h + '</main>';
  }

  function meView() {
    var th = function (v) { return '<button data-act="theme" data-v="' + v + '" class="' + (S.theme === v ? 'on' : '') + '" aria-pressed="' + (S.theme === v) + '">' + t(v) + '</button>'; };
    return '<main class="screen"><h1 style="font-size:26px">' + t('settings') + '</h1>' +
      '<div class="card"><div class="setting"><span class="title">' + t('language') + '</span>' + langSeg() + '</div>' +
      '<div class="setting"><span class="title">' + t('theme') + '</span><div class="seg">' + th('light') + th('dark') + th('auto') + '</div></div>' +
      '<label class="setting"><span class="title">' + t('yourName') + '</span><input id="name" value="' + esc(S.name) + '" placeholder="' + t('namePh') + '" maxlength="30" style="border:0;background:var(--surface-2);border-radius:10px;padding:8px 10px;width:140px;font-size:16px;outline:none"></label></div>' +
      '<div class="card" style="padding:16px;display:flex;flex-direction:column;gap:6px"><span class="title">' + t('install') + '</span><span class="small muted" style="line-height:1.5">' + t('installHint') + '</span></div>' +
      '<p class="small muted" style="margin:0">' + t('guestNote') + '</p>' +
      '<button class="btn btn-ghost btn-block" style="color:var(--warn)" data-act="reset">' + (ui.resetArmed ? t('resetConfirm') : t('reset')) + '</button></main>';
  }

  function nav() {
    var tabs = [['today', I.home], ['recipes', I.book], ['shop', I.cart], ['me', I.user]];
    return '<nav class="tabs"><div class="brand"><div class="logo">' + I.logo + '</div><span class="display" style="font-size:17px">Family Meals</span></div>' + tabs.map(function (x) {
      return '<button data-act="go" data-v="' + x[0] + '" class="' + (ui.view === x[0] ? 'on' : '') + '" aria-current="' + (ui.view === x[0] ? 'page' : 'false') + '">' + x[1] + (x[0] === 'shop' ? t('shopping') : t(x[0])) + '</button>';
    }).join('') + '</nav>';
  }

  function sheetHtml(r) {
    var m = match(r);
    return '<div class="sheet-wrap" data-act="closeSheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(r.name[S.lang]) + '">' +
      '<div class="head" style="background:' + r.tint + '"><button class="icon-btn" style="background:#fff;color:#17211C" data-act="closeSheet" aria-label="' + t('close') + '">' + I.x + '</button></div>' +
      '<div class="content"><div style="display:flex;flex-direction:column;gap:6px"><h2 style="font-size:24px">' + esc(r.name[S.lang]) + '</h2>' +
      '<span class="small muted">' + r.time + ' ' + t('min') + ' · ' + r.serves + ' ' + t('serves') + ' · ' + t(r.cat) + '</span>' +
      (m.can ? '<span class="small" style="color:var(--brand-text);font-weight:600">' + t('canCook') + '</span>' : '<span class="small" style="color:var(--warn);font-weight:600">' + t('missing') + ': ' + m.missing.map(ingName).map(esc).join(', ') + '</span>') + '</div>' +
      '<section><h3 style="font-size:17px;margin-bottom:4px">' + t('ingredients') + '</h3><div class="card" style="padding:2px 14px">' + r.ings.map(function (i) {
        var k = i[0], st = ING[k] && ING[k].staple, has = pantryHas(k);
        var col = st ? 'var(--line-2)' : has ? 'var(--brand-text)' : 'var(--warn)';
        return '<div class="ing"><span class="row" style="align-items:flex-start;gap:10px"><span class="dot" style="background:' + col + '"></span>' + esc(ingName(k)) + '</span><span class="muted">' + esc(qty(i[1])) + '</span></div>';
      }).join('') + '</div></section>' +
      (r.steps[S.lang].length ? '<section><h3 style="font-size:17px;margin-bottom:10px">' + t('steps') + '</h3><ol class="steps">' + r.steps[S.lang].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section>' : '') +
      '<div style="display:flex;flex-direction:column;gap:10px">' +
      (m.missing.length ? '<button class="btn btn-soft btn-block" data-act="addMissing" data-id="' + r.id + '">' + t('addMissing') + ' (' + m.missing.length + ')</button>' : '') +
      '<button class="btn btn-primary btn-block" data-act="toMenu" data-id="' + r.id + '">' + t('putMenu') + '</button>' +
      (r.custom ? '<div class="grid2"><button class="btn btn-ghost" data-act="editRecipe" data-id="' + r.id + '">' + t('edit') + '</button>' +
        '<button class="btn btn-ghost" style="color:var(--warn)" data-act="delRecipe" data-id="' + r.id + '">' + (ui.delArmed === r.id ? t('delConfirm') : t('del')) + '</button></div>' : '') +
      '</div></div></div></div>';
  }

  // ---------- add / edit own recipe ----------
  var TINTS = ['#DCEBE1', '#F3E7CF', '#E9DCCB', '#F1D6C8', '#DDE9EE', '#EFE6F2', '#E4E8CF'];
  function blankDraft() { return { id: null, name: '', cat: 'dinner', time: '30', serves: '3', ings: [{ n: '', q: '' }, { n: '', q: '' }, { n: '', q: '' }], steps: '' }; }
  function draftFrom(r) {
    return { id: r.id, name: r.name.bg, cat: r.cat, time: String(r.time), serves: String(r.serves),
      ings: r.ings.map(function (i) { return { n: ingName(i[0]), q: i[1] }; }), steps: r.steps.bg.join('\n') };
  }
  function formHtml() {
    var d = ui.draft, fld = 'border:0;border-radius:12px;background:var(--surface);min-height:46px;padding:0 12px;font-size:16px;outline:none;width:100%';
    var lbl = function (s) { return '<span class="tiny muted" style="font-weight:600">' + s + '</span>'; };
    var dl = '<datalist id="ings2">' + Object.keys(ING).map(function (k) { return '<option value="' + esc(ING[k][S.lang]) + '">'; }).join('') + '</datalist>';
    return '<div class="sheet-wrap" data-act="closeSheet"><form class="sheet" data-form="recipe" role="dialog" aria-modal="true" aria-label="' + t(d.id ? 'editRecipe' : 'newRecipe') + '">' +
      '<div class="content" style="padding-top:20px"><div class="row between"><h2 style="font-size:22px">' + t(d.id ? 'editRecipe' : 'newRecipe') + '</h2>' +
      '<button type="button" class="icon-btn plain" data-act="closeSheet" aria-label="' + t('close') + '">' + I.x + '</button></div>' +
      '<label style="display:flex;flex-direction:column;gap:6px">' + lbl(t('recipeName')) + '<input data-draft="name" value="' + esc(d.name) + '" placeholder="' + t('recipeNamePh') + '" maxlength="60" style="' + fld + '"></label>' +
      '<div style="display:flex;flex-direction:column;gap:6px">' + lbl(t('type')) + '<div class="filters" style="margin:0;padding:0;flex-wrap:wrap">' +
        ['breakfast', 'lunch', 'snack', 'dinner'].map(function (c) { return '<button type="button" data-act="draftCat" data-v="' + c + '" class="' + (d.cat === c ? 'on' : '') + '" aria-pressed="' + (d.cat === c) + '">' + t(c) + '</button>'; }).join('') + '</div></div>' +
      '<div class="grid2"><label style="display:flex;flex-direction:column;gap:6px">' + lbl(t('timeMin')) + '<input data-draft="time" type="number" inputmode="numeric" min="1" max="600" value="' + esc(d.time) + '" style="' + fld + '"></label>' +
        '<label style="display:flex;flex-direction:column;gap:6px">' + lbl(t('servings')) + '<input data-draft="serves" type="number" inputmode="numeric" min="1" max="20" value="' + esc(d.serves) + '" style="' + fld + '"></label></div>' +
      '<div style="display:flex;flex-direction:column;gap:8px">' + lbl(t('ingredients')) + d.ings.map(function (g, i) {
        return '<div style="display:grid;grid-template-columns:minmax(0,1fr) 110px 40px;gap:6px;align-items:center">' +
          '<input data-ing="' + i + '" data-f="n" list="ings2" value="' + esc(g.n) + '" placeholder="' + t('ingName') + '" aria-label="' + t('ingName') + ' ' + (i + 1) + '" autocomplete="off" style="' + fld + '">' +
          '<input data-ing="' + i + '" data-f="q" value="' + esc(g.q) + '" placeholder="' + t('amount') + '" aria-label="' + t('amount') + ' ' + (i + 1) + '" style="' + fld + '">' +
          '<button type="button" class="icon-btn plain" style="width:40px;height:40px;border-radius:10px" data-act="draftDelIng" data-i="' + i + '" aria-label="' + t('removeRow') + '">' + I.x + '</button></div>';
      }).join('') + dl +
      '<button type="button" class="btn btn-soft" data-act="draftAddIng">' + I.plus + t('addIng') + '</button></div>' +
      '<label style="display:flex;flex-direction:column;gap:6px">' + lbl(t('steps') + ' · ' + t('stepsHint')) +
        '<textarea data-draft="steps" rows="5" style="' + fld + ';padding:12px;line-height:1.5;resize:vertical;font-family:inherit">' + esc(d.steps) + '</textarea></label>' +
      '<button type="submit" class="btn btn-primary btn-block" style="min-height:52px">' + t('save') + '</button></div></form></div>';
  }
  function saveDraft() {
    var d = ui.draft, name = d.name.trim();
    if (!name) { toast(t('needName')); return false; }
    var ings = d.ings.filter(function (g) { return g.n.trim(); }).map(function (g) { return [matchKey(g.n) || 'txt:' + g.n.trim(), g.q.trim()]; });
    if (!ings.length) { toast(t('needIng')); return false; }
    var steps = d.steps.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    var old = d.id && byId(d.id);
    var r = { id: d.id || 'c-' + uid(), custom: true, cat: d.cat, time: Math.max(1, parseInt(d.time, 10) || 30), serves: Math.max(1, parseInt(d.serves, 10) || 3),
      tint: old ? old.tint : TINTS[S.custom.length % TINTS.length], name: { bg: name, en: name }, ings: ings, steps: { bg: steps, en: steps } };
    if (old) S.custom = S.custom.map(function (x) { return x.id === r.id ? r : x; }); else S.custom.push(r);
    ui.draft = null; ui.sheet = r.id; toast(t('saved'));
    return true;
  }

  // ---------- render ----------
  var root = document.getElementById('app'), sheetRoot = document.getElementById('sheet-root');
  function applyTheme() {
    var dark = S.theme === 'dark' || (S.theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.lang = S.lang;
    var m = document.getElementById('theme-color'); if (m) m.setAttribute('content', dark ? '#0E1411' : '#F5F4EF');
  }
  var lastSheet = '';
  function render() {
    applyTheme();
    root.className = S.started ? 'app has-nav' : 'app';
    if (!S.started) { root.innerHTML = welcome(); sheetRoot.innerHTML = ''; return; }
    var v = ui.view === 'recipes' ? recipesView() : ui.view === 'shop' ? shopView() : ui.view === 'me' ? meView() : todayView();
    root.innerHTML = v + nav();
    var r = !ui.draft && ui.sheet && byId(ui.sheet);
    var key = ui.draft ? 'form:' + (ui.draft.id || 'new') : r ? r.id : '';
    sheetRoot.innerHTML = ui.draft ? formHtml() : r ? sheetHtml(r) : '';
    if (key && key === lastSheet) sheetRoot.classList.add('still'); else sheetRoot.classList.remove('still');
    lastSheet = key;
    document.body.style.overflow = (r || ui.draft) ? 'hidden' : '';
  }
  var toastTimer;
  function toast(msg) {
    var old = document.querySelector('.toast'); if (old) old.remove();
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg;
    document.body.appendChild(el); clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.remove(); }, 1800);
  }

  function addPantry(k) { if (k && !pantryHas(k)) S.pantry.push(k); }
  function addShop(name, key) {
    var exists = S.shopping.some(function (i) { return !i.done && (key ? i.key === key : i.name.toLowerCase() === name.toLowerCase()); });
    if (!exists) S.shopping.push({ id: uid(), name: name, key: key || null, done: false });
  }

  var actions = {
    start: function () { S.started = true; ui.view = 'today'; },
    lang: function (el) { S.lang = el.dataset.v; },
    theme: function (el) { S.theme = el.dataset.v; },
    go: function (el) { ui.view = el.dataset.v; if (el.dataset.tab) ui.shopTab = el.dataset.tab; ui.resetArmed = false; window.scrollTo(0, 0); },
    whatCook: function () { ui.view = 'recipes'; ui.filter = 'cookNow'; ui.query = ''; window.scrollTo(0, 0); },
    filter: function (el) { ui.filter = el.dataset.v; },
    shopTab: function (el) { ui.shopTab = el.dataset.v; },
    open: function (el) { ui.sheet = el.dataset.id; },
    closeSheet: function (el, ev) { if (ev.target !== el && el.classList.contains('sheet-wrap')) return false; ui.sheet = null; ui.draft = null; ui.delArmed = null; },
    newRecipe: function () { ui.draft = blankDraft(); ui.sheet = null; },
    editRecipe: function (el) { var r = byId(el.dataset.id); if (r) ui.draft = draftFrom(r); },
    delRecipe: function (el) {
      var id = el.dataset.id;
      if (ui.delArmed !== id) { ui.delArmed = id; return; }
      S.custom = S.custom.filter(function (x) { return x.id !== id; }); ui.sheet = null; ui.delArmed = null; toast(t('deleted'));
    },
    draftCat: function (el) { ui.draft.cat = el.dataset.v; },
    draftAddIng: function () { ui.draft.ings.push({ n: '', q: '' }); },
    draftDelIng: function (el) { ui.draft.ings.splice(+el.dataset.i, 1); if (!ui.draft.ings.length) ui.draft.ings.push({ n: '', q: '' }); },
    eaten: function (el) { var d = todayKey(), s = el.dataset.slot; S.eaten[d][s] = !S.eaten[d][s]; },
    pantryAdd: function (el) { addPantry(el.dataset.k); },
    pick: function () { ui.picking = true; },
    pickToggle: function (el) { var k = el.dataset.k; ui.picking = true; if (pantryHas(k)) S.pantry = S.pantry.filter(function (x) { return x !== k; }); else addPantry(k); },
    pickDone: function () { ui.picking = false; actions.whatCook(); },
    pantryDel: function (el) { S.pantry = S.pantry.filter(function (k) { return k !== el.dataset.k; }); },
    toggle: function (el) { S.shopping.forEach(function (i) { if (i.id === el.dataset.id) i.done = !i.done; }); },
    delShop: function (el) { S.shopping = S.shopping.filter(function (i) { return i.id !== el.dataset.id; }); },
    toPantry: function () { S.shopping.forEach(function (i) { if (i.done) addPantry(i.key || 'txt:' + i.name); }); S.shopping = S.shopping.filter(function (i) { return !i.done; }); toast(t('movedPantry')); },
    addMissing: function (el) { var r = byId(el.dataset.id); match(r).missing.forEach(function (k) { addShop(ING[k].bg, k); }); toast(t('addedShop')); },
    toMenu: function (el) { var r = byId(el.dataset.id); todayMenu(); S.menu[todayKey()][r.cat] = r.id; ui.sheet = null; ui.view = 'today'; toast(t('addedMenu')); },
    reset: function () { if (!ui.resetArmed) { ui.resetArmed = true; return; } localStorage.removeItem(KEY); S = defaults(); ui = { view: 'today', filter: 'all', query: '', shopTab: 'list', sheet: null, resetArmed: false }; }
  };

  // Swap cycles through every recipe of the slot.
  actions.swap = function (el) {
    var d = todayKey(), s = el.dataset.slot;
    var pool = all().filter(function (r) { return r.cat === s; });
    var idx = pool.map(function (r) { return r.id; }).indexOf(S.menu[d][s]);
    S.menu[d][s] = pool[(idx + 1) % pool.length].id;
    S.eaten[d][s] = false;
  };

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]'); if (!el) return;
    var fn = actions[el.dataset.act]; if (!fn) return;
    if (fn(el, ev) === false) return;
    save(); render();
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target.closest('form[data-form]'); if (!f) return;
    ev.preventDefault();
    if (f.dataset.form === 'recipe') { if (saveDraft()) { save(); render(); } return; }
    var v = (f.querySelector('input').value || '').trim(); if (!v) return;
    var k = matchKey(v);
    if (f.dataset.form === 'shop') addShop(v, k); else addPantry(k || 'txt:' + v);
    save(); render();
    var inp = document.querySelector('form[data-form="' + f.dataset.form + '"] input'); if (inp) inp.focus();
  });
  document.addEventListener('input', function (ev) {
    if (ev.target.id === 'q') { ui.query = ev.target.value; var l = document.getElementById('rlist'); if (l) l.innerHTML = recipeList(); }
    if (ev.target.id === 'name') { S.name = ev.target.value.trim(); save(); }
    if (ui.draft && ev.target.dataset.draft) ui.draft[ev.target.dataset.draft] = ev.target.value;
    if (ui.draft && ev.target.dataset.ing) ui.draft.ings[+ev.target.dataset.ing][ev.target.dataset.f] = ev.target.value;
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && (ui.sheet || ui.draft)) { ui.sheet = null; ui.draft = null; render(); } });
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', applyTheme); }

  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  window.__fm = { state: function () { return S; }, render: render };
})();
