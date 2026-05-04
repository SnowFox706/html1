class LEDQuoteWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.state = { quantities: {}, days: 1, addons: new Set() };
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  render() {
    const PRODUCTS = [
      { id: 'mobile-wall', name: 'Mobile LED video poster', price: 400, unit: 'poster' },
      { id: 'hd-wall', name: 'HD video wall (P1.8)', price: 1200, unit: 'panel set' },
      { id: 'display-bar', name: 'LED display bar', price: 350, unit: 'bar' },
      { id: 'dj-booth', name: 'LED DJ booth', price: 800, unit: 'booth' },
      { id: 'sphere', name: 'LED sphere', price: 950, unit: 'sphere' },
      { id: 'columns', name: 'LED columns (pair)', price: 500, unit: 'pair' },
      { id: 'gogo-box', name: 'LED GoGo box', price: 300, unit: 'box' },
      { id: 'hedge-wall', name: 'Floral hedge LED wall', price: 550, unit: 'panel' },
      { id: 'trade-booth', name: 'Trade show booth', price: 2500, unit: 'booth' },
      { id: 'champagne-tower', name: 'Champagne video tower', price: 700, unit: 'tower' },
    ];

    const ADDONS = [
      { id: 'delivery', name: 'Delivery & setup', price: 300 },
      { id: 'content', name: 'Content creation', price: 500 },
      { id: 'operator', name: 'On-site operator', price: 400 },
      { id: 'support', name: '24/7 tech support', price: 200 },
    ];

    const MULTI_DAY_DISCOUNT = { 2: 0.10, 3: 0.15, 4: 0.18, 5: 0.20, 6: 0.22, 7: 0.25 };

    this.PRODUCTS = PRODUCTS;
    this.ADDONS = ADDONS;
    this.MULTI_DAY_DISCOUNT = MULTI_DAY_DISCOUNT;

    const styles = `
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :host {
          --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          --color-text-primary: #1a1a1a;
          --color-text-secondary: #666;
          --color-text-tertiary: #999;
          --color-background-primary: #fff;
          --color-background-secondary: #f8f8f8;
          --color-background-tertiary: #f0f0f0;
          --color-border-secondary: #ddd;
          --color-border-tertiary: #eee;
          --border-radius-lg: 8px;
          --border-radius-md: 4px;
          --color-text-success: #27500A;
        }
        .wrap { padding: 1rem 0 2rem; font-family: var(--font-sans); }
        .step-label { font-size: 11px; font-weight: 500; color: var(--color-text-secondary); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 8px; }
        .section-title { font-size: 18px; font-weight: 500; color: var(--color-text-primary); margin-bottom: 4px; }
        .section-sub { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 16px; }
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; margin-bottom: 24px; }
        .prod-card { border: 0.5px solid var(--color-border-tertiary); border-radius: var(--border-radius-lg); padding: 12px 14px; cursor: pointer; background: var(--color-background-primary); transition: border-color 0.15s; user-select: none; }
        .prod-card:hover { border-color: var(--color-border-secondary); }
        .prod-card.selected { border: 1.5px solid #3B6D11; background: #EAF3DE; }
        .prod-card.selected .prod-name { color: #27500A; }
        .prod-card.selected .prod-price { color: #3B6D11; }
        .prod-name { font-size: 13px; font-weight: 500; color: var(--color-text-primary); margin-bottom: 2px; }
        .prod-price { font-size: 12px; color: var(--color-text-secondary); }
        .prod-qty-row { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
        .qty-btn { width: 26px; height: 26px; border-radius: var(--border-radius-md); border: 0.5px solid var(--color-border-secondary); background: var(--color-background-secondary); color: var(--color-text-primary); font-size: 15px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-weight: 500; }
        .qty-btn:hover { background: var(--color-background-tertiary); }
        .qty-val { font-size: 14px; font-weight: 500; color: var(--color-text-primary); min-width: 16px; text-align: center; }
        .divider { height: 0.5px; background: var(--color-border-tertiary); margin: 20px 0; }
        .days-row { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
        .days-row label { font-size: 13px; color: var(--color-text-secondary); white-space: nowrap; }
        .days-row input[type=range] { flex: 1; }
        .days-val { font-size: 15px; font-weight: 500; color: var(--color-text-primary); min-width: 60px; }
        .addons-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
        .addon-pill { border: 0.5px solid var(--color-border-tertiary); border-radius: 99px; padding: 5px 14px; font-size: 12px; cursor: pointer; color: var(--color-text-secondary); background: var(--color-background-primary); }
        .addon-pill:hover { border-color: var(--color-border-secondary); }
        .addon-pill.active { border: 1.5px solid #185FA5; background: #E6F1FB; color: #0C447C; }
        .quote-box { background: var(--color-background-secondary); border-radius: var(--border-radius-lg); padding: 20px; }
        .line-items { margin-bottom: 16px; }
        .line { display: flex; justify-content: space-between; align-items: baseline; padding: 5px 0; border-bottom: 0.5px solid var(--color-border-tertiary); }
        .line:last-child { border-bottom: none; }
        .line-name { font-size: 13px; color: var(--color-text-secondary); }
        .line-amt { font-size: 13px; font-weight: 500; color: var(--color-text-primary); }
        .total-row { display: flex; justify-content: space-between; align-items: baseline; padding-top: 14px; border-top: 1px solid var(--color-border-secondary); margin-top: 8px; }
        .total-label { font-size: 14px; font-weight: 500; color: var(--color-text-primary); }
        .total-amt { font-size: 26px; font-weight: 500; color: var(--color-text-primary); }
        .savings-badge { font-size: 11px; background: #EAF3DE; color: #27500A; border-radius: 99px; padding: 2px 10px; margin-left: 8px; }
        .empty-state { font-size: 13px; color: var(--color-text-tertiary); padding: 8px 0; }
        .cta-row { display: flex; gap: 8px; margin-top: 16px; flex-wrap: wrap; }
        .btn-get-quote { background: #3B6D11; color: #EAF3DE; border: none; border-radius: var(--border-radius-md); padding: 10px 20px; font-size: 13px; font-weight: 500; cursor: pointer; }
        .btn-get-quote:hover { background: #27500A; }
        .btn-secondary { background: transparent; border: 0.5px solid var(--color-border-secondary); border-radius: var(--border-radius-md); padding: 10px 20px; font-size: 13px; color: var(--color-text-primary); cursor: pointer; }
        .btn-secondary:hover { background: var(--color-background-secondary); }
        .note { font-size: 11px; color: var(--color-text-tertiary); margin-top: 10px; }
      </style>
    `;

    const html = `
      <div class="wrap">
        <div class="step-label">Step 1 — Choose products</div>
        <div class="section-sub">Select items and adjust quantities. Prices are per unit per day.</div>
        <div class="products-grid" id="products-grid"></div>

        <div class="divider"></div>

        <div class="step-label">Step 2 — Event duration</div>
        <div class="days-row">
          <label>Number of days</label>
          <input type="range" min="1" max="7" step="1" value="1" id="days-slider">
          <span class="days-val" id="days-out">1 day</span>
        </div>

        <div class="step-label">Step 3 — Add-on services</div>
        <div class="addons-row" id="addons-row"></div>

        <div class="divider"></div>

        <div class="step-label">Your instant quote</div>
        <div class="quote-box">
          <div class="line-items" id="line-items"><div class="empty-state">Select products above to see your quote</div></div>
          <div id="totals-area"></div>
          <div class="cta-row" id="cta-row" style="display:none">
            <button class="btn-get-quote" id="btn-book">Book this quote ↗</button>
            <button class="btn-secondary" id="btn-customize">Customize further ↗</button>
          </div>
          <div class="note" id="quote-note"></div>
        </div>
      </div>
    `;

    this.shadowRoot.innerHTML = styles + html;
  }

  setupEventListeners() {
    const shadow = this.shadowRoot;

    // Days slider
    shadow.getElementById('days-slider').addEventListener('input', (e) => {
      this.state.days = parseInt(e.target.value);
      shadow.getElementById('days-out').textContent = this.state.days + (this.state.days === 1 ? ' day' : ' days');
      this.updateQuote();
    });

    this.buildGrid();
    this.buildAddons();
    this.updateQuote();
  }

  fmt(n) { 
    return '$' + Math.round(n).toLocaleString(); 
  }

  buildGrid() {
    const shadow = this.shadowRoot;
    const grid = shadow.getElementById('products-grid');
    grid.innerHTML = '';

    this.PRODUCTS.forEach(p => {
      const qty = this.state.quantities[p.id] || 0;
      const sel = qty > 0;
      const card = document.createElement('div');
      card.className = 'prod-card' + (sel ? ' selected' : '');
      card.innerHTML = `
        <div class="prod-name">${p.name}</div>
        <div class="prod-price">${this.fmt(p.price)} / ${p.unit} / day</div>
        ${sel ? `<div class="prod-qty-row">
          <button class="qty-btn" data-id="${p.id}" data-dir="-1">-</button>
          <span class="qty-val">${qty}</span>
          <button class="qty-btn" data-id="${p.id}" data-dir="1">+</button>
        </div>` : ''}
      `;

      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('qty-btn')) {
          const id = e.target.dataset.id;
          const dir = parseInt(e.target.dataset.dir);
          this.state.quantities[id] = Math.max(0, (this.state.quantities[id] || 0) + dir);
          this.buildGrid();
          this.updateQuote();
          return;
        }
        if (!sel) {
          this.state.quantities[p.id] = 1;
          this.buildGrid();
          this.updateQuote();
        }
      });

      grid.appendChild(card);
    });
  }

  buildAddons() {
    const shadow = this.shadowRoot;
    const row = shadow.getElementById('addons-row');
    row.innerHTML = '';

    this.ADDONS.forEach(a => {
      const pill = document.createElement('div');
      pill.className = 'addon-pill' + (this.state.addons.has(a.id) ? ' active' : '');
      pill.textContent = `${a.name} (+${this.fmt(a.price)})`;
      pill.onclick = () => {
        this.state.addons.has(a.id) ? this.state.addons.delete(a.id) : this.state.addons.add(a.id);
        this.buildAddons();
        this.updateQuote();
      };
      row.appendChild(pill);
    });
  }

  getQuoteSummary() {
    const prods = this.PRODUCTS.filter(p => (this.state.quantities[p.id] || 0) > 0)
      .map(p => `${this.state.quantities[p.id]}x ${p.name} ($${p.price}/day)`).join(', ');
    const addons = this.ADDONS.filter(a => this.state.addons.has(a.id)).map(a => a.name).join(', ');
    const discount = this.MULTI_DAY_DISCOUNT[this.state.days] || 0;
    const productSub = this.PRODUCTS.reduce((sum, p) => sum + (this.state.quantities[p.id] || 0) * p.price * this.state.days, 0);
    const addonSub = this.ADDONS.filter(a => this.state.addons.has(a.id)).reduce((s, a) => s + a.price, 0);
    const total = Math.round(productSub * (1 - discount) + addonSub);
    return `Products: ${prods || 'none'}. Add-ons: ${addons || 'none'}. Days: ${this.state.days}. ${discount > 0 ? 'Multi-day discount: ' + Math.round(discount*100) + '%. ' : ''}Estimated total: $${total.toLocaleString()}.`;
  }

  updateQuote() {
    const shadow = this.shadowRoot;
    const lineEl = shadow.getElementById('line-items');
    const totalsEl = shadow.getElementById('totals-area');
    const ctaRow = shadow.getElementById('cta-row');
    const noteEl = shadow.getElementById('quote-note');

    const selectedProds = this.PRODUCTS.filter(p => (this.state.quantities[p.id] || 0) > 0);
    const selectedAddons = this.ADDONS.filter(a => this.state.addons.has(a.id));

    if (selectedProds.length === 0 && selectedAddons.length === 0) {
      lineEl.innerHTML = '<div class="empty-state">Select products above to see your quote</div>';
      totalsEl.innerHTML = '';
      ctaRow.style.display = 'none';
      noteEl.textContent = '';
      return;
    }

    const discount = this.MULTI_DAY_DISCOUNT[this.state.days] || 0;
    let productSubtotal = 0;
    let lines = '';

    selectedProds.forEach(p => {
      const qty = this.state.quantities[p.id];
      const lineTotal = p.price * qty * this.state.days;
      productSubtotal += lineTotal;
      lines += `<div class="line"><span class="line-name">${p.name} × ${qty} × ${this.state.days} day${this.state.days > 1 ? 's' : ''}</span><span class="line-amt">${this.fmt(lineTotal)}</span></div>`;
    });

    const discountAmt = Math.round(productSubtotal * discount);
    const discountedProducts = productSubtotal - discountAmt;

    let addonTotal = 0;
    selectedAddons.forEach(a => {
      addonTotal += a.price;
      lines += `<div class="line"><span class="line-name">${a.name}</span><span class="line-amt">${this.fmt(a.price)}</span></div>`;
    });

    const grandTotal = discountedProducts + addonTotal;

    lineEl.innerHTML = lines;

    let totalsHTML = '';
    if (discount > 0) {
      totalsHTML += `<div class="line" style="padding-top:10px"><span class="line-name" style="color:var(--color-text-success)">Multi-day discount (${Math.round(discount * 100)}%)</span><span class="line-amt" style="color:var(--color-text-success)">-${this.fmt(discountAmt)}</span></div>`;
    }
    totalsHTML += `<div class="total-row"><span class="total-label">Estimated total${discount > 0 ? '<span class="savings-badge">You save ' + this.fmt(discountAmt) + '</span>' : ''}</span><span class="total-amt">${this.fmt(grandTotal)}</span></div>`;
    totalsEl.innerHTML = totalsHTML;

    ctaRow.style.display = 'flex';
    noteEl.textContent = 'Estimate only — final pricing confirmed after consultation. $300 flat delivery included in most packages.';

    // Setup CTA buttons
    shadow.getElementById('btn-book').onclick = () => {
      this.dispatchEvent(new CustomEvent('book-quote', { detail: { summary: this.getQuoteSummary() } }));
    };
    shadow.getElementById('btn-customize').onclick = () => {
      this.dispatchEvent(new CustomEvent('customize-quote', { detail: { summary: this.getQuoteSummary() } }));
    };
  }
}

customElements.define('led-quote-widget', LEDQuoteWidget);
