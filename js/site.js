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
/* The ZenChronos logo mark. currentColor = whatever text color it sits in;
   the small top dot uses --logo-hole so it matches the background behind it. */
const LOGO_SVG = `<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true"><rect x="56" y="28" width="6" height="8" rx="2" fill="currentColor"/><circle cx="32" cy="32" r="26.5" fill="none" stroke="currentColor" stroke-width="4"/><g stroke="currentColor" stroke-linecap="round"><line x1="32.00" y1="9.50" x2="32.00" y2="12.20" stroke-width="2.2"/><line x1="43.25" y1="12.51" x2="42.50" y2="13.81" stroke-width="1.3"/><line x1="51.49" y1="20.75" x2="50.19" y2="21.50" stroke-width="1.3"/><line x1="54.50" y1="32.00" x2="51.80" y2="32.00" stroke-width="2.2"/><line x1="51.49" y1="43.25" x2="50.19" y2="42.50" stroke-width="1.3"/><line x1="43.25" y1="51.49" x2="42.50" y2="50.19" stroke-width="1.3"/><line x1="32.00" y1="54.50" x2="32.00" y2="51.80" stroke-width="2.2"/><line x1="20.75" y1="51.49" x2="21.50" y2="50.19" stroke-width="1.3"/><line x1="12.51" y1="43.25" x2="13.81" y2="42.50" stroke-width="1.3"/><line x1="9.50" y1="32.00" x2="12.20" y2="32.00" stroke-width="2.2"/><line x1="12.51" y1="20.75" x2="13.81" y2="21.50" stroke-width="1.3"/><line x1="20.75" y1="12.51" x2="21.50" y2="13.81" stroke-width="1.3"/></g><path d="M32 15.5 A16.5 16.5 0 0 1 32 48.5 A8.25 8.25 0 0 1 32 32 A8.25 8.25 0 0 0 32 15.5 Z" fill="currentColor"/><circle cx="32" cy="32" r="16.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="32" cy="23.75" r="2.3" fill="currentColor"/><circle cx="32" cy="40.25" r="2.3" fill="var(--logo-hole, #1c1c1c)"/></svg>`;

