/* ==========================================================================
   site.js: shared by every page
   --------------------------------------------------------------------------
   1. Header + footer: written once here and dropped into each page, so the
      nav (Logo, Products, Subscriptions, Support ... Cart, Account) matches
      the wireframes everywhere and only has to be edited in one place.
   2. Cart: stored in the browser's localStorage, so it survives page changes.
   3. watchSVG(): draws a watch picture from its data (no image files needed).
   ========================================================================== */

/* ---------- 1. Header and footer ---------- */
function renderChrome() {
  const page = document.body.dataset.page; // e.g. <body data-page="compare">
  const link = (href, label, key) =>
    `<a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a>`;

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <nav class="nav" aria-label="Main">
        <a class="logo" href="index.html" aria-label="ZenChronos home">
          <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="66 10" stroke-linecap="round" transform="rotate(-60 16 16)"/><path d="M16 9v7l4 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
          <span>ZenChronos</span>
        </a>
        <div class="nav-main">
          ${link("products.html", "Products", "products")}
          ${link("subscriptions.html", "Subscriptions", "subscriptions")}
          ${link("support.html", "Support", "support")}
        </div>
        <div class="nav-side">
          <a href="cart.html"${page === "cart" ? ' aria-current="page"' : ""}>Cart <span class="cart-count" aria-label="items in cart">0</span></a>
          ${link("account.html", "Account", "account")}
        </div>
      </nav>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner">
        <div>
          <strong>ZenChronos</strong>
          <p>Timeless Innovation, Seamless Connection.</p>
        </div>
        <div class="footer-links">
          <a href="products.html">Products</a>
          <a href="compare.html">Compare watches</a>
          <a href="quiz.html">Watch finder quiz</a>
          <a href="subscriptions.html">Subscriptions</a>
          <a href="deals.html">Deals and bundles</a>
          <a href="support.html">Support</a>
        </div>
        <p class="fine">Student project for IT 248 at Central Washington University. ZenChronos is a fictional company from the class data set; nothing here is for sale.</p>
      </div>`;
  }
  updateCartCount();
}

/* ---------- 2. Cart (localStorage) ---------- */
const CART_KEY = "zenchronos-cart";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
/* item = { id, kind: "watch" | "plan" | "accessory", option?: "Brown" } */
function addToCart(item) {
  const cart = getCart();
  // A watch only has one plan, so adding a plan replaces any earlier plan.
  if (item.kind === "plan") {
    const i = cart.findIndex(c => c.kind === "plan");
    if (i > -1) cart.splice(i, 1);
  }
  const same = cart.find(c => c.id === item.id && c.option === item.option);
  if (same && item.kind !== "plan") same.qty += 1;
  else cart.push({ ...item, qty: 1 });
  saveCart(cart);
}
function updateCartCount() {
  const count = getCart().reduce((n, c) => n + c.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = count;
    el.hidden = count === 0;
  });
}

/* Small pop-up message after "Add to cart" */
function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status"); // screen readers announce it
    document.body.appendChild(el);
  }
  el.innerHTML = message;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- 3. Watch pictures ----------
   Draws a watch as SVG using the colors in data.js. Three shapes match the
   three product lines: Element = classic round, Pulse = rugged round with
   a chunky bezel, Infinity = bezel-less rounded square. */
function watchSVG(watch, { time = "10:08" } = {}) {
  const { shape, caseColor, strapColor, accent } = watch.look;
  const dark = isDark(caseColor);
  const edge = dark ? "#000" : "#8c8f94";
  let body = "";

  if (shape === "square") {
    body = `
      <rect x="44" y="70" width="112" height="128" rx="34" fill="${caseColor}" stroke="${edge}" stroke-width="1.5"/>
      <rect x="152" y="112" width="9" height="26" rx="4" fill="${caseColor}" stroke="${edge}"/>
      <rect x="52" y="78" width="96" height="112" rx="27" fill="#0d1110"/>`;
  } else if (shape === "rugged") {
    body = `
      <rect x="41" y="102" width="10" height="20" rx="3" fill="${caseColor}" stroke="${edge}"/>
      <rect x="149" y="102" width="10" height="20" rx="3" fill="${caseColor}" stroke="${edge}"/>
      <rect x="41" y="146" width="10" height="20" rx="3" fill="${caseColor}" stroke="${edge}"/>
      <rect x="149" y="146" width="10" height="20" rx="3" fill="${caseColor}" stroke="${edge}"/>
      <circle cx="100" cy="134" r="60" fill="${caseColor}" stroke="${edge}" stroke-width="1.5"/>
      <circle cx="100" cy="134" r="52" fill="none" stroke="${dark ? "#45484d" : "#6f7378"}" stroke-width="6" stroke-dasharray="3 7"/>
      <circle cx="100" cy="134" r="45" fill="#0d1110"/>`;
  } else {
    body = `
      <circle cx="100" cy="134" r="58" fill="${caseColor}" stroke="${edge}" stroke-width="1.5"/>
      <rect x="154" y="125" width="9" height="18" rx="3" fill="${caseColor}" stroke="${edge}"/>
      <circle cx="100" cy="134" r="51" fill="#0d1110"/>`;
  }

  const ring = shape === "rugged" ? 37 : 40;
  return `
    <svg class="watch-svg" viewBox="0 0 200 268" role="img" aria-label="Illustration of the ZenChronos ${watch.name}">
      <rect x="62" y="0" width="76" height="96" rx="14" fill="${strapColor}"/>
      <rect x="62" y="172" width="76" height="96" rx="14" fill="${strapColor}"/>
      <rect x="62" y="0" width="76" height="268" rx="14" fill="url(#shade-${watch.id})" opacity=".25"/>
      <defs><linearGradient id="shade-${watch.id}" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
      ${body}
      <circle cx="100" cy="134" r="${ring}" fill="none" stroke="#ffffff14" stroke-width="5"/>
      <circle cx="100" cy="134" r="${ring}" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"
              stroke-dasharray="${(2 * Math.PI * ring * 0.68).toFixed(1)} 999" transform="rotate(-90 100 134)"/>
      <text x="100" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="21" font-weight="600" fill="#f2efe8">${time}</text>
      <text x="100" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" letter-spacing="1.5" fill="${accent}">${watch.model.toUpperCase()}</text>
    </svg>`;
}
function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 110;
}

/* Star rating text, e.g. "★★★★☆ 4.0" */
function stars(r) {
  const full = Math.round(r);
  return `<span class="stars" aria-label="${r.toFixed(1)} out of 5 stars">${"★".repeat(full)}${"☆".repeat(5 - full)} <span>${r.toFixed(1)}</span></span>`;
}

document.addEventListener("DOMContentLoaded", renderChrome);
