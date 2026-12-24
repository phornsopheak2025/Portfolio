/* =========================================================
   Flower. – site behaviour
   Front-end only: cart, wishlist, reviews and login are stored
   in the browser (localStorage). Forms are validated but not sent
   to a server – see the notes marked "BACKEND" to connect one.
   ========================================================= */
(function () {
    'use strict';

    /* ---------- helpers ---------- */
    const $ = (s, el = document) => el.querySelector(s);
    const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
    const money = n => '$' + n.toFixed(2);
    const FREE_SHIPPING = 50;
    const SHIPPING = 5;

    const store = {
        get(key, fallback) {
            try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
            catch (e) { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
        }
    };

    function el(tag, props = {}, children = []) {
        const n = document.createElement(tag);
        Object.entries(props).forEach(([k, v]) => {
            if (k === 'class') n.className = v;
            else if (k === 'text') n.textContent = v;
            else if (k === 'html') n.innerHTML = v;      // only used with trusted, internal strings
            else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
            else n.setAttribute(k, v);
        });
        [].concat(children).forEach(c => c && n.append(c));
        return n;
    }

    let toastTimer;
    function toast(msg) {
        const t = $('#toast');
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
    }

    /* ---------- product data ---------- */
    const PRODUCTS = [
        { id: 1, name: 'Rose Romance',     cat: 'roses',  price: 39.00, old: 49.00, rating: 5, tag: 'Sale',
          desc: '12 blush-pink roses wrapped in soft paper.',        colors: ['#f48fb1', '#f06292', '#f8bbd0'], center: '#fff59d', petals: 9,  rx: .55, n: 5 },
        { id: 2, name: 'Red Passion',      cat: 'roses',  price: 45.00, rating: 5, tag: 'Best seller',
          desc: 'Classic long-stem red roses for a big moment.',      colors: ['#e53935', '#c62828', '#ef5350'], center: '#ffcdd2', petals: 9,  rx: .55, n: 5 },
        { id: 3, name: 'Pink Tulips',      cat: 'tulips', price: 29.00, rating: 4,
          desc: 'Ten spring tulips in pink and white.',               colors: ['#f8bbd0', '#f48fb1', '#fce4ec'], center: '#fff9c4', petals: 6,  rx: .45, n: 5 },
        { id: 4, name: 'Sunny Tulips',     cat: 'tulips', price: 27.00, rating: 4, tag: 'New',
          desc: 'Bright yellow tulips to chase the grey away.',       colors: ['#ffd54f', '#ffca28', '#fff176'], center: '#ff8f00', petals: 6,  rx: .45, n: 5 },
        { id: 5, name: 'White Lilies',     cat: 'lilies', price: 35.00, rating: 5,
          desc: 'Elegant, fragrant lilies for homes and weddings.',   colors: ['#ffffff', '#fafafa', '#f3e5f5'], center: '#ffb300', petals: 6,  rx: .3,  n: 4 },
        { id: 6, name: 'Orange Lilies',    cat: 'lilies', price: 33.00, old: 38.00, rating: 4, tag: 'Sale',
          desc: 'Warm, bold lilies that light up any room.',          colors: ['#ff9800', '#fb8c00', '#ffb74d'], center: '#6d4c41', petals: 6,  rx: .3,  n: 4 },
        { id: 7, name: 'Garden Mix',       cat: 'mixed',  price: 42.00, rating: 5, tag: 'Best seller',
          desc: 'A hand-tied seasonal mix straight from the garden.', colors: ['#ce93d8', '#f48fb1', '#fff176', '#90caf9'], center: '#fff8e1', petals: 8, rx: .4, n: 5 },
        { id: 8, name: 'Lavender Dream',   cat: 'mixed',  price: 31.00, rating: 4,
          desc: 'Soft purples and whites with a calming scent.',      colors: ['#b39ddb', '#9575cd', '#d1c4e9'], center: '#fff9c4', petals: 10, rx: .28, n: 5 }
    ];
    const byId = id => PRODUCTS.find(p => p.id === id);

    /* ---------- generated product art (inline SVG, no image files needed) ---------- */
    function flowerSVG(p) {
        const gid = 'bg' + p.id + Math.random().toString(36).slice(2, 6);
        const spots = [[100, 62], [66, 84], [134, 84], [82, 48], [118, 48]].slice(0, p.n);
        let s = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name} bouquet">`;
        s += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff5f9"/><stop offset="1" stop-color="#fde1ec"/></linearGradient></defs>`;
        s += `<rect width="200" height="200" fill="url(#${gid})"/>`;
        // stems + leaves
        spots.forEach(([x, y]) => {
            s += `<path d="M${x} ${y} Q${(x + 100) / 2} 120 100 160" stroke="#5a8f4e" stroke-width="3" fill="none" stroke-linecap="round"/>`;
        });
        [[78, 112, -30], [124, 108, 30], [90, 95, -50], [112, 92, 50]].forEach(([x, y, r]) => {
            s += `<ellipse cx="${x}" cy="${y}" rx="5" ry="13" fill="#6fa862" transform="rotate(${r} ${x} ${y})"/>`;
        });
        // flowers
        spots.forEach(([x, y], i) => {
            const r = 17, col = p.colors[i % p.colors.length], col2 = p.colors[(i + 1) % p.colors.length];
            s += `<g transform="translate(${x} ${y})">`;
            for (let k = 0; k < p.petals; k++) {
                s += `<ellipse cx="0" cy="${-r * .8}" rx="${r * p.rx}" ry="${r}" fill="${k % 2 ? col : col2}" stroke="rgba(0,0,0,.08)" stroke-width=".6" transform="rotate(${(360 / p.petals) * k})"/>`;
            }
            s += `<circle r="${r * .3}" fill="${p.center}"/></g>`;
        });
        // wrapping + ribbon
        s += `<path d="M58 118 L142 118 L118 188 L82 188 Z" fill="#fff" opacity=".95" stroke="#f1c4d6" stroke-width="1.5"/>`;
        s += `<path d="M70 150 L130 150 L124 166 L76 166 Z" fill="#e84393" opacity=".9"/>`;
        s += `<path d="M100 158 l-14 -9 v18 z M100 158 l14 -9 v18 z" fill="#c2185b"/>`;
        s += `</svg>`;
        return s;
    }

    function starsHTML(n) {
        let h = '';
        for (let i = 1; i <= 5; i++) h += `<i class="fas fa-star${i > n ? ' off' : ''}"></i>`;
        return h;
    }

    /* ---------- state ---------- */
    let cart = store.get('flower.cart', {});    // { id: qty }
    let wish = store.get('flower.wish', []);    // [id]
    let user = store.get('flower.user', null);  // { name, email }

    // drop anything that no longer exists
    Object.keys(cart).forEach(id => { if (!byId(+id) || !(cart[id] > 0)) delete cart[id]; });
    wish = wish.filter(id => byId(id));

    const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
    const subtotal = () => Object.entries(cart).reduce((t, [id, q]) => t + byId(+id).price * q, 0);
    const shipping = () => (subtotal() === 0 || subtotal() >= FREE_SHIPPING) ? 0 : SHIPPING;

    function saveState() { store.set('flower.cart', cart); store.set('flower.wish', wish); }

    function setBadge(node, n, btn) {
        const changed = node.textContent !== String(n);
        node.textContent = n;
        node.classList.toggle('zero', n === 0);
        btn.classList.toggle('has-items', n > 0);
        if (changed) { node.classList.remove('bump'); void node.offsetWidth; node.classList.add('bump'); }
    }

    function refreshAll() {
        setBadge($('#cart-count'), cartCount(), $('#cart-btn'));
        setBadge($('#wish-count'), wish.length, $('#wish-btn'));
        $$('.product-card .wish').forEach(b => {
            const on = wish.includes(+b.dataset.id);
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on);
            b.setAttribute('aria-label', (on ? 'Remove from' : 'Add to') + ' wishlist');
        });
        if (panelOpen) renderPanel();
    }

    /* ---------- cart / wishlist actions ---------- */
    function addToCart(id, qty = 1) {
        cart[id] = Math.min((cart[id] || 0) + qty, 20);
        saveState(); refreshAll();
        toast(byId(id).name + ' added to cart');
    }
    function setQty(id, q) {
        if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 20);
        saveState(); refreshAll();
    }
    function toggleWish(id) {
        const i = wish.indexOf(id);
        if (i > -1) { wish.splice(i, 1); toast('Removed from wishlist'); }
        else { wish.push(id); toast('Saved to wishlist'); }
        saveState(); refreshAll();
    }

    /* ---------- product grid ---------- */
    let filter = 'all', query = '';

    function renderProducts() {
        const grid = $('#product-grid');
        const q = query.trim().toLowerCase();
        const list = PRODUCTS.filter(p =>
            (filter === 'all' || p.cat === filter) &&
            (!q || (p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase().includes(q)));
        grid.replaceChildren();
        $('#no-results').hidden = list.length > 0;
        list.forEach(p => {
            const card = el('article', { class: 'product-card' }, [
                p.tag && el('span', { class: 'tag', text: p.tag }),
                el('button', { class: 'wish fas fa-heart', 'data-id': p.id, type: 'button' }),
                el('div', { class: 'thumb', html: flowerSVG(p) }),
                el('div', { class: 'body' }, [
                    el('div', { class: 'stars', html: starsHTML(p.rating), 'aria-label': p.rating + ' out of 5 stars' }),
                    el('h3', { text: p.name }),
                    el('p', { class: 'desc', text: p.desc }),
                    el('div', { class: 'row' }, [
                        el('div', { class: 'price', html: money(p.price) + (p.old ? `<s>${money(p.old)}</s>` : '') }),
                        el('button', { class: 'btn small', type: 'button', text: 'add to cart', 'data-add': p.id })
                    ])
                ])
            ]);
            grid.append(card);
        });
        refreshAll();
    }

    $('#product-grid').addEventListener('click', e => {
        const w = e.target.closest('.wish');
        const a = e.target.closest('[data-add]');
        if (w) toggleWish(+w.dataset.id);
        if (a) addToCart(+a.dataset.add);
    });

    $('#filters').addEventListener('click', e => {
        const b = e.target.closest('.filter');
        if (!b) return;
        filter = b.dataset.filter;
        $$('.filter').forEach(x => x.classList.toggle('active', x === b));
        renderProducts();
    });
    $('#search').addEventListener('input', e => { query = e.target.value; renderProducts(); });

    /* ---------- side panel ---------- */
    let panelOpen = false, tab = 'cart', lastFocus = null;

    function openPanel(which) {
        tab = which; panelOpen = true;
        lastFocus = document.activeElement;
        renderPanel();
        $('#overlay').hidden = false;
        $('#panel').classList.add('open');
        $('#panel').setAttribute('aria-hidden', 'false');
        document.body.classList.add('locked');
        $('#panel-close').focus();
    }
    function closePanel() {
        if (!panelOpen) return;
        panelOpen = false;
        $('#panel').classList.remove('open');
        $('#panel').setAttribute('aria-hidden', 'true');
        if ($('#modal').hidden) { $('#overlay').hidden = true; document.body.classList.remove('locked'); }
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function lineItem(p, extra) {
        return el('div', { class: 'line' }, [
            el('div', { class: 'pic', html: flowerSVG(p) }),
            el('div', { class: 'meta' }, [
                el('h4', { text: p.name }),
                el('div', { class: 'unit', text: money(p.price) }),
                extra
            ]),
        ]);
    }

    function renderPanel() {
        $$('.tabs button').forEach(b => {
            b.classList.toggle('active', b.dataset.tab === tab);
            b.setAttribute('aria-selected', b.dataset.tab === tab);
        });
        const body = $('#panel-body'), foot = $('#panel-foot');
        body.replaceChildren(); foot.replaceChildren();

        if (tab === 'cart') {
            const ids = Object.keys(cart).map(Number);
            $('#tab-cart').textContent = 'Cart' + (ids.length ? ` (${cartCount()})` : '');
            if (!ids.length) {
                body.append(el('div', { class: 'panel-empty', html: '<i class="fas fa-shopping-cart"></i>Your cart is empty.<br>Pick some flowers you love!' }));
                return;
            }
            ids.forEach(id => {
                const p = byId(id);
                const line = lineItem(p, el('div', { class: 'qty' }, [
                    el('button', { type: 'button', 'aria-label': 'Decrease quantity', text: '−', onclick: () => setQty(id, cart[id] - 1) }),
                    el('span', { text: cart[id] }),
                    el('button', { type: 'button', 'aria-label': 'Increase quantity', text: '+', onclick: () => setQty(id, cart[id] + 1) })
                ]));
                line.append(el('button', { class: 'remove fas fa-trash', type: 'button', 'aria-label': 'Remove ' + p.name, onclick: () => setQty(id, 0) }));
                body.append(line);
            });
            const sub = subtotal(), ship = shipping();
            const totals = el('div', { class: 'totals' }, [
                el('p', {}, [el('span', { text: 'Subtotal' }), el('span', { text: money(sub) })]),
                el('p', {}, [el('span', { text: 'Delivery' }), el('span', { text: ship ? money(ship) : 'Free' })]),
                ship ? el('span', { class: 'free-note', text: `Add ${money(FREE_SHIPPING - sub)} more for free delivery` }) : null,
                el('p', { class: 'total' }, [el('span', { text: 'Total' }), el('span', { text: money(sub + ship) })])
            ]);
            foot.append(totals,
                el('button', { class: 'btn', type: 'button', text: 'checkout', onclick: openCheckout }),
                el('button', { class: 'link-btn', type: 'button', text: 'Clear cart', onclick: () => { cart = {}; saveState(); refreshAll(); } }));
        } else {
            $('#tab-cart').textContent = 'Cart' + (cartCount() ? ` (${cartCount()})` : '');
            if (!wish.length) {
                body.append(el('div', { class: 'panel-empty', html: '<i class="fas fa-heart"></i>Nothing saved yet.<br>Tap the heart on any flower to save it.' }));
                return;
            }
            wish.forEach(id => {
                const p = byId(id);
                const line = lineItem(p, el('button', { class: 'btn small', type: 'button', text: 'add to cart', onclick: () => addToCart(id) }));
                line.append(el('button', { class: 'remove fas fa-xmark', type: 'button', 'aria-label': 'Remove ' + p.name + ' from wishlist', onclick: () => toggleWish(id) }));
                body.append(line);
            });
        }
    }

    $('#cart-btn').addEventListener('click', () => openPanel('cart'));
    $('#wish-btn').addEventListener('click', () => openPanel('wish'));
    $('#panel-close').addEventListener('click', closePanel);
    $('.tabs').addEventListener('click', e => {
        const b = e.target.closest('button'); if (b) { tab = b.dataset.tab; renderPanel(); }
    });
    $('#overlay').addEventListener('click', () => { if (!$('#modal').hidden) closeModal(); else closePanel(); });

    /* ---------- modal ---------- */
    function openModal(nodes) {
        const c = $('#modal-content');
        c.replaceChildren(...[].concat(nodes));
        $('#modal').hidden = false;
        document.body.classList.add('locked');
        const first = $('input, select, button.btn', c);
        if (first) first.focus(); else $('#modal-close').focus();
    }
    function closeModal() {
        $('#modal').hidden = true;
        if (!panelOpen) document.body.classList.remove('locked');
        $('#overlay').hidden = !panelOpen;
    }
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal').addEventListener('mousedown', e => { if (e.target.id === 'modal') closeModal(); });

    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (!$('#modal').hidden) closeModal();
        else if (panelOpen) closePanel();
        else closeMenu();
    });

    /* ---------- validation ---------- */
    const rules = {
        name:  v => v.trim().length >= 2 || 'Please enter your name (2+ characters).',
        email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
        phone: v => v.trim() === '' || /^[+\d][\d\s\-().]{6,19}$/.test(v.trim()) || 'Please enter a valid phone number.',
        text:  v => v.trim().length >= 10 || 'Please write at least 10 characters.',
        req:   v => v.trim().length >= 3 || 'This field is required.',
        pass:  v => v.length >= 6 || 'Password must be at least 6 characters.'
    };
    function validate(input, rule) {
        const msg = rules[rule](input.value);
        const holder = input.closest('.field') || input.parentElement;
        const err = $(`.error[data-for="${input.id}"]`, holder.parentElement) || $('.error', holder);
        const ok = msg === true;
        holder.classList.toggle('invalid', !ok);
        input.setAttribute('aria-invalid', String(!ok));
        if (err) err.textContent = ok ? '' : msg;
        return ok;
    }
    function bindLive(pairs) {
        pairs.forEach(([input, rule]) => input.addEventListener('blur', () => validate(input, rule)));
        pairs.forEach(([input, rule]) => input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validate(input, rule); }));
    }
    function validateAll(pairs) {
        const results = pairs.map(([i, r]) => validate(i, r));
        const bad = pairs.find((p, k) => !results[k]);
        if (bad) bad[0].focus();
        return !bad;
    }

    /* ---------- login / account ---------- */
    function updateUserIcon() {
        const b = $('#user-btn');
        b.classList.toggle('has-items', !!user);
        b.setAttribute('aria-label', user ? 'Account: ' + user.name : 'Log in');
        b.title = user ? user.name : 'Log in';
    }

    function openAccount() {
        if (user) {
            openModal([
                el('h3', { text: 'Hello, ' + user.name + '!' }),
                el('p', { class: 'sub', text: 'Signed in as ' + user.email }),
                el('button', { class: 'btn', type: 'button', text: 'log out', onclick: () => {
                    user = null; store.set('flower.user', null); updateUserIcon(); closeModal(); toast('You have been logged out');
                } })
            ]);
            return;
        }
        const form = el('form', { novalidate: '' }, [
            el('h3', { text: 'welcome back' }),
            el('p', { class: 'sub', text: 'Log in or create an account to check out faster.' }),
            el('div', { class: 'field' }, [el('input', { type: 'text', id: 'lg-name', placeholder: 'name', autocomplete: 'name', 'aria-label': 'Name' }), el('small', { class: 'error', 'data-for': 'lg-name' })]),
            el('div', { class: 'field' }, [el('input', { type: 'email', id: 'lg-email', placeholder: 'email', autocomplete: 'email', 'aria-label': 'Email' }), el('small', { class: 'error', 'data-for': 'lg-email' })]),
            el('div', { class: 'field' }, [el('input', { type: 'password', id: 'lg-pass', placeholder: 'password', autocomplete: 'current-password', 'aria-label': 'Password' }), el('small', { class: 'error', 'data-for': 'lg-pass' })]),
            el('button', { class: 'btn', type: 'submit', text: 'continue' }),
            el('p', { class: 'note', text: 'Demo login: details stay in this browser only. Connect a real backend to enable accounts.' })
        ]);
        $$('input[type=password]', form).forEach(i => { i.style.cssText = 'width:100%;padding:1.3rem 1.8rem;font-size:1.5rem;border:.1rem solid rgba(0,0,0,.1);border-radius:.5rem;'; });
        const pairs = [[$('#lg-name', form), 'name'], [$('#lg-email', form), 'email'], [$('#lg-pass', form), 'pass']];
        form.addEventListener('submit', e => {
            e.preventDefault();
            if (!validateAll(pairs)) return;
            // BACKEND: send credentials to your server here instead of localStorage
            user = { name: pairs[0][0].value.trim(), email: pairs[1][0].value.trim() };
            store.set('flower.user', user); updateUserIcon(); closeModal();
            toast('Welcome, ' + user.name + '!');
        });
        openModal(form);
        bindLive(pairs);
    }
    $('#user-btn').addEventListener('click', openAccount);

    /* ---------- checkout ---------- */
    function openCheckout() {
        if (!cartCount()) return;
        const field = (id, ph, type = 'text', ac = '', val = '') => el('div', { class: 'field' }, [
            el('input', { type, id, placeholder: ph, autocomplete: ac, value: val, 'aria-label': ph }), el('small', { class: 'error', 'data-for': id })]);
        const dateIn = el('input', { type: 'date', id: 'co-date', 'aria-label': 'Delivery date' });
        const d = new Date(); d.setDate(d.getDate() + 1);
        dateIn.min = d.toISOString().slice(0, 10); dateIn.value = dateIn.min;
        dateIn.style.cssText = 'width:100%;padding:1.2rem 1.8rem;font-size:1.5rem;border:.1rem solid rgba(0,0,0,.1);border-radius:.5rem;';

        const msg = el('textarea', { id: 'co-card', rows: 2, placeholder: 'gift card message (optional)', maxlength: 150, 'aria-label': 'Gift card message' });

        const items = Object.keys(cart).map(Number).map(id => el('li', {}, [el('span', { text: `${cart[id]} × ${byId(id).name}` }), el('span', { text: money(byId(id).price * cart[id]) })]));
        const sub = subtotal(), ship = shipping();
        const form = el('form', { novalidate: '' }, [
            el('h3', { text: 'checkout' }),
            el('p', { class: 'sub', text: 'Tell us where to send your flowers.' }),
            field('co-name', 'full name', 'text', 'name', user ? user.name : ''),
            el('div', { class: 'two' }, [field('co-email', 'email', 'email', 'email', user ? user.email : ''), field('co-phone', 'phone', 'tel', 'tel')]),
            field('co-addr', 'delivery address', 'text', 'street-address'),
            el('div', { class: 'field' }, [dateIn]),
            el('div', { class: 'field' }, [msg]),
            el('ul', { class: 'sum' }, [...items,
                el('li', {}, [el('span', { text: 'Delivery' }), el('span', { text: ship ? money(ship) : 'Free' })]),
                el('li', { style: 'font-weight:bold;color:#333' }, [el('span', { text: 'Total' }), el('span', { text: money(sub + ship) })])]),
            el('button', { class: 'btn', type: 'submit', text: 'place order' }),
            el('p', { class: 'note', text: 'Demo checkout: no payment is taken and nothing is sent to a server.' })
        ]);
        const q = id => $('#' + id, form);
        // phone is required for delivery
        const pairs = [[q('co-name'), 'name'], [q('co-email'), 'email'], [q('co-phone'), 'phone'], [q('co-addr'), 'req']];
        form.addEventListener('submit', e => {
            e.preventDefault();
            let ok = validateAll(pairs);
            if (ok && !q('co-phone').value.trim()) { q('co-phone').closest('.field').classList.add('invalid'); $('.error', q('co-phone').closest('.field')).textContent = 'Phone is required for delivery.'; q('co-phone').focus(); ok = false; }
            if (!ok) return;
            // BACKEND: POST the order (cart, address, date, card message) to your server here
            const order = 'FL-' + Date.now().toString(36).toUpperCase().slice(-6);
            const total = sub + ship;
            const date = new Date(dateIn.value + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
            cart = {}; saveState(); refreshAll(); closePanel();
            openModal([
                el('i', { class: 'fas fa-circle-check success-icon' }),
                el('h3', { text: 'thank you!', style: 'text-align:center' }),
                el('p', { class: 'sub', style: 'text-align:center', text: `Your order is confirmed. We will deliver on ${date}.` }),
                el('p', { style: 'text-align:center;font-size:1.5rem;color:#666;line-height:2' }, [
                    document.createTextNode('Order number: '), el('span', { class: 'order-no', text: order }), el('br'),
                    document.createTextNode('Total: ' + money(total))]),
                el('button', { class: 'btn', type: 'button', text: 'continue shopping', onclick: closeModal })
            ]);
        });
        openModal(form);
        bindLive(pairs);
    }

    /* ---------- reviews ---------- */
    const SEED_REVIEWS = [
        { name: 'Anna', rating: 5, text: 'The roses arrived fresh and beautifully wrapped. My mum cried happy tears – thank you!', date: '2026-10-14' },
        { name: 'Somchai', rating: 5, text: 'Ordered the Garden Mix for our anniversary. Delivery was on time and the flowers lasted over a week.', date: '2026-11-02' },
        { name: 'Mei', rating: 4, text: 'Lovely tulips and friendly service. I would order again, just wish there were more colour choices.', date: '2026-11-20' }
    ];
    let reviews = store.get('flower.reviews', []);

    function renderReviews() {
        const all = [...reviews, ...SEED_REVIEWS];
        const avg = all.reduce((t, r) => t + r.rating, 0) / all.length;
        $('#review-summary').replaceChildren(
            el('strong', { text: avg.toFixed(1) }),
            document.createTextNode(` / 5  ·  ${all.length} reviews  `),
            el('span', { class: 'stars', html: starsHTML(Math.round(avg)) }));
        const grid = $('#review-grid');
        grid.replaceChildren();
        all.forEach(r => grid.append(el('article', { class: 'review-card' }, [
            el('i', { class: 'fas fa-quote-right quote' }),
            el('div', { class: 'who' }, [
                el('div', { class: 'avatar', text: r.name.trim().charAt(0) || '?' }),
                el('div', {}, [el('h3', { text: r.name }), el('div', { class: 'stars', html: starsHTML(r.rating) })])
            ]),
            el('p', { text: r.text }),
            el('span', { class: 'date', text: new Date(r.date + 'T00:00:00').toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) })
        ])));
    }

    const rvForm = $('#review-form');
    const rvPairs = [[$('#rv-name'), 'name'], [$('#rv-text'), 'text']];
    bindLive(rvPairs);
    rvForm.addEventListener('submit', e => {
        e.preventDefault();
        const nameOk = validate($('#rv-name'), 'name');
        const textOk = validate($('#rv-text'), 'text');
        const checked = $('input[name=rating]:checked', rvForm);
        $('.error[data-for="rating"]').textContent = checked ? '' : 'Please choose a star rating.';
        if (!nameOk) return $('#rv-name').focus();
        if (!checked) return $('#r5').focus();
        if (!textOk) return $('#rv-text').focus();
        reviews.unshift({ name: $('#rv-name').value.trim(), rating: +checked.value, text: $('#rv-text').value.trim(), date: new Date().toISOString().slice(0, 10) });
        reviews = reviews.slice(0, 30);
        store.set('flower.reviews', reviews);
        rvForm.reset();
        renderReviews();
        toast('Thanks for your review!');
        $('#review-grid').firstElementChild.scrollIntoView({ block: 'center' });
    });

    /* ---------- newsletter ---------- */
    $('#news-form').addEventListener('submit', e => {
        e.preventDefault();
        const input = $('#news-email'), status = $('#news-status');
        status.className = 'form-status';
        if (!validate(input, 'email')) { status.textContent = ''; return; }
        status.textContent = 'You are subscribed – welcome!';
        e.target.reset();
    });
    $('#news-email').addEventListener('input', () => { if ($('#news-email').getAttribute('aria-invalid') === 'true') validate($('#news-email'), 'email'); });

    /* ---------- navigation ---------- */
    const menuBtn = $('#menu-btn'), nav = $('#navbar');
    function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.classList.replace('fa-xmark', 'fa-bars'); }
    menuBtn.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open);
        menuBtn.classList.toggle('fa-bars', !open);
        menuBtn.classList.toggle('fa-xmark', open);
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('click', e => { if (nav.classList.contains('open') && !e.target.closest('header')) closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 768) closeMenu(); });

    // scroll spy + back-to-top
    const links = $$('#navbar a');
    const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const toTop = $('#to-top');
    function onScroll() {
        const y = window.scrollY + 140;
        let current = sections[0];
        sections.forEach(s => { if (s.offsetTop <= y) current = s; });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
        toTop.classList.toggle('show', window.scrollY > 500);
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- video ---------- */
    const video = $('#about-video'), vBtn = $('#video-toggle');
    function syncVideoBtn() {
        const playing = !video.paused;
        vBtn.classList.toggle('fa-pause', playing);
        vBtn.classList.toggle('fa-play', !playing);
        vBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    }
    vBtn.addEventListener('click', () => { if (video.paused) video.play().catch(() => {}); else video.pause(); });
    video.addEventListener('play', syncVideoBtn);
    video.addEventListener('pause', syncVideoBtn);
    // only play while visible (saves battery / data); respects a manual pause
    let manualPause = false;
    vBtn.addEventListener('click', () => { manualPause = video.paused; });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { if (!manualPause) video.play().catch(() => {}); }
            else if (!video.paused) video.pause();
        }, { threshold: .25 }).observe(video);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { video.removeAttribute('autoplay'); video.pause(); manualPause = true; }
    syncVideoBtn();

    /* ---------- init ---------- */
    $('#year').textContent = new Date().getFullYear();
    updateUserIcon();
    renderProducts();
    renderReviews();
    onScroll();
})();