function renderChrome() {
  const page = document.body.dataset.page; // e.g. <body data-page="compare">
  const link = (href, label, key) =>
    `<a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a>`;

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <nav class="nav" aria-label="Main">
        <!-- Logo: a watch face (bezel, hour ticks, crown) with a balance symbol in the middle:
             "Zen" (balance) + "Chronos" (time). Drawn in code so it stays sharp at any size. -->
        <a class="logo" href="index.html" aria-label="ZenChronos home">
          ${LOGO_SVG}
          <span>ZenChronos</span>
        </a>
        <div class="nav-main">
          ${link("products.html", "Products", "products")}
          ${link("subscriptions.html", "Subscriptions", "subscriptions")}
          ${link("support.html", "Support", "support")}
        </div>
        <!-- Cart and Account as icons. aria-label gives screen readers the words the icons replace. -->
        <div class="nav-side">
          <a class="icon-link" href="cart.html" aria-label="Cart"${page === "cart" ? ' aria-current="page"' : ""}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.3 11h10.3l2-8H6.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19.5" r="1.5" fill="currentColor"/><circle cx="16.5" cy="19.5" r="1.5" fill="currentColor"/></svg>
            <span class="cart-count">0</span>
          </a>
          <a class="icon-link" href="account.html" aria-label="Account"${page === "account" ? ' aria-current="page"' : ""}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </a>
        </div>
      </nav>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner">
        <div>
          <strong class="footer-logo">${LOGO_SVG}ZenChronos</strong>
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
        <p class="fine">Student project for IT 248 at Central Washington University. ZenChronos is a fictional company from the class data set; nothing here is for sale. Hero image and watch photos generated with ChatGPT.</p>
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
    // The icon has no visible word, so tell screen readers the count too
    el.closest("a")?.setAttribute("aria-label", count ? `Cart, ${count} item${count > 1 ? "s" : ""}` : "Cart");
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
   a chunky bezel, Infinity = round with a very thin bezel.
   Gradients give the case a metal shine and the glass a reflection.
   { bleed: true } makes the straps extra long so they run off the edges
   (used for the big hero watch). */
let svgCount = 0; // gives each picture's gradients a unique id
function watchSVG(watch, { time = "10:08", bleed = false } = {}) {
  const { shape, caseColor, strapColor, accent } = watch.look;
  const n = ++svgCount;
  const metal = `url(#metal-${n})`;
  const edge = isDark(caseColor) ? "#000" : "#6d6a62";
  let body = "", screen = "";

  if (shape === "slim") {
    // Infinity: round, with a very thin bezel (the data calls it "bezel-less")
    body = `
      <rect x="157" y="121" width="11" height="26" rx="4" fill="${metal}" stroke="${edge}"/>
      <circle cx="100" cy="134" r="61" fill="${metal}" stroke="${edge}" stroke-width="1.2"/>`;
    screen = `<circle cx="100" cy="134" r="56"/>`;
  } else if (shape === "rugged") {
    body = [[41, 102], [149, 102], [41, 146], [149, 146]]
      .map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="20" rx="3" fill="${metal}" stroke="${edge}"/>`).join("") + `
      <circle cx="100" cy="134" r="60" fill="${metal}" stroke="${edge}" stroke-width="1.2"/>
      <circle cx="100" cy="134" r="52" fill="none" stroke="#00000055" stroke-width="6" stroke-dasharray="3 7"/>`;
    screen = `<circle cx="100" cy="134" r="45"/>`;
  } else {
    body = `
      <rect x="154" y="125" width="9" height="18" rx="3" fill="${metal}" stroke="${edge}"/>
      <circle cx="100" cy="134" r="58" fill="${metal}" stroke="${edge}" stroke-width="1.2"/>`;
    screen = `<circle cx="100" cy="134" r="51"/>`;
  }

  const ring = shape === "rugged" ? 37 : 40;
  const top = bleed ? -420 : 0, len = bleed ? 516 : 96; // strap length
  return `
    <svg class="watch-svg" viewBox="0 0 200 268" ${bleed ? 'style="overflow:visible"' : ""} role="img" aria-label="Illustration of the ZenChronos ${watch.name}">
      <defs>
        <linearGradient id="metal-${n}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${shade(caseColor, 45)}"/>
          <stop offset=".45" stop-color="${caseColor}"/>
          <stop offset="1" stop-color="${shade(caseColor, -45)}"/>
        </linearGradient>
        <linearGradient id="strap-${n}" x1="0" x2="1">
          <stop offset="0" stop-color="${shade(strapColor, -30)}"/>
          <stop offset=".5" stop-color="${shade(strapColor, 12)}"/>
          <stop offset="1" stop-color="${shade(strapColor, -30)}"/>
        </linearGradient>
        <clipPath id="glass-${n}">${screen}</clipPath>
      </defs>
      <rect x="62" y="${top}" width="76" height="${len}" rx="14" fill="url(#strap-${n})"/>
      <rect x="62" y="172" width="76" height="${len}" rx="14" fill="url(#strap-${n})"/>
      ${body}
      <g fill="#0b0b0b">${screen}</g>
      <circle cx="100" cy="134" r="${ring}" fill="none" stroke="#ffffff14" stroke-width="5"/>
      <circle cx="100" cy="134" r="${ring}" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"
              stroke-dasharray="${(2 * Math.PI * ring * 0.68).toFixed(1)} 999" transform="rotate(-90 100 134)"/>
      <text x="100" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="21" font-weight="600" fill="#fff8dc">${time}</text>
      <text x="100" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" letter-spacing="1.5" fill="${accent}">${watch.model.toUpperCase()}</text>
      <!-- glass reflection -->
      <path d="M40 60 L140 60 L60 200 L40 200 Z" fill="#fff" opacity=".07" clip-path="url(#glass-${n})"/>
    </svg>`;
}
/* A watch's picture: the real photo at images/watches/<id>.jpg if there is one,
   otherwise the drawing. If the photo file is missing, onerror swaps the
   drawing in. */
function watchPic(w) {
  return `<img class="watch-photo" src="images/watches/${w.id}.jpg" alt="Photo of the ZenChronos ${w.name}"
    onerror="this.outerHTML = watchSVG(findWatch('${w.id}'))">`;
}

function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 110;
}
/* Lighten (+) or darken (-) a hex color */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = v => Math.max(0, Math.min(255, v + amt)).toString(16).padStart(2, "0");
  return "#" + c(n >> 16) + c((n >> 8) & 255) + c(n & 255);
}

/* Star rating text, e.g. "★★★★☆ 4.0". Base models have no reviews in the data. */
function stars(r) {
  if (r == null) return `<span class="stars muted-stars">No reviews yet</span>`;
  const full = Math.round(r);
  return `<span class="stars" aria-label="${r.toFixed(1)} out of 5 stars">${"★".repeat(full)}${"☆".repeat(5 - full)} <span>${r.toFixed(1)}</span></span>`;
}

document.addEventListener("DOMContentLoaded", renderChrome);
