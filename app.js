(function () {
  'use strict';

  var PHONE = '381600000000';

  var products = [
    { id: 'elena', name: 'Komplet Elena', cat: 'kompleti', catLabel: 'Kompleti', img: 'img/komplet-elena.jpg', alt: 'Žena u teget kompletu sa sakoom i pantalonama', sizes: [36, 38, 40, 42, 44], color: 'teget', plus: false },
    { id: 'sofija', name: 'Haljina Sofija', cat: 'haljine', catLabel: 'Haljine', img: 'img/haljina-sofija.jpg', alt: 'Žena u beloj haljini sa tankim bretelama', sizes: [36, 38, 40, 42], color: 'bela', plus: false },
    { id: 'mia', name: 'Satenska košulja Mia', cat: 'kosulje', catLabel: 'Košulje', img: 'img/kosulja-mia.jpg', alt: 'Žena u roze satenskoj košulji', sizes: [36, 38, 40, 42, 44], color: 'roze', plus: false },
    { id: 'clara', name: 'Plus Size komplet Clara', cat: 'kompleti', catLabel: 'Plus Size · Kompleti', img: 'img/plus-clara.jpg', alt: 'Žena u bež sakou sa belom košuljom', sizes: [44, 46, 48, 50, 52], color: 'bež', plus: true },
    { id: 'tara', name: 'Svečana haljina Tara', cat: 'haljine', catLabel: 'Haljine', img: 'img/haljina-tara.jpg', alt: 'Žena u crnoj svečanoj haljini sa šljokicama', sizes: [36, 38, 40, 42, 44], color: 'crna', plus: false },
    { id: 'nadia', name: 'Laneni komplet Nadia', cat: 'kompleti', catLabel: 'Kompleti', img: 'img/komplet-nadia.jpg', alt: 'Žena u bež lanenom kompletu sa sakoom i širokim pantalonama', sizes: [36, 38, 40, 42], color: 'bež', plus: false },
    { id: 'vera', name: 'Košulja sa mašnom Vera', cat: 'kosulje', catLabel: 'Košulje', img: 'img/kosulja-vera.jpg', alt: 'Žena u roze košulji sa velikom mašnom', sizes: [36, 38, 40, 42, 44, 46], color: 'roze', plus: false },
    { id: 'iris', name: 'Midi haljina Iris', cat: 'haljine', catLabel: 'Plus Size · Haljine', img: 'img/haljina-iris.jpg', alt: 'Žena u roze midi haljini', sizes: [42, 44, 46, 48, 50, 52], color: 'puder roze', plus: true }
  ];

  var ranges = {
    'sve': null,
    '36-40': [36, 38, 40],
    '42-46': [42, 44, 46],
    '48-52': [48, 50, 52]
  };

  var state = { cat: 'sve', range: 'sve' };
  var selected = {}; // product id -> size

  var grid = document.getElementById('katalog-grid');
  var countEl = document.getElementById('broj-modela');
  var emptyEl = document.getElementById('prazno');

  function matches(p) {
    var catOk = state.cat === 'sve' || (state.cat === 'plus' ? p.plus : p.cat === state.cat);
    var r = ranges[state.range];
    var sizeOk = !r || p.sizes.some(function (s) { return r.indexOf(s) !== -1; });
    return catOk && sizeOk;
  }

  function countText(n) {
    if (n === 1) return 'Prikazan 1 model';
    var m10 = n % 10, m100 = n % 100;
    if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return 'Prikazana ' + n + ' modela';
    return 'Prikazano ' + n + ' modela';
  }

  function render() {
    var list = products.filter(matches);
    grid.innerHTML = '';
    list.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'card';
      card.dataset.id = p.id;
      var sizesHtml = p.sizes.map(function (s) {
        var sel = selected[p.id] === s;
        return '<button type="button" class="size-pill' + (sel ? ' is-selected' : '') + '" data-size="' + s + '" aria-pressed="' + sel + '" aria-label="Veličina ' + s + '">' + s + '</button>';
      }).join('');
      card.innerHTML =
        '<div class="card-media"><img src="' + p.img + '" alt="' + p.alt + '" width="900" height="1350" loading="lazy"></div>' +
        '<div class="card-body">' +
          '<span class="card-cat">' + p.catLabel + '</span>' +
          '<h3 class="card-title">' + p.name + '</h3>' +
          '<p class="card-price">Cena na upit</p>' +
          '<div class="card-sizes" role="group" aria-label="Veličine za ' + p.name + '">' + sizesHtml + '</div>' +
          '<button type="button" class="btn btn-black order-btn">Proveri dostupnost / Poruči</button>' +
        '</div>';
      grid.appendChild(card);
    });
    countEl.textContent = countText(list.length);
    emptyEl.hidden = list.length !== 0;
  }

  function setCat(cat) {
    state.cat = cat;
    document.querySelectorAll('.tab').forEach(function (t) {
      var on = t.dataset.cat === cat;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    render();
  }

  document.querySelectorAll('.tab').forEach(function (t) {
    t.addEventListener('click', function () { setCat(t.dataset.cat); });
  });
  document.querySelectorAll('.pill').forEach(function (b) {
    b.addEventListener('click', function () {
      state.range = b.dataset.range;
      document.querySelectorAll('.pill').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      render();
    });
  });

  document.querySelectorAll('[data-goto-plus]').forEach(function (a) {
    a.addEventListener('click', function () { setCat('plus'); });
  });

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.card');
    if (!card) return;
    var id = card.dataset.id;
    var pill = e.target.closest('.size-pill');
    if (pill) {
      var s = parseInt(pill.dataset.size, 10);
      selected[id] = selected[id] === s ? undefined : s;
      card.querySelectorAll('.size-pill').forEach(function (x) {
        var on = parseInt(x.dataset.size, 10) === selected[id];
        x.classList.toggle('is-selected', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      return;
    }
    if (e.target.closest('.order-btn')) openModal(id);
  });

  /* Modal */
  var modal = document.getElementById('modal');
  var mImg = document.getElementById('modal-slika');
  var mTitle = document.getElementById('modal-naslov');
  var mCat = document.getElementById('modal-kategorija');
  var mSizes = document.getElementById('modal-velicine');
  var mColor = document.getElementById('modal-boja');
  var mMsg = document.getElementById('modal-poruka');
  var mWa = document.getElementById('modal-wa');
  var mViber = document.getElementById('modal-viber');
  var mCopy = document.getElementById('modal-kopiraj');
  var mStatus = document.getElementById('modal-status');
  var current = null;
  var lastFocus = null;

  function messageFor(p, size) {
    return 'Zdravo, zanima me dostupnost za ' + p.name + ', veličina ' + (size ? size : '(nisam izabrala)') + '.';
  }

  function updateModal() {
    var p = current;
    var size = selected[p.id];
    mSizes.querySelectorAll('.size-pill').forEach(function (x) {
      var on = parseInt(x.dataset.size, 10) === size;
      x.classList.toggle('is-selected', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var msg = messageFor(p, size);
    mMsg.textContent = msg;
    var enc = encodeURIComponent(msg);
    mWa.href = 'https://wa.me/' + PHONE + '?text=' + enc;
    mViber.href = 'viber://chat?number=%2B' + PHONE + '&draft=' + enc;
    mStatus.textContent = size ? '' : 'Izaberite veličinu da bi poruka bila potpuna.';
    // keep card in sync
    var card = grid.querySelector('.card[data-id="' + p.id + '"]');
    if (card) {
      card.querySelectorAll('.size-pill').forEach(function (x) {
        var on = parseInt(x.dataset.size, 10) === size;
        x.classList.toggle('is-selected', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  }

  function openModal(id) {
    var p = products.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    current = p;
    lastFocus = document.activeElement;
    mImg.src = p.img;
    mImg.alt = p.alt;
    mTitle.textContent = p.name;
    mCat.textContent = p.catLabel;
    mColor.textContent = p.color;
    mSizes.innerHTML = p.sizes.map(function (s) {
      return '<button type="button" class="size-pill" data-size="' + s + '" aria-pressed="false" aria-label="Veličina ' + s + '">' + s + '</button>';
    }).join('');
    updateModal();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modal.querySelector('.modal-close').focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  mSizes.addEventListener('click', function (e) {
    var pill = e.target.closest('.size-pill');
    if (!pill || !current) return;
    selected[current.id] = parseInt(pill.dataset.size, 10);
    updateModal();
  });

  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!modal.hidden) closeModal();
      closeMenu();
    }
  });

  mCopy.addEventListener('click', function () {
    var text = mMsg.textContent;
    function done() { mStatus.textContent = 'Poruka je kopirana.'; }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { mStatus.textContent = 'Kopirajte poruku ručno.'; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  });

  /* Size chart toggle */
  document.querySelectorAll('.toggle-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var chart = b.dataset.chart;
      document.querySelectorAll('.toggle-btn').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.getElementById('tabela-standard').hidden = chart !== 'standard';
      document.getElementById('tabela-plus').hidden = chart !== 'plus';
    });
  });

  /* Mobile menu */
  var burger = document.getElementById('hamburger');
  var nav = document.getElementById('glavna-navigacija');
  function closeMenu() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Otvori meni');
  }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Zatvori meni' : 'Otvori meni');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeMenu();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 900) closeMenu();
  });

  render();
})();
