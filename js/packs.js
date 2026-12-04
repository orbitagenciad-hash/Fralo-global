/**
 * =========================================================================
 * Fralo Global · Visualizador interactivo de Packs para el Hogar
 * - 9 packs (Pack 1 al 8 y Super Pack Fralo)
 * - Las frutas caen y se acomodan dentro de la caja Fralo al elegir un pack
 * - Selector de packs, flechas, teclado y swipe táctil
 * - Pedido directo por WhatsApp con mensaje prellenado
 * =========================================================================
 */
(function () {
  'use strict';

  const WHATSAPP_NUMBER = '573126673737';
  const BOX_RATIO = 705 / 980; // alto / ancho de la caja frontal

  // Especificación visual de cada fruta (ar = alto / ancho de la imagen)
  const FRUIT_SPECS = {
    pina:    { src: 'assets/images/packs/pina.png',    ar: 700 / 302, one: 'Piña',             many: 'Piñas',             short: 'Piña' },
    papaya:  { src: 'assets/images/packs/papaya.png',  ar: 668 / 339, one: 'Papaya',           many: 'Papayas',           short: 'Papaya' },
    sandia:  { src: 'assets/images/packs/sandia.png',  ar: 382 / 350, one: 'Sandía',           many: 'Sandías',           short: 'Sandía' },
    melon:   { src: 'assets/images/packs/melon.png',   ar: 437 / 376, one: 'Melón',            many: 'Melones',           short: 'Melón' },
    banano:  { src: 'assets/images/packs/banano.png',  ar: 496 / 700, one: 'Gajo de bananos',  many: 'Gajos de bananos',  short: 'Bananos' },
    limones: { src: 'assets/images/packs/limones.png?v=20261202_05', ar: 700 / 642, one: 'Malla de limones', many: 'Mallas de limones', short: 'Limones' }
  };

  /**
   * Cada elemento de "layout": [fruta, centroX(%), fila ('b' fondo | 'f' frente | 't' encima), ancho(%), rotación(°), ajusteY(%)]
   * Proporciones abundantes para que cada caja se vea llena y generosa;
   * en el Super Pack Fralo las 4 frutas grandes llenan la base y los bananos + limones reposan encima.
   */
  const PACKS = [
    {
      id: 1, name: 'Pack 1', price: 30000, lb: 14,
      items: [['pina', 1], ['papaya', 1], ['sandia', 1]],
      layout: [['papaya', 28, 'b', 28.5, -7, 1], ['pina', 72, 'b', 28, 5, 4], ['sandia', 50, 'f', 39, -3, -2]]
    },
    {
      id: 2, name: 'Pack 2', price: 30000, lb: 14,
      items: [['pina', 1], ['melon', 1], ['papaya', 1]],
      layout: [['papaya', 28, 'b', 28.5, -7, 1], ['pina', 72, 'b', 28, 5, 4], ['melon', 50, 'f', 37.5, -2, -2]]
    },
    {
      id: 3, name: 'Pack 3', price: 30000, lb: 14,
      items: [['papaya', 1], ['melon', 1], ['banano', 1]],
      layout: [['papaya', 31, 'b', 29.5, -9, 1], ['melon', 67, 'b', 37.5, 5, 0], ['banano', 49, 'f', 46, -3, -10]]
    },
    {
      id: 4, name: 'Pack 4', price: 30000, lb: 14,
      items: [['pina', 1], ['sandia', 2], ['banano', 1]],
      layout: [['sandia', 28, 'b', 35, -7, -2], ['pina', 51, 'b', 27.5, 2, 3], ['sandia', 72, 'b', 35, 8, -2], ['banano', 50, 'f', 45, -2, -10]]
    },
    {
      id: 5, name: 'Pack 5', price: 30000, lb: 14,
      items: [['papaya', 2], ['banano', 1], ['sandia', 1]],
      layout: [['papaya', 27, 'b', 28, -9, 1], ['papaya', 72, 'b', 28, 9, 1], ['sandia', 39, 'f', 36, -5, -3], ['banano', 65, 'f', 43, 5, -10]]
    },
    {
      id: 6, name: 'Pack 6', price: 30000, lb: 14,
      items: [['melon', 1], ['limones', 1], ['banano', 2]],
      layout: [['melon', 33, 'b', 37.5, -5, -1], ['limones', 66, 'b', 35, 3, -15], ['banano', 31, 'f', 42, -5, -7], ['banano', 68, 'f', 42, 6, -6]]
    },
    {
      id: 7, name: 'Pack 7', price: 30000, lb: 14,
      items: [['pina', 1], ['limones', 1], ['sandia', 1]],
      layout: [['pina', 30, 'b', 28, -6, 4], ['sandia', 67, 'b', 39, 6, -1], ['limones', 48, 'f', 36.5, -2, -12]]
    },
    {
      id: 8, name: 'Pack 8', price: 30000, lb: 14,
      items: [['pina', 2], ['sandia', 1]],
      layout: [['pina', 31, 'b', 28.5, -8, 4], ['pina', 69, 'b', 28.5, 8, 4], ['sandia', 50, 'f', 40, -2, -2]]
    },
    {
      id: 9, name: 'Super Pack Fralo', price: 50000, lb: 24, isSuper: true,
      items: [['banano', 1], ['pina', 1], ['limones', 1], ['melon', 1], ['sandia', 1], ['papaya', 1]],
      layout: [
        ['papaya', 25, 'b', 28.5, -5, 1],
        ['sandia', 50, 'b', 38.5, -2, -9],
        ['pina', 76, 'b', 25.5, 4, -4],
        ['limones', 26, 'f', 31.5, -3, -10],
        ['melon', 50, 'f', 35.5, -2, -2],
        ['banano', 71, 'f', 37, 5, -7]
      ]
    }
  ];

  // Borde superior de la pared frontal de la caja frontal (en % del alto de la caja)
  function frontEdgeY(cx) {
    return 59.6 - (cx - 3) * 0.0128;
  }

  function formatPrice(n) {
    return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function itemLabel(fruitKey, qty) {
    const spec = FRUIT_SPECS[fruitKey];
    return qty > 1 ? spec.many : spec.one;
  }

  function init() {
    const section = document.getElementById('catalogo-packs');
    const dock = document.getElementById('packsBoxDock');
    const boxSystem = document.getElementById('packsBoxSystem');
    const stage = document.getElementById('packsStage');
    const tabsWrap = document.getElementById('packsTabs');
    if (!section || !dock || !boxSystem || !stage || !tabsWrap) return;

    const els = {
      name: document.getElementById('packsInfoName'),
      tag: document.getElementById('packsInfoTag'),
      weight: document.getElementById('packsInfoWeight'),
      price: document.getElementById('packsInfoPrice'),
      list: document.getElementById('packsInfoList'),
      qtyValue: document.getElementById('packsQtyValue'),
      qtyMinus: document.getElementById('packsQtyMinus'),
      qtyPlus: document.getElementById('packsQtyPlus'),
      total: document.getElementById('packsTotal'),
      order: document.getElementById('packsOrderBtn'),
      prev: document.getElementById('packsPrevBtn'),
      next: document.getElementById('packsNextBtn'),
      counter: document.getElementById('packsCounter'),
      stageBadge: document.getElementById('packsStageBadge')
    };

    const tabs = Array.from(tabsWrap.querySelectorAll('.packs-tab'));
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentIndex = 0;
    let quantity = 1;
    let renderToken = 0;
    let hasStarted = false;

    /** Construye el mensaje de WhatsApp del pedido */
    function buildWhatsAppUrl(pack) {
      const contenido = pack.items
        .map(([f, q]) => `${q} ${itemLabel(f, q).toLowerCase()}`)
        .join(', ');
      const total = formatPrice(pack.price * quantity);
      const cajas = quantity > 1 ? `${quantity} cajas de ` : '';
      const msg =
        `¡Hola Fralo Global! Quiero pedir ${cajas}${pack.name} ` +
        `(${contenido} · ${pack.lb} lb · ${formatPrice(pack.price)} c/u). ` +
        `Total: ${total}. Es para entrega a domicilio en Ibagué.`;
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    /** Actualiza la tarjeta de compra con la información del pack */
    function updateInfo(pack) {
      els.name.textContent = pack.name;
      els.tag.textContent = pack.isSuper ? '★ El más completo · Caja llena' : 'Caja Fralo para tu hogar';
      els.tag.classList.toggle('is-super', !!pack.isSuper);
      els.weight.textContent = `${pack.lb} lb`;
      els.price.textContent = formatPrice(pack.price);
      els.list.classList.toggle('packs-info__list--two-col', pack.items.length > 3);
      els.list.innerHTML = pack.items
        .map(([f, q]) => {
          const spec = FRUIT_SPECS[f];
          return (
            `<li class="packs-info__item">` +
            `<span class="packs-info__thumb"><img src="${spec.src}" alt="" loading="lazy" /></span>` +
            `<span class="packs-info__qty">${q}×</span>` +
            `<span class="packs-info__fruit">${itemLabel(f, q)}</span>` +
            `</li>`
          );
        })
        .join('');
      updateOrder(pack);
      if (els.counter) {
        els.counter.textContent = `${String(pack.id).padStart(2, '0')} / ${String(PACKS.length).padStart(2, '0')}`;
      }
      if (els.stageBadge) {
        els.stageBadge.classList.toggle('is-visible', !!pack.isSuper);
      }
      stage.classList.toggle('is-super', !!pack.isSuper);
    }

    function updateOrder(pack) {
      els.qtyValue.textContent = String(quantity);
      els.total.textContent = formatPrice(pack.price * quantity);
      els.qtyMinus.disabled = quantity <= 1;
      els.qtyPlus.disabled = quantity >= 9;
      els.order.href = buildWhatsAppUrl(pack);
    }

    /** Coloca una fruta dentro de la caja con su animación de caída */
    function createFruit(entry, orderIndex, zBase, animate) {
      const [fruitKey, cx, row, width, rot, dy = 0] = entry;
      const spec = FRUIT_SPECS[fruitKey];
      const heightPct = (width * spec.ar) / BOX_RATIO;
      const edge = frontEdgeY(cx);
      const rowOffset = row === 'b' ? 17 : row === 'f' ? 23 : -4;
      const bottom = edge + rowOffset + dy;
      const left = cx - width / 2;
      const top = bottom - heightPct;

      const wrap = document.createElement('div');
      wrap.className = row === 't' ? 'packs-fruit packs-fruit--top' : 'packs-fruit';
      wrap.style.left = `${left.toFixed(2)}%`;
      wrap.style.top = `${top.toFixed(2)}%`;
      wrap.style.width = `${width}%`;
      wrap.style.zIndex = String(zBase + orderIndex);
      wrap.style.setProperty('--rot', `${rot}deg`);
      wrap.style.setProperty('--rot0', `${rot * -2.5}deg`);
      wrap.style.transform = `rotate(${rot}deg)`;
      if (animate) {
        wrap.style.animationDelay = `${orderIndex * 150}ms`;
        wrap.classList.add('is-dropping');
      }

      const img = document.createElement('img');
      img.src = spec.src;
      img.alt = spec.one;
      img.draggable = false;
      wrap.appendChild(img);
      return wrap;
    }

    /** Rellena la caja con las frutas del pack (en cascada: fondo, frente y capa superior) */
    function fillBox(pack, animate) {
      const token = renderToken;
      dock.innerHTML = '';

      const rowRank = { b: 0, f: 1, t: 2 };
      const ordered = pack.layout
        .slice()
        .sort((a, b) => (a[2] === b[2] ? a[1] - b[1] : rowRank[a[2]] - rowRank[b[2]]));

      ordered.forEach((entry, i) => {
        const zBase = entry[2] === 'b' ? 10 : entry[2] === 'f' ? 30 : 50;
        const fruitEl = createFruit(entry, i, zBase, animate);
        dock.appendChild(fruitEl);

        if (animate) {
          // Impacto elástico de la caja cuando cada fruta toca el fondo
          const hitMs = i * 150 + 560;
          setTimeout(() => {
            if (token !== renderToken) return;
            boxSystem.classList.remove('is-impacted');
            void boxSystem.offsetWidth;
            boxSystem.classList.add('is-impacted');
          }, hitMs);
        }
      });
    }

    /** Cambia al pack indicado */
    function goTo(index, opts) {
      const options = opts || {};
      const target = (index + PACKS.length) % PACKS.length;
      if (target === currentIndex && !options.force) return;

      currentIndex = target;
      renderToken++;
      const token = renderToken;
      const pack = PACKS[currentIndex];

      tabs.forEach((tab, i) => {
        const active = i === currentIndex;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
      });

      // Mantener visible la pestaña activa dentro de la tira desplazable
      const activeTab = tabs[currentIndex];
      if (activeTab && tabsWrap.scrollWidth > tabsWrap.clientWidth + 4) {
        const left = activeTab.offsetLeft - (tabsWrap.clientWidth - activeTab.offsetWidth) / 2;
        tabsWrap.scrollTo({ left, behavior: options.instant ? 'auto' : 'smooth' });
      }

      updateInfo(pack);
      stage.setAttribute('aria-label', `${pack.name}: ${pack.items.map(([f, q]) => `${q} ${itemLabel(f, q)}`).join(', ')}`);

      if (reduceMotion) {
        fillBox(pack, false);
        return;
      }

      // Salida rápida de las frutas anteriores y caída en cascada de las nuevas
      const previous = Array.from(dock.children);
      if (previous.length) {
        previous.forEach((el) => el.classList.add('is-leaving'));
        setTimeout(() => {
          if (token !== renderToken) return;
          fillBox(pack, true);
        }, 280);
      } else {
        fillBox(pack, true);
      }
    }

    // --- Eventos ---------------------------------------------------------
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => goTo(i));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          goTo(currentIndex + 1);
          tabs[currentIndex].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          goTo(currentIndex - 1);
          tabs[currentIndex].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          goTo(0);
          tabs[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          goTo(PACKS.length - 1);
          tabs[PACKS.length - 1].focus();
        }
      });
    });

    if (els.prev) els.prev.addEventListener('click', () => goTo(currentIndex - 1));
    if (els.next) els.next.addEventListener('click', () => goTo(currentIndex + 1));

    els.qtyMinus.addEventListener('click', () => {
      if (quantity > 1) {
        quantity--;
        updateOrder(PACKS[currentIndex]);
      }
    });
    els.qtyPlus.addEventListener('click', () => {
      if (quantity < 9) {
        quantity++;
        updateOrder(PACKS[currentIndex]);
      }
    });

    // Tocar la caja vuelve a armar el pack actual
    boxSystem.addEventListener('click', () => goTo(currentIndex, { force: true }));

    // Swipe táctil sobre el escenario
    let touchX = 0;
    let touchY = 0;
    stage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
      }
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (!touchX) return;
      const dx = e.changedTouches[0].clientX - touchX;
      const dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
      touchX = 0;
      touchY = 0;
    }, { passive: true });

    // Primer armado del pack cuando el visualizador entra en pantalla
    updateInfo(PACKS[currentIndex]);
    tabs[currentIndex].tabIndex = 0;
    tabs.forEach((t, i) => { if (i !== currentIndex) t.tabIndex = -1; });

    function startFirstDrop() {
      if (hasStarted) return;
      hasStarted = true;
      renderToken++;
      fillBox(PACKS[currentIndex], !reduceMotion);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startFirstDrop();
            io.disconnect();
          }
        });
      }, { threshold: 0.3 });
      io.observe(stage);
    } else {
      startFirstDrop();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
