(function () {
  'use strict';
  var ING = window.FM_INGREDIENTS, RECIPES = window.FM_RECIPES;
  var KEY = 'fm-state-v1';
  var SLOTS = ['breakfast', 'lunch', 'snack', 'dinner'];
  var SLOT_TIME = { breakfast: '08:00', lunch: '13:00', snack: '16:30', dinner: '19:30' };

  var T = {
    bg: {
      morning: 'Добро утро', day: 'Добър ден', evening: 'Добър вечер',
      inPantry: 'В килера имаш', pantryEmpty: 'Какво имаш вкъщи?', pantryEmptyHint: 'Отбележи какво имаш, за да ти предлагаме ястия.',
      whatCook: 'Какво да сготвя?', onMenu: 'Днешното меню', swap: 'Смени',
      breakfast: 'Закуска', lunch: 'Обяд', dinner: 'Вечеря', snack: 'Междинно', all: 'Всички',
      toBuy: 'За пазаруване', products: 'продукта в списъка', pantry: 'Килер', inPantryCount: 'продукта вкъщи',
      today: 'Днес', recipes: 'Рецепти', shopping: 'Покупки', me: 'Аз',
      searchPh: 'Търси рецепта или продукт', cookNow: 'Мога сега', canCook: 'Можеш да го сготвиш сега',
      missing: 'Липсват', min: 'мин', serves: 'порции', ingredients: 'Продукти', steps: 'Приготвяне',
      addMissing: 'Липсващото в покупки', putMenu: 'Сложи в менюто днес', close: 'Затвори',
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
      tryGuest: 'Започни без регистрация', familySoon: 'Семейните профили идват скоро', guestLocal: 'Гост режимът пази данните само на този телефон',
      demoHave: 'С пилешко, ориз и моркови тази вечер:', done: 'Готово', staple: 'вкъщи', cooked: 'Сготвено',
      nothingCook: 'Още няма ястие само от твоите продукти. Ето най-близките:',
      mine: 'Мои', newRecipe: 'Нова рецепта', editRecipe: 'Редактирай рецептата', recipeName: 'Име на рецептата', recipeNamePh: 'напр. Мусака на мама',
      type: 'Вид', timeMin: 'Време (мин)', servings: 'Порции', ingName: 'Продукт', amount: 'Количество', addIng: '+ Още продукт',
      stepsHint: 'Всяка стъпка на нов ред', save: 'Запази', saved: 'Рецептата е запазена', edit: 'Редактирай', del: 'Изтрий',
      delConfirm: 'Натисни пак, за да изтриеш', deleted: 'Рецептата е изтрита', needName: 'Напиши име на рецептата', needIng: 'Добави поне един продукт',
      myRecipe: 'Моя рецепта', removeRow: 'Премахни',
      next_breakfast: 'Тази сутрин:', next_lunch: 'За обяд:', next_snack: 'Следобед:', next_dinner: 'Тази вечер:',
      startCooking: 'Започни да готвиш', suggestOther: 'Предложи друго', allHome: 'Всички вкъщи', missingN: 'Липсват', missingOne: 'липсва',
      missingWord: 'липсва', timeLbl: 'Време', servesLbl: 'Порции', prodLbl: 'Продукти', youHave: 'Вкъщи имаш', change: 'Промени',
      buy: 'За купуване', andMore: 'и още', mineLabel: 'Твоя рецепта', and: 'и', themeGreen: 'Тъмнозелена',
      week: 'Седмицата', prevWeek: 'Предишна седмица', nextWeek: 'Следваща седмица', planWeek: 'Предложи меню', clearWeek: 'Изчисти седмицата',
      clearConfirm: 'Натисни пак, за да изчистиш', weekHint: 'Направи менюто в неделя, после един пазар за цялата седмица. Сменяй ястията с ⇄.',
      todayWord: 'днес', weekPast: 'Тази седмица мина.', weekShop: 'Списък за пазар за седмицата', suggestOne: 'Предложи ястие',
      planned: 'Менюто е готово', shopMade: 'Добавени % продукта в покупки', shopNothing: 'Имаш всичко нужно за седмицата', planLbl: 'Планирам',
      usedUp: '% продукта излязоха от килера', usedUp1: '1 продукт излезе от килера', shopMade1: 'Добавен 1 продукт в покупки', almost: 'Липсва ти съвсем малко', noFullMatch: 'Няма ястие само от това, което имаш.',
      nothingCook2: 'Добави продукти в килера, за да ти предложим ястие.',
      forN: 'за % порции', for1: 'за 1 порция', wholeBatch: 'за цялата тава, % #', fewer: 'По-малко порции', more: 'Повече порции', peopleLbl: 'Порции, които готвя', perServing: 'На порция', perPiece: 'На %', approx: 'приблизително', kcalLbl: 'Калории', carbsShort: 'Въглех.', kcal: 'ккал', protein: 'Протеин', carbs: 'Въглехидрати', fat: 'Мазнини', fresh: 'Прави се прясно, точно преди ядене', keepsN: 'Издържа % дни в хладилника', keeps1: 'Издържа до следващия ден в хладилника', diffLbl: 'Трудност', diff1: 'Лесно', diff2: 'Средно', diff3: 'По-сложно', tipLbl: 'Съвет'
    },
    en: {
      morning: 'Good morning', day: 'Good afternoon', evening: 'Good evening',
      inPantry: 'In your pantry', pantryEmpty: 'What do you have at home?', pantryEmptyHint: 'Tick what you have so we can suggest meals.',
      whatCook: 'What can I cook?', onMenu: 'Today’s menu', swap: 'Swap',
      breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snack: 'Snack', all: 'All',
      toBuy: 'To buy', products: 'items on the list', pantry: 'Pantry', inPantryCount: 'items at home',
      today: 'Today', recipes: 'Recipes', shopping: 'Shopping', me: 'Me',
      searchPh: 'Search a recipe or ingredient', cookNow: 'Can cook now', canCook: 'You can cook this now',
      missing: 'Missing', min: 'min', serves: 'servings', ingredients: 'Ingredients', steps: 'Steps',
      addMissing: 'Missing items to shopping', putMenu: 'Put on today’s menu', close: 'Close',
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
      tryGuest: 'Start without signing up', familySoon: 'Family profiles are coming soon', guestLocal: 'Guest mode keeps your data on this phone only',
      demoHave: 'With chicken, rice and carrots, tonight:', done: 'Done', staple: 'at home', cooked: 'Cooked',
      nothingCook: 'Nothing fully matches your pantry yet. Closest options:',
      mine: 'Mine', newRecipe: 'New recipe', editRecipe: 'Edit recipe', recipeName: 'Recipe name', recipeNamePh: 'e.g. Mum’s moussaka',
      type: 'Type', timeMin: 'Time (min)', servings: 'Servings', ingName: 'Ingredient', amount: 'Amount', addIng: '+ Another ingredient',
      stepsHint: 'One step per line', save: 'Save', saved: 'Recipe saved', edit: 'Edit', del: 'Delete',
      delConfirm: 'Tap again to delete', deleted: 'Recipe deleted', needName: 'Give the recipe a name', needIng: 'Add at least one ingredient',
      myRecipe: 'My recipe', removeRow: 'Remove',
      next_breakfast: 'This morning:', next_lunch: 'For lunch:', next_snack: 'This afternoon:', next_dinner: 'Tonight:',
      startCooking: 'Start cooking', suggestOther: 'Suggest another', allHome: 'All at home', missingN: 'Missing', missingOne: 'missing',
      missingWord: 'missing', timeLbl: 'Time', servesLbl: 'Servings', prodLbl: 'Ingredients', youHave: 'At home you have', change: 'Change',
      buy: 'To buy', andMore: 'and', mineLabel: 'Your recipe', and: 'and', themeGreen: 'Dark green',
      week: 'The week', prevWeek: 'Previous week', nextWeek: 'Next week', planWeek: 'Suggest a menu', clearWeek: 'Clear the week',
      clearConfirm: 'Tap again to clear', weekHint: 'Plan the menu on Sunday, then do one shop for the whole week. Swap dishes with ⇄.',
      todayWord: 'today', weekPast: 'This week is over.', weekShop: 'Shopping list for the week', suggestOne: 'Suggest a dish',
      planned: 'The menu is ready', shopMade: 'Added % items to shopping', shopNothing: 'You have everything for the week', planLbl: 'I plan',
      usedUp: '% items left the pantry', usedUp1: '1 item left the pantry', shopMade1: 'Added 1 item to shopping', almost: 'You’re only missing a little', noFullMatch: 'Nothing can be made from only what you have.',
      nothingCook2: 'Add items to your pantry so we can suggest a meal.',
      forN: 'for % servings', for1: 'for 1 serving', wholeBatch: 'whole batch, % #', fewer: 'Fewer servings', more: 'More servings', peopleLbl: 'Servings I cook', perServing: 'Per serving', perPiece: 'Per %', approx: 'approximate', kcalLbl: 'Calories', carbsShort: 'Carbs', kcal: 'kcal', protein: 'Protein', carbs: 'Carbs', fat: 'Fat', fresh: 'Make it fresh, right before eating', keepsN: 'Keeps % days in the fridge', keeps1: 'Keeps until the next day in the fridge', diffLbl: 'Difficulty', diff1: 'Easy', diff2: 'Medium', diff3: 'Harder', tipLbl: 'Tip'
    }
  };
  var UNITS_EN = [['скилидки', 'cloves'], ['скилидка', 'clove'], ['консерви', 'cans'], ['филии', 'slices'], ['с.л.', 'tbsp'], ['ч.л.', 'tsp'],
    ['за пържене', 'for frying'], ['за поднасяне', 'to serve'], ['за тигана', 'for the pan'], ['за формите', 'for the tin'],
    ['пакетче', 'sachet'], ['стръка', 'sprigs'], ['глава', 'head'], ['консерви', 'cans'], ['консерва', 'can'], ['отцеден', 'drained'], ['зрели', 'ripe'],
    ['замразени', 'frozen'], ['кръгъл', 'short-grain'], ['пресни', 'fresh'], ['големи', 'large'], ['големи филии', 'large slices'], ['бр.', 'pcs'],
    ['мл', 'ml'], ['кг', 'kg'], ['г', 'g'], ['л', 'l'], ['на вкус', 'to taste'], ['щипка', 'pinch'], ['за поливане', 'to drizzle'], ['по ', 'each ']];

  // ---------- state ----------
  function defaults() {
    return { v: 1, started: false, lang: 'bg', theme: 'dark', name: '',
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
  function L(o) { return o ? (o[S.lang] || o.bg) : null; }
  function steps(r) { return L(r.steps) || []; }
  function all() { return RECIPES.concat(S.custom || []); }
  function byId(id) { var a = all(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function uid() { return Math.random().toString(36).slice(2, 9); }

  function matchKey(text) {
    var n = text.trim().toLowerCase();
    if (!n) return null;
    for (var k in ING) { if (ING[k].bg.toLowerCase() === n || ING[k].en.toLowerCase() === n) return k; }
    return null;
  }
  function optional(i) { return /за поднасяне/.test(i[1] || ''); }
  function pantryHas(k) { return S.pantry.indexOf(k) !== -1; }
  function match(r) {
    var need = r.ings.filter(function (i) { return !optional(i); }).map(function (i) { return i[0]; }).filter(function (k) { return !(ING[k] && ING[k].staple); });
    var have = need.filter(pantryHas);
    var missing = need.filter(function (k) { return !pantryHas(k); });
    return { need: need.length, have: have.length, missing: missing, score: need.length ? have.length / need.length : 0, can: missing.length === 0 };
  }

  // ---------- approximate macros per serving ----------
  var NUTR = window.FM_NUTR || {};
  var FR = { '½': 0.5, '¼': 0.25, '¾': 0.75 };
  function grams(key, q) {
    var nu = NUTR[key]; q = q || '';
    if (!nu || !/[0-9½¼¾]/.test(q)) return 0;
    var fry = /за пържене/.test(q) ? 0.15 : 1;
    var par = /\(([^)]*)\)/.exec(q), inner = par ? par[1] : '';
    var m = /(\d+)\s*×\s*(\d+)\s*г/.exec(inner);
    if (m) return m[1] * m[2] * fry;
    var lead = /^\s*([0-9]+(?:[.,][0-9]+)?|[½¼¾])\s*(.*)$/.exec(q);
    if (!lead) return 0;
    var n = FR[lead[1]] !== undefined ? FR[lead[1]] : parseFloat(lead[1].replace(',', '.'));
    m = /по\s*(\d+)\s*г/.exec(inner);
    if (m) return n * m[1] * fry;
    m = /(\d+(?:[.,]\d+)?)\s*(кг|г)(?![а-я])/.exec(inner);
    if (m && !/^(г|кг|мл|л)\b/.test(lead[2])) return parseFloat(m[1].replace(',', '.')) * (m[2] === 'кг' ? 1000 : 1) * fry;
    var words = lead[2].replace(/\(.*$/, '').trim().split(/\s+/).filter(function (w) { return ['големи', 'малки', 'средни', 'голям', 'малък'].indexOf(w) === -1; });
    var u = (words[0] || '').replace(/[,;]$/, ''), d = nu.dens || 1, per;
    if (u === 'г') per = 1; else if (u === 'кг') per = 1000; else if (u === 'мл') per = d; else if (u === 'л') per = 1000 * d;
    else if (u === 'с.л.') per = nu.tb || 15; else if (u === 'ч.л.') per = nu.tsp || (nu.tb ? nu.tb / 3 : 5); else if (u === 'щипка') per = 0.5;
    else if (/^скилидк/.test(u)) per = 5; else if (/^фили/.test(u)) per = nu.slice || 30; else if (/^глав/.test(u)) per = nu.head || nu.pc || 100;
    else if (/^стръ/.test(u)) per = nu.sprig || 3; else if (/^връзк/.test(u)) per = nu.bunch || 30; else if (/^консерв/.test(u)) per = nu.can || 200;
    else if (/^пакетч/.test(u)) per = nu.pack || 10; else if (/^пакет/.test(u)) per = nu.pack || 400; else if (/^лист/.test(u)) per = nu.leaf || 15;
    else per = nu.pc || 100;
    return n * per * fry;
  }
  var macroCache = {};
  function macros(r) {
    var ck = r.id + ':' + JSON.stringify(r.ings);
    if (macroCache[ck]) return macroCache[ck];
    var tot = [0, 0, 0, 0];
    r.ings.forEach(function (g) {
      var nu = NUTR[g[0]], w = grams(g[0], g[1]);
      if (!nu || !w) return;
      for (var i = 0; i < 4; i++) tot[i] += nu.n[i] * w / 100;
    });
    var s = (r.per && r.per.n) || r.serves || 3;
    return (macroCache[ck] = { kcal: Math.round(tot[0] / s / 10) * 10, p: Math.round(tot[1] / s), c: Math.round(tot[2] / s), f: Math.round(tot[3] / s) });
  }

  // ---------- portions ----------
  function people() { return Math.max(1, Math.min(12, S.people || 1)); }
  function portionsFor(r) { if (r.per) return r.serves || 3; return (ui.portions && ui.portions[r.id]) || people(); }
  function factor(r) { return r.per ? 1 : portionsFor(r) / (r.serves || 3); }
  function qNum(s) { return FR[s] !== undefined ? FR[s] : parseFloat(String(s).replace(',', '.')); }
  function qFmt(n, unit) {
    if (/^(г|кг)$/.test(unit)) { var g = unit === 'кг' ? n * 1000 : n; if (g >= 1000) return { n: fmtNum(Math.round(g / 50) * 50 / 1000), u: 'кг' }; return { n: String(g < 20 ? Math.max(1, Math.round(g)) : Math.round(g / 5) * 5), u: 'г' }; }
    if (/^(мл|л)$/.test(unit)) { var ml = unit === 'л' ? n * 1000 : n; if (ml >= 1000) return { n: fmtNum(Math.round(ml / 50) * 50 / 1000), u: 'л' }; return { n: String(ml < 30 ? Math.max(5, Math.round(ml / 5) * 5) : Math.round(ml / 10) * 10), u: 'мл' }; }
    var r = n >= 3 ? Math.round(n * 2) / 2 : Math.max(0.25, Math.round(n * 4) / 4);
    return { n: fmtNum(r), u: unit };
  }
  var WHOLE = /^(филии|филия|скилидки|скилидка|стръка|стрък|листа|лист|филета|филе|пържоли|пържола|шницела|шницел|бутчета|бутче|кубче)$/;
  var SING = { 'филии': 'филия', 'скилидки': 'скилидка', 'стръка': 'стрък', 'листа': 'лист', 'филета': 'филе', 'пържоли': 'пържола', 'шницела': 'шницел', 'бутчета': 'бутче', 'глави': 'глава', 'консерви': 'консерва', 'пакетчета': 'пакетче', 'връзки': 'връзка' };
  var PLUR = { 'филия': 'филии', 'скилидка': 'скилидки', 'стрък': 'стръка', 'лист': 'листа', 'глава': 'глави', 'консерва': 'консерви' };
  function scaleQty(q, f, key) {
    if (!q || f === 1) return q;
    var lead = /^(\s*)([0-9]+(?:[.,][0-9]+)?|[½¼¾])(\s*)([^\s(]*)(.*)$/.exec(q);
    if (!lead) return q;
    if (/^щипк/.test(lead[4])) return q;
    var n = qNum(lead[2]) * f, unit = lead[4], rest = lead[5], word = unit, txt;
    if (/^(кг|г|мл|л)$/.test(unit)) { var r = qFmt(n, unit); txt = r.n + lead[3] + r.u; }
    else {
      var whole = WHOLE.test(unit) || (key === 'eggs' && /^бр\.?$/.test(unit)) || /^(бутчета|филета|пържоли|шницела)$/.test(unit);
      var v = whole ? Math.max(1, Math.round(n)) : (n >= 3 ? Math.round(n * 2) / 2 : Math.max(0.25, Math.round(n * 4) / 4));
      if (v <= 1 && SING[unit]) word = SING[unit]; else if (v > 1 && PLUR[unit]) word = PLUR[unit];
      txt = fmtNum(v) + lead[3] + word;
    }
    rest = rest.replace(/\((около\s*)?([0-9]+(?:[.,][0-9]+)?)(\s*)(кг|г|мл|л|листа|с\.л\.)(?=[\s,)])/, function (m, about, num, gap, u) {
      if (u === 'листа' || u === 'с.л.') return '(' + (about || '') + Math.max(1, Math.round(qNum(num) * f)) + gap + u;
      var r = qFmt(qNum(num) * f, u); return '(' + (about || '') + r.n + gap + r.u;
    });
    rest = rest.replace(/\((\d+)\s*×\s*(\d+)\s*г\)/, function (m, a, b) { return '(около ' + qFmt(a * b * f, 'г').n + ' г)'; });
    return lead[1] + txt + rest;
  }

  // ---------- menu & weekly plan ----------
  function seeded(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }
  function keyOf(dt) { return dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2) + '-' + ('0' + dt.getDate()).slice(-2); }
  function parseKey(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(k, n) { var dt = parseKey(k); dt.setDate(dt.getDate() + n); return keyOf(dt); }
  function weekStart(k) { return addDays(k, -parseKey(k).getDay()); } // week starts on Sunday
  function planSlots() { var p = (S.planSlots || SLOTS).filter(function (s) { return SLOTS.indexOf(s) !== -1; }); return p.length ? p : SLOTS.slice(); }
  function slotsFor(k) { var m = S.menu[k] || {}; return SLOTS.filter(function (s) { return planSlots().indexOf(s) !== -1 || m[s]; }); }
  function weekIds(start) { var ids = []; for (var i = 0; i < 7; i++) { var m = S.menu[addDays(start, i)] || {}; for (var s in m) if (m[s]) ids.push(m[s]); } return ids; }
  function pickFor(slot, exclude, dayKey) {
    exclude = exclude || [];
    var base = all().filter(function (r) { return r.cat === slot; });
    var pool = base.filter(function (r) { return exclude.indexOf(r.id) === -1; });
    if (!pool.length) pool = base;
    var day = dayKey || todayKey();
    pool.sort(function (a, b) { return (match(b).score - match(a).score) || (seeded(day + a.id) - seeded(day + b.id)); });
    return pool[0] ? pool[0].id : null;
  }
  function fillDay(k, slots) {
    if (!S.menu[k]) S.menu[k] = {};
    var used = weekIds(weekStart(k));
    slots.forEach(function (s) {
      if (!S.menu[k][s] || !byId(S.menu[k][s])) { var id = pickFor(s, used, k); if (id) { S.menu[k][s] = id; used.push(id); } else delete S.menu[k][s]; }
    });
  }
  function todayMenu() {
    var d = todayKey();
    fillDay(d, planSlots());
    if (!S.eaten[d]) S.eaten[d] = {};
    var cutoff = addDays(d, -14);
    Object.keys(S.menu).forEach(function (k) { if (k < cutoff) delete S.menu[k]; });
    Object.keys(S.eaten).forEach(function (k) { if (k < cutoff) delete S.eaten[k]; });
    save();
    return S.menu[d];
  }
  function planWeek(start) {
    var today = todayKey();
    for (var i = 0; i < 7; i++) { var k = addDays(start, i); if (k >= today) fillDay(k, planSlots()); }
  }
  function clearWeek(start) {
    var today = todayKey();
    for (var i = 0; i < 7; i++) { var k = addDays(start, i); if (k >= today) { delete S.menu[k]; if (S.eaten[k]) delete S.eaten[k]; } }
  }

  // ---------- shopping list from the plan ----------
  var FRACT = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3 };
  var UNIT = { 'г': ['г', 1], 'кг': ['г', 1000], 'мл': ['мл', 1], 'л': ['мл', 1000], 'бр.': ['бр.', 1], 'консерва': ['консерви', 1], 'консерви': ['консерви', 1],
    'скилидка': ['скилидки', 1], 'скилидки': ['скилидки', 1], 'филии': ['филии', 1], 'филия': ['филии', 1], 'глава': ['глави', 1], 'стръка': ['стръка', 1],
    'с.л.': ['с.л.', 1], 'ч.л.': ['ч.л.', 1], 'връзка': ['връзки', 1], 'листа': ['листа', 1], 'пържоли': ['пържоли', 1], 'шницела': ['шницела', 1], 'филета': ['филета', 1], 'бутчета': ['бутчета', 1], 'пакет': ['пакета', 1], 'пакетче': ['пакетчета', 1] };
  function parseQty(q) {
    var m = /^\s*([0-9]+(?:[.,][0-9]+)?|[½¼¾⅓])\s*(\S+)?/.exec(q || '');
    if (!m) return null;
    var n = FRACT[m[1]] !== undefined ? FRACT[m[1]] : parseFloat(m[1].replace(',', '.'));
    var u = UNIT[(m[2] || '').replace(/[()]/g, '')];
    return u ? { n: n * u[1], u: u[0] } : { n: n, u: 'бр.' };
  }
  function fmtNum(n) {
    var r = Math.round(n * 4) / 4, whole = Math.floor(r), f = r - whole;
    var frac = f === 0.5 ? '½' : f === 0.25 ? '¼' : f === 0.75 ? '¾' : '';
    return f && !frac ? String(Math.round(n * 10) / 10).replace('.', ',') : (whole ? whole : '') + frac || '0';
  }
  function fmtAmount(sums) {
    return Object.keys(sums).map(function (u) {
      var n = sums[u];
      if (u === 'г') { if (n >= 1000) return fmtNum(Math.ceil(n / 100) / 10) + ' кг'; return Math.ceil(n / 10) * 10 + ' г'; }
      if (u === 'мл') { if (n >= 1000) return fmtNum(Math.ceil(n / 100) / 10) + ' л'; return Math.ceil(n / 10) * 10 + ' мл'; }
      if (u === 'с.л.' || u === 'ч.л.') return fmtNum(n) + ' ' + u;
      var w = Math.max(1, Math.ceil(n - 0.01));
      var word = w === 1 && SING[u] ? SING[u] : w > 1 && PLUR[u] ? PLUR[u] : u;
      return w + ' ' + word;
    }).join(' + ');
  }
  function weekNeeds(start) {
    var today = todayKey(), need = {};
    for (var i = 0; i < 7; i++) {
      var k = addDays(start, i); if (k < today) continue;
      var m = S.menu[k] || {};
      Object.keys(m).forEach(function (s) {
        var r = byId(m[s]); if (!r || (S.eaten[k] && S.eaten[k][s])) return;
        r.ings.forEach(function (g) {
          var key = g[0];
          if ((ING[key] && ING[key].staple) || optional(g) || pantryHas(key)) return;
          need[key] = need[key] || {};
          var p = parseQty(g[1]);
          if (p) need[key][p.u] = (need[key][p.u] || 0) + p.n * (r.per ? 1 : people() / (r.serves || 3));
        });
      });
    }
    return need;
  }

  // ---------- icons ----------
  var I = {
    home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4z"/></svg>',
    book: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M9 9h6M9 13h4"/></svg>',
    cart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h2l2 11h10l2-8H7"/><circle cx="10" cy="20" r="1"/><circle cx="17" cy="20" r="1"/></svg>',
    user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    swap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>',
    plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="1"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    logo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M7 3v8a2 2 0 002 2v8M11 3v6M7 7h4M17 3c-2 2-2 6 0 8v10"/></svg>'
  };

  function langLink() {
    var other = S.lang === 'bg' ? 'en' : 'bg';
    return '<button class="lang" data-act="lang" data-v="' + other + '" aria-label="' + t('language') + ': ' + (other === 'en' ? 'English' : 'Български') + '">' + other.toUpperCase() + '</button>';
  }
  function listJoin(items) {
    if (items.length < 2) return items.join('');
    return items.slice(0, -1).join(', ') + ' ' + t('and') + ' ' + items[items.length - 1];
  }
  function checkBox(on, act, attrs, label) {
    return '<button class="box ' + (on ? 'on' : '') + '" data-act="' + act + '" ' + attrs + ' aria-pressed="' + !!on + '" aria-label="' + esc(label) + '">' + (on ? I.check : '') + '</button>';
  }
  function stats(items) {
    return '<div class="stats">' + items.map(function (x) { return '<div><span class="small muted">' + x[0] + '</span><span>' + x[1] + '</span></div>'; }).join('') + '</div>';
  }
  function topBar(title) {
    return '<div class="topbar"><span class="wordmark">Family Meals</span>' + (title ? '<span class="small muted">' + title + '</span>' : langLink()) + '</div>';
  }

  // ---------- screens ----------
  function welcome() {
    var r = byId('chicken-rice') || all()[0];
    return '<div class="welcome">' + topBar() +
      '<div class="welcome-mid"><span class="muted">' + t('demoHave') + '</span><span class="title-xl">' + esc(r.name[S.lang]) + '</span>' +
      stats([[t('timeLbl'), '35 ' + t('min')], [t('servesLbl'), '3'], [t('prodLbl'), t('allHome')]]) + '</div>' +
      '<div class="welcome-body"><h1 class="h1">' + t('tagline') + '</h1><p class="lead">' + t('intro') + '</p>' +
      '<button class="btn btn-gold btn-block" data-act="start">' + t('tryGuest') + '</button>' +
      '<p class="small muted" style="margin:0">' + t('guestLocal') + '. ' + t('familySoon') + '.</p></div></div>';
  }

  function greeting() { var h = new Date().getHours(); return h < 12 ? t('morning') : h < 18 ? t('day') : t('evening'); }
  function nextSlot(d) {
    var h = new Date().getHours(), start = h < 10 ? 0 : h < 14 ? 1 : h < 17 ? 2 : 3;
    var sl = slotsFor(d);
    for (var i = start; i < SLOTS.length; i++) if (sl.indexOf(SLOTS[i]) !== -1 && !(S.eaten[d] && S.eaten[d][SLOTS[i]])) return SLOTS[i];
    return sl[sl.length - 1];
  }
  function haveText(m) { return m.can ? t('allHome') : t('missingN') + ' ' + m.missing.length; }

  function todayView() {
    var menu = todayMenu(), d = todayKey();
    var dateStr = new Date().toLocaleDateString(S.lang === 'bg' ? 'bg-BG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    var slot = nextSlot(d), r = byId(menu[slot]);
    if (!r) { slot = slotsFor(d).filter(function (x) { return byId(menu[x]); })[0] || slot; r = byId(menu[slot]) || all()[0]; }
    var m = match(r);
    var h = '<main class="screen">' + topBar(esc(dateStr)) +
      '<section class="hero"><span class="muted">' + greeting() + (S.name ? ', ' + esc(S.name) : '') + '. ' + t('next_' + slot) + '</span>' +
      '<h1 class="title-xl">' + esc(r.name[S.lang]) + '</h1></section>' +
      stats([[t('timeLbl'), r.time + ' ' + t('min')], [t('servesLbl'), r.serves], [t('prodLbl'), haveText(m)]]) +
      '<div class="actions"><button class="btn btn-gold" data-act="open" data-id="' + r.id + '">' + t('startCooking') + '</button>' +
      '<button class="link" data-act="swap" data-slot="' + slot + '">' + t('suggestOther') + '</button></div>';

    if (!S.pantry.length || ui.picking) {
      h += '<section class="block"><h2 class="h2">' + t('pantryEmpty') + '</h2><p class="small muted" style="margin:0">' + t('pantryEmptyHint') + '</p><div class="picks">' +
        ['chicken', 'rice', 'eggs', 'milk', 'potato', 'onion', 'carrot', 'tomato', 'pepper', 'pasta', 'mince', 'oats', 'banana', 'lentils'].map(function (k) {
          var on = pantryHas(k);
          return '<button class="pick" data-act="pickToggle" data-k="' + k + '" aria-pressed="' + on + '"><span class="box ' + (on ? 'on' : '') + '" aria-hidden="true">' + (on ? I.check : '') + '</span>' + esc(ingName(k)) + '</button>';
        }).join('') + '</div>' +
        (S.pantry.length ? '<button class="btn btn-gold" data-act="pickDone" style="align-self:flex-start">' + t('done') + '</button>' : '') + '</section>';
    }

    h += '<section class="block"><h2 class="h2">' + t('onMenu') + '</h2><div class="rows">';
    slotsFor(d).forEach(function (s) { h += mealRow(d, s, { next: s === slot }); });
    h += '</div></section>';

    if (S.pantry.length && !ui.picking) {
      h += '<section class="block"><h2 class="h2">' + t('youHave') + '</h2><p class="lead" style="margin:0">' +
        esc(listJoin(S.pantry.map(function (k) { return ingName(k).toLowerCase(); }))) + '. <button class="link" data-act="pick">' + t('change') + '</button></p>' +
        '<button class="link" data-act="whatCook" style="align-self:flex-start">' + t('whatCook') + '</button></section>';
    }
    var open = S.shopping.filter(function (i) { return !i.done; });
    if (open.length) {
      var names = open.slice(0, 3).map(function (i) { return (i.key ? ingName(i.key) : i.name).toLowerCase(); });
      h += '<button class="buyline" data-act="go" data-v="shop" data-tab="list"><span class="muted">' + t('buy') + ':</span> ' +
        esc(names.join(', ')) + (open.length > 3 ? ' ' + t('andMore') + ' ' + (open.length - 3) : '') + '</button>';
    }
    return h + '</main>';
  }

  function dayLabel(k, opts) {
    var s = parseKey(k).toLocaleDateString(S.lang === 'bg' ? 'bg-BG' : 'en-GB', opts || { weekday: 'long', day: 'numeric', month: 'long' });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function mealRow(k, s, opts) {
    var m = S.menu[k] || {}, r = m[s] && byId(m[s]), eaten = S.eaten[k] && S.eaten[k][s];
    var cls = 'mrow ' + (eaten ? 'eaten' : '') + (opts && opts.next ? ' next' : '');
    var lead = opts && opts.label ? '<span class="time slotname">' + t(s) + '</span>' : '<span class="time">' + SLOT_TIME[s].replace(/^0/, '') + '</span>';
    if (!r) return '<div class="' + cls + '">' + lead + '<button class="mname link" style="font-family:Onest,sans-serif;font-size:15px;text-decoration-color:var(--gline)" data-act="fillSlot" data-day="' + k + '" data-slot="' + s + '">' + t('suggestOne') + '</button></div>';
    return '<div class="' + cls + '">' + lead +
      '<button class="mname" data-act="open" data-id="' + r.id + '">' + esc(r.name[S.lang]) + '</button>' +
      '<button class="icon-plain" data-act="swap" data-day="' + k + '" data-slot="' + s + '" aria-label="' + t('swap') + ': ' + t(s) + '">' + I.swap + '</button>' +
      (opts && opts.removable ? '<button class="icon-plain" data-act="removeMeal" data-day="' + k + '" data-slot="' + s + '" aria-label="' + t('removeRow') + ': ' + esc(r.name[S.lang]) + '">' + I.x + '</button>'
        : checkBox(eaten, 'eaten', 'data-day="' + k + '" data-slot="' + s + '"', t('cooked') + ': ' + r.name[S.lang])) + '</div>';
  }

  function weekView() {
    var today = todayKey(), start = addDays(weekStart(today), 7 * (ui.weekOffset || 0)), end = addDays(start, 6);
    var range = dayLabel(start, { day: 'numeric', month: 'short' }) + ' – ' + dayLabel(end, { day: 'numeric', month: 'short' });
    var h = '<main class="screen">' + topBar() +
      '<div style="display:flex;flex-direction:column;gap:6px"><h1 class="h1">' + t('week') + '</h1>' +
      '<div class="row" style="gap:4px;margin-left:-10px"><button class="icon-plain" data-act="weekNav" data-v="-1" aria-label="' + t('prevWeek') + '">' + I.back + '</button>' +
      '<span class="muted" style="min-width:150px;text-align:center">' + esc(range) + '</span>' +
      '<button class="icon-plain" data-act="weekNav" data-v="1" aria-label="' + t('nextWeek') + '" style="transform:scaleX(-1)">' + I.back + '</button></div></div>' +
      '<p class="small muted" style="margin:-12px 0 0;line-height:1.6">' + t('weekHint') + '</p>' +
      '<div class="actions" style="flex-wrap:wrap"><button class="btn btn-gold" data-act="planWeek">' + t('planWeek') + '</button>' +
      '<button class="link" data-act="clearWeek">' + (ui.clearArmed ? t('clearConfirm') : t('clearWeek')) + '</button></div>';
    for (var i = 0; i < 7; i++) {
      var k = addDays(start, i);
      if (k < today) continue;
      h += '<section class="block"><h2 class="h2">' + esc(dayLabel(k)) + (k === today ? ' <em class="gold" style="font-size:18px">' + t('todayWord') + '</em>' : '') + '</h2><div class="rows">' +
        slotsFor(k).map(function (s) { return mealRow(k, s, { label: true, removable: true }); }).join('') + '</div></section>';
    }
    if (end < today) h += '<p class="empty">' + t('weekPast') + '</p>';
    h += '<button class="btn btn-line btn-block" data-act="weekShop">' + I.cart + t('weekShop') + '</button>';
    return h + '</main>';
  }

  function recipesView() {
    var f = ['cookNow', 'all', 'breakfast', 'lunch', 'dinner', 'snack'];
    if ((S.custom || []).length) f.splice(2, 0, 'mine');
    return '<main class="screen">' + topBar() + '<div class="row between" style="align-items:flex-end"><h1 class="h1">' + t('recipes') + '</h1>' +
      '<button class="btn btn-line btn-sm" data-act="newRecipe">' + I.plus + t('myRecipe') + '</button></div>' +
      '<label class="search">' + I.search + '<input id="q" type="search" placeholder="' + t('searchPh') + '" aria-label="' + t('searchPh') + '" value="' + esc(ui.query) + '"></label>' +
      '<div class="tabs-u" role="group">' + f.map(function (k) { return '<button data-act="filter" data-v="' + k + '" class="' + (ui.filter === k ? 'on' : '') + '" aria-pressed="' + (ui.filter === k) + '">' + t(k) + '</button>'; }).join('') + '</div>' +
      '<div id="rlist" class="rows">' + recipeList() + '</div></main>';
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
      var full = list.filter(function (r) { return match(r).can; }).sort(function (a, b) { return a.time - b.time; });
      var near = list.filter(function (r) { var m = match(r); return !m.can && m.missing.length <= 2 && m.have > 0; })
        .sort(function (a, b) { return (match(a).missing.length - match(b).missing.length) || (a.time - b.time); }).slice(0, 8);
      if (!full.length && !near.length) return '<p class="empty">' + t('nothingCook2') + '</p>';
      return (full.length ? full.map(rrowHtml).join('') : '<p class="small muted" style="margin:14px 0 0">' + t('noFullMatch') + '</p>') +
        (near.length ? '<h2 class="h2" style="margin-top:26px">' + t('almost') + '</h2>' + near.map(rrowHtml).join('') : '');
    }
    if (!list.length) return '<p class="empty">' + t('noResults') + '</p>';
    return pre + list.map(rrowHtml).join('');
  }
  function rrowHtml(r) {
    {
      var m = match(r);
      return '<button class="rrow" data-act="open" data-id="' + r.id + '"><span class="rcat">' + (r.custom ? t('mineLabel') : t(r.cat)) + '</span>' +
        '<span class="rname">' + esc(r.name[S.lang]) + '</span>' +
        '<span class="small muted">' + r.time + ' ' + t('min') + ', ≈ ' + macros(r).kcal + ' ' + t('kcal') + ', ' + (m.can ? '<span class="gold">' + t('allHome').toLowerCase() + '</span>'
          : (m.missing.length <= 2 ? t('missingOne') + ' ' + esc(listJoin(m.missing.map(function (k) { return ingName(k).toLowerCase(); }))) : t('missingN').toLowerCase() + ' ' + m.missing.length)) + '</span></button>';
    }
  }

  function shopView() {
    var h = topBar() + '<h1 class="h1">' + (ui.shopTab === 'list' ? t('shopping') : t('pantry')) + '</h1>' +
      '<div class="tabs-u" role="group"><button data-act="shopTab" data-v="list" class="' + (ui.shopTab === 'list' ? 'on' : '') + '">' + t('list') + '</button>' +
      '<button data-act="shopTab" data-v="pantry" class="' + (ui.shopTab === 'pantry' ? 'on' : '') + '">' + t('pantry') + '</button></div>';
    var dl = '<datalist id="ings">' + Object.keys(ING).filter(function (k) { return !ING[k].staple; }).map(function (k) { return '<option value="' + esc(ING[k][S.lang]) + '">'; }).join('') + '</datalist>';
    var form = function (name) { return '<form class="addrow" data-form="' + name + '"><input class="field" list="ings" placeholder="' + t('addItem') + '" aria-label="' + t('addItem') + '" autocomplete="off"><button class="btn btn-line btn-sm">' + t('add') + '</button></form>' + dl; };
    if (ui.shopTab === 'list') {
      h += form('shop');
      if (!S.shopping.length) h += '<p class="empty">' + t('shopEmpty') + '</p>';
      else {
        var items = S.shopping.slice().sort(function (a, b) { return a.done - b.done; });
        h += '<div class="rows">' + items.map(function (i) {
          var nm = i.key ? ingName(i.key) : i.name;
          return '<div class="srow ' + (i.done ? 'eaten' : '') + '">' + checkBox(i.done, 'toggle', 'data-id="' + i.id + '"', nm) +
            '<span class="sname">' + esc(nm) + (i.qty ? ' <span class="muted small" style="margin-left:6px">' + esc(i.qty) + '</span>' : '') + '</span><button class="icon-plain" data-act="delShop" data-id="' + i.id + '" aria-label="' + t('removeRow') + ': ' + esc(nm) + '">' + I.x + '</button></div>';
        }).join('') + '</div>';
        var bought = S.shopping.filter(function (i) { return i.done; }).length;
        if (bought) h += '<button class="btn btn-gold" style="align-self:flex-start" data-act="toPantry">' + t('moveToPantry') + ' (' + bought + ')</button>';
      }
    } else {
      h += form('pantry');
      if (!S.pantry.length) h += '<p class="empty">' + t('pantryEmptyList') + '</p>';
      else h += '<div class="rows">' + S.pantry.map(function (k) {
        return '<div class="srow"><span class="sname">' + esc(ingName(k)) + '</span><button class="icon-plain" data-act="pantryDel" data-k="' + esc(k) + '" aria-label="' + t('removeRow') + ': ' + esc(ingName(k)) + '">' + I.x + '</button></div>';
      }).join('') + '</div>';
      var sugg = Object.keys(ING).filter(function (k) { return !ING[k].staple && !pantryHas(k); }).slice(0, 14);
      if (sugg.length) h += '<section class="block"><h2 class="h2">' + t('quickAdd') + '</h2><div class="picks">' + sugg.map(function (k) {
        return '<button class="pick" data-act="pantryAdd" data-k="' + k + '"><span class="box" aria-hidden="true"></span>' + esc(ingName(k)) + '</button>'; }).join('') + '</div></section>';
    }
    return '<main class="screen">' + h + '</main>';
  }

  function meView() {
    var opt = function (act, v, on, label) { return '<button data-act="' + act + '" data-v="' + v + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + label + '</button>'; };
    return '<main class="screen">' + topBar() + '<h1 class="h1">' + t('settings') + '</h1><div class="rows">' +
      '<div class="setting"><span class="sname">' + t('language') + '</span><div class="tabs-u tight">' + opt('lang', 'bg', S.lang === 'bg', 'Български') + opt('lang', 'en', S.lang === 'en', 'English') + '</div></div>' +
      '<div class="setting"><span class="sname">' + t('theme') + '</span><div class="tabs-u tight">' + opt('theme', 'dark', S.theme !== 'light', t('themeGreen')) + opt('theme', 'light', S.theme === 'light', t('light')) + '</div></div>' +
      '<div class="setting" style="flex-wrap:wrap;row-gap:4px"><span class="sname">' + t('planLbl') + '</span><div class="tabs-u tight" role="group" aria-label="' + t('planLbl') + '">' +
        SLOTS.map(function (sl) { var on = planSlots().indexOf(sl) !== -1; return '<button data-act="planSlot" data-v="' + sl + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + t(sl) + '</button>'; }).join('') + '</div></div>' +
      '<div class="setting"><span class="sname">' + t('peopleLbl') + '</span><span class="stepper"><button class="icon-plain" data-act="people" data-v="-1" aria-label="' + t('fewer') + '">−</button><span style="min-width:24px;text-align:center;font-size:17px">' + people() + '</span><button class="icon-plain" data-act="people" data-v="1" aria-label="' + t('more') + '">+</button></span></div>' +
      '<label class="setting"><span class="sname">' + t('yourName') + '</span><input id="name" class="field" value="' + esc(S.name) + '" placeholder="' + t('namePh') + '" maxlength="30" style="width:150px;text-align:right"></label></div>' +
      '<section class="block"><h2 class="h2">' + t('install') + '</h2><p class="small muted" style="margin:0;line-height:1.6">' + t('installHint') + '</p></section>' +
      '<p class="small muted" style="margin:0">' + t('guestNote') + '</p>' +
      '<button class="link" style="align-self:flex-start;color:var(--warn)" data-act="reset">' + (ui.resetArmed ? t('resetConfirm') : t('reset')) + '</button></main>';
  }

  function nav() {
    var tabs = [['today', I.home], ['week', I.cal], ['recipes', I.book], ['shop', I.cart], ['me', I.user]];
    return '<nav class="tabs"><div class="brand wordmark">Family Meals</div>' + tabs.map(function (x) {
      return '<button data-act="go" data-v="' + x[0] + '" class="' + (ui.view === x[0] ? 'on' : '') + '" aria-current="' + (ui.view === x[0] ? 'page' : 'false') + '">' + x[1] + '<span>' + (x[0] === 'shop' ? t('shopping') : t(x[0])) + '</span></button>';
    }).join('') + '</nav>';
  }

  function sheetHtml(r) {
    var m = match(r);
    return '<div class="sheet-wrap" data-act="closeSheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(r.name[S.lang]) + '">' +
      '<div class="content"><div class="row between"><button class="back" data-act="closeSheet">' + I.back + t('close') + '</button></div>' +
      '<div style="display:flex;flex-direction:column;gap:4px"><span class="rcat" style="font-size:19px">' + (r.custom ? t('mineLabel') : t(r.cat)) + '</span><h2 class="title-xl" style="font-size:38px">' + esc(r.name[S.lang]) + '</h2></div>' +
      (r.desc ? '<p class="lead" style="margin:-8px 0 0;color:var(--muted)">' + esc(L(r.desc)) + '</p>' : '') +
      stats([[t('timeLbl'), r.time + ' ' + t('min')], [t('diffLbl'), t('diff' + (r.diff || 1))], [t('prodLbl'), haveText(m)]]) +
      (function () { var mc = macros(r); return mc.kcal ? '<p class="small muted" style="margin:-10px 0 -20px">' + (r.per ? t('perPiece').replace('%', L(r.per) || r.per.bg) : t('perServing')) + ', ' + t('approx') + '</p><div class="stats four">' + [[t('kcalLbl'), mc.kcal], [t('protein'), mc.p + ' г'], [t('carbsShort'), mc.c + ' г'], [t('fat'), mc.f + ' г']].map(function (x) { return '<div><span class="small muted">' + x[0] + '</span><span>' + x[1] + '</span></div>'; }).join('') + '</div>' : ''; })() +
      (r.keeps === 0 ? '<p class="small" style="margin:-10px 0 0"><em class="gold" style="font-family:Cormorant Garamond,serif;font-size:17px">' + t('fresh') + '</em></p>' : r.keeps > 0 ? '<p class="small" style="margin:-10px 0 0"><em class="gold" style="font-family:Cormorant Garamond,serif;font-size:17px">' + (r.keeps === 1 ? t('keeps1') : t('keepsN').replace('%', r.keeps)) + '</em></p>' : '') +
      '<section><h3 class="h2">' + t('ingredients') + ' <span class="small muted" style="font-family:Onest,sans-serif">' + (r.per ? t('wholeBatch').replace('%', r.per.n).replace('#', L(r.per) || r.per.bg) : (portionsFor(r) === 1 ? t('for1') : t('forN').replace('%', portionsFor(r)))) + '</span>' +
        (r.per ? '' : '<span class="stepper"><button class="icon-plain" data-act="portion" data-id="' + r.id + '" data-v="-1" aria-label="' + t('fewer') + '">−</button><button class="icon-plain" data-act="portion" data-id="' + r.id + '" data-v="1" aria-label="' + t('more') + '">+</button></span>') +
        '</h3><div class="rows">' + r.ings.map(function (i) {
        var k = i[0], st = ING[k] && ING[k].staple, has = pantryHas(k);
        return '<div class="ing"><span>' + esc(ingName(k)) + (!st && !has && !optional(i) ? ' <em class="gold">' + t('missingWord') + '</em>' : '') + '</span><span class="muted">' + esc(qty(scaleQty(i[1], factor(r), k))) + '</span></div>';
      }).join('') + '</div></section>' +
      (steps(r).length ? '<section><h3 class="h2" style="margin-bottom:12px">' + t('steps') + '</h3><ol class="steps">' + steps(r).map(function (s, n) { return '<li><span class="num">' + (n + 1) + '</span><span>' + esc(s) + '</span></li>'; }).join('') + '</ol></section>' : '') +
      (r.tip ? '<section class="tipbox"><h3 class="h2">' + t('tipLbl') + '</h3><p class="lead" style="margin:0">' + esc(L(r.tip)) + '</p></section>' : '') +
      '<div class="actions" style="flex-wrap:wrap"><button class="btn btn-gold" data-act="toMenu" data-id="' + r.id + '">' + t('putMenu') + '</button>' +
      (m.missing.length ? '<button class="link" data-act="addMissing" data-id="' + r.id + '">' + t('addMissing') + '</button>' : '') + '</div>' +
      (r.custom ? '<div class="actions"><button class="link" data-act="editRecipe" data-id="' + r.id + '">' + t('edit') + '</button>' +
        '<button class="link" style="color:var(--warn)" data-act="delRecipe" data-id="' + r.id + '">' + (ui.delArmed === r.id ? t('delConfirm') : t('del')) + '</button></div>' : '') +
      '</div></div></div>';
  }

  // ---------- add / edit own recipe ----------
  var TINTS = ['#0D2B22'];
  function blankDraft() { return { id: null, name: '', cat: 'dinner', time: '30', serves: '3', ings: [{ n: '', q: '' }, { n: '', q: '' }, { n: '', q: '' }], steps: '' }; }
  function draftFrom(r) {
    return { id: r.id, name: r.name.bg, cat: r.cat, time: String(r.time), serves: String(r.serves),
      ings: r.ings.map(function (i) { return { n: ingName(i[0]), q: i[1] }; }), steps: r.steps.bg.join('\n') };
  }
  function formHtml() {
    var d = ui.draft;
    var lbl = function (s) { return '<span class="small muted">' + s + '</span>'; };
    var dl = '<datalist id="ings2">' + Object.keys(ING).map(function (k) { return '<option value="' + esc(ING[k][S.lang]) + '">'; }).join('') + '</datalist>';
    return '<div class="sheet-wrap" data-act="closeSheet"><form class="sheet" data-form="recipe" role="dialog" aria-modal="true" aria-label="' + t(d.id ? 'editRecipe' : 'newRecipe') + '">' +
      '<div class="content"><button type="button" class="back" data-act="closeSheet">' + I.back + t('close') + '</button>' +
      '<h2 class="h1">' + t(d.id ? 'editRecipe' : 'newRecipe') + '</h2>' +
      '<label class="fl">' + lbl(t('recipeName')) + '<input class="field" data-draft="name" value="' + esc(d.name) + '" placeholder="' + t('recipeNamePh') + '" maxlength="60"></label>' +
      '<div class="fl">' + lbl(t('type')) + '<div class="tabs-u tight">' +
        ['breakfast', 'lunch', 'snack', 'dinner'].map(function (c) { return '<button type="button" data-act="draftCat" data-v="' + c + '" class="' + (d.cat === c ? 'on' : '') + '" aria-pressed="' + (d.cat === c) + '">' + t(c) + '</button>'; }).join('') + '</div></div>' +
      '<div class="two"><label class="fl">' + lbl(t('timeMin')) + '<input class="field" data-draft="time" type="number" inputmode="numeric" min="1" max="600" value="' + esc(d.time) + '"></label>' +
        '<label class="fl">' + lbl(t('servings')) + '<input class="field" data-draft="serves" type="number" inputmode="numeric" min="1" max="20" value="' + esc(d.serves) + '"></label></div>' +
      '<div class="fl">' + lbl(t('ingredients')) + d.ings.map(function (g, i) {
        return '<div class="ingrow">' +
          '<input class="field" data-ing="' + i + '" data-f="n" list="ings2" value="' + esc(g.n) + '" placeholder="' + t('ingName') + '" aria-label="' + t('ingName') + ' ' + (i + 1) + '" autocomplete="off">' +
          '<input class="field" data-ing="' + i + '" data-f="q" value="' + esc(g.q) + '" placeholder="' + t('amount') + '" aria-label="' + t('amount') + ' ' + (i + 1) + '">' +
          '<button type="button" class="icon-plain" data-act="draftDelIng" data-i="' + i + '" aria-label="' + t('removeRow') + ' ' + (i + 1) + '">' + I.x + '</button></div>';
      }).join('') + dl +
      '<button type="button" class="link" style="align-self:flex-start;margin-top:6px" data-act="draftAddIng">' + t('addIng') + '</button></div>' +
      '<label class="fl">' + lbl(t('steps') + '. ' + t('stepsHint')) +
        '<textarea class="field" data-draft="steps" rows="5">' + esc(d.steps) + '</textarea></label>' +
      '<button type="submit" class="btn btn-gold btn-block">' + t('save') + '</button></div></form></div>';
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
    var dark = S.theme !== 'light';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.lang = S.lang;
    var m = document.getElementById('theme-color'); if (m) m.setAttribute('content', dark ? '#0D2B22' : '#F6F3EA');
  }
  var lastSheet = '';
  function render() {
    applyTheme();
    root.className = S.started ? 'app has-nav' : 'app';
    if (!S.started) { root.innerHTML = welcome(); sheetRoot.innerHTML = ''; return; }
    var v = ui.view === 'week' ? weekView() : ui.view === 'recipes' ? recipesView() : ui.view === 'shop' ? shopView() : ui.view === 'me' ? meView() : todayView();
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
  function addShop(name, key, qtyText, fromPlan) {
    var ex = S.shopping.filter(function (i) { return !i.done && (key ? i.key === key : i.name.toLowerCase() === name.toLowerCase()); })[0];
    if (ex) { if (qtyText) ex.qty = qtyText; if (fromPlan) ex.plan = true; return false; }
    S.shopping.push({ id: uid(), name: name, key: key || null, done: false, qty: qtyText || '', plan: !!fromPlan });
    return true;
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
    var d = el.dataset.day || todayKey(), s = el.dataset.slot;
    if (!S.menu[d]) S.menu[d] = {};
    var used = weekIds(weekStart(d));
    var pool = all().filter(function (r) { return r.cat === s; });
    var idx = pool.map(function (r) { return r.id; }).indexOf(S.menu[d][s]);
    for (var n = 1; n <= pool.length; n++) { var c = pool[(idx + n) % pool.length]; if (used.indexOf(c.id) === -1 || n === pool.length) { S.menu[d][s] = c.id; break; } }
    if (S.eaten[d]) S.eaten[d][s] = false;
  };
  actions.eaten = function (el) {
    var d = el.dataset.day || todayKey(), s = el.dataset.slot;
    if (!S.eaten[d]) S.eaten[d] = {};
    var cur = S.eaten[d][s];
    if (cur) { (cur.used || []).forEach(addPantry); S.eaten[d][s] = false; return; }
    var r = byId((S.menu[d] || {})[s]), used = [];
    if (r) r.ings.forEach(function (g) { var k = g[0]; if (!optional(g) && !(ING[k] && ING[k].staple) && pantryHas(k)) used.push(k); });
    S.pantry = S.pantry.filter(function (k) { return used.indexOf(k) === -1; });
    S.eaten[d][s] = { used: used };
    if (used.length) toast(used.length === 1 ? t('usedUp1') : t('usedUp').replace('%', used.length));
  };
  actions.portion = function (el) {
    var r = byId(el.dataset.id); if (!r) return;
    ui.portions = ui.portions || {};
    ui.portions[r.id] = Math.max(1, Math.min(12, portionsFor(r) + (+el.dataset.v)));
  };
  actions.people = function (el) { S.people = Math.max(1, Math.min(12, people() + (+el.dataset.v))); ui.portions = {}; };
  actions.weekNav = function (el) { ui.weekOffset = Math.max(0, (ui.weekOffset || 0) + (+el.dataset.v)); ui.clearArmed = false; };
  actions.planWeek = function () { planWeek(addDays(weekStart(todayKey()), 7 * (ui.weekOffset || 0))); toast(t('planned')); };
  actions.clearWeek = function () { if (!ui.clearArmed) { ui.clearArmed = true; return; } clearWeek(addDays(weekStart(todayKey()), 7 * (ui.weekOffset || 0))); ui.clearArmed = false; };
  actions.fillSlot = function (el) { var d = el.dataset.day, s = el.dataset.slot; if (!S.menu[d]) S.menu[d] = {}; S.menu[d][s] = pickFor(s, weekIds(weekStart(d)), d); };
  actions.removeMeal = function (el) { var m = S.menu[el.dataset.day]; if (m) m[el.dataset.slot] = null; };
  actions.planSlot = function (el) {
    var cur = planSlots(), v = el.dataset.v;
    if (cur.indexOf(v) !== -1) {
      if (cur.length > 1) {
        cur = cur.filter(function (x) { return x !== v; });
        var today = todayKey();
        Object.keys(S.menu).forEach(function (k) { if (k >= today && S.menu[k] && !(S.eaten[k] && S.eaten[k][v])) delete S.menu[k][v]; });
      }
    }
    else cur = SLOTS.filter(function (x) { return x === v || cur.indexOf(x) !== -1; });
    S.planSlots = cur;
  };
  actions.weekShop = function () {
    var need = weekNeeds(addDays(weekStart(todayKey()), 7 * (ui.weekOffset || 0)));
    S.shopping = S.shopping.filter(function (i) { return i.done || !i.plan; });
    var n = 0;
    Object.keys(need).forEach(function (k) { addShop(ING[k] ? ING[k].bg : k.replace(/^txt:/, ''), k, fmtAmount(need[k]), true); n++; });
    ui.view = 'shop'; ui.shopTab = 'list'; window.scrollTo(0, 0);
    toast(n === 1 ? t('shopMade1') : n ? t('shopMade').replace('%', n) : t('shopNothing'));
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
  window.__fm = { state: function () { return S; }, render: render, macros: macros, grams: grams, scaleQty: scaleQty };
})();
