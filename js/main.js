// The Becoming Co. — prototype behaviour (no backend, no real data)
(function () {
  const page = document.body.dataset.page || "";
  const params = new URLSearchParams(location.search);

  // Remember creator referral (?ref=creatorname) for the whole visit
  if (params.get("ref")) sessionStorageSafe("ref", params.get("ref"));
  const ref = sessionStorageSafe("ref");
  // Remember panel bonus visitors (?src=panel) — users invited from the survey community
  if (params.get("src") === "panel") sessionStorageSafe("src", "panel");
  const fromPanel = sessionStorageSafe("src") === "panel";

  // ---------- shared header & footer ----------
  const links = [
    ["index.html", "Home", "home"],
    ["journal.html", "Journal", "journal"],
    ["free-planner.html", "Free planner", "free"],
    ["shop.html", "Shop", "shop"],
    ["partners.html", "For creators", "partners"],
    ["instagram.html", "Instagram", "instagram"],
  ];
  const header = document.createElement("div");
  header.innerHTML = `
    <div class="demo-bar">Prototype for the Opinodo Build Challenge · demo only, no real payments or data</div>
    <header class="site"><div class="wrap">
      <a class="logo" href="index.html">The <em>Becoming</em> Co.</a>
      <button class="menu-btn" aria-label="Menu">Menu</button>
      <nav class="main">${links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? "active" : ""}">${t}</a>`).join("")}</nav>
    </div></header>`;
  document.body.prepend(header);
  header.querySelector(".menu-btn").addEventListener("click", () => header.querySelector("nav.main").classList.toggle("open"));

  const footer = document.createElement("footer");
  footer.className = "site";
  footer.innerHTML = `<div class="wrap">
      <div><h4>The <em>Becoming</em> Co.</h4><p>Become who you choose to be. Planners, habit trackers and small daily systems for the person you're becoming.</p>
      <p style="margin-top:12px">@thebecomingcoproject · Instagram · Pinterest</p></div>
      <div><h4>Explore</h4>${links.slice(1).map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
      <div><h4>Company</h4><a href="#">About</a><a href="#">Privacy policy</a><a href="#">Terms & refunds</a><a href="#">Contact</a></div>
    </div>
    <div class="wrap" style="display:block;margin-top:28px;font-size:12px">© 2026 The Becoming Co. · Prototype. Ad slots, checkout and sign-ups are placeholders.</div>`;
  document.body.append(footer);

  // ---------- toast ----------
  const toast = document.createElement("div");
  toast.className = "toast";
  document.body.append(toast);
  window.showToast = (msg) => { toast.textContent = msg; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2600); };

  // ---------- free planner sign-up ----------
  const signup = document.querySelector("#signup");
  if (signup) {
    if (fromPanel) document.querySelector(".bonus").style.display = "block";
    signup.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = signup.querySelector("select").value;
      location.href = "thank-you.html?lang=" + encodeURIComponent(lang);
    });
  }
  const ty = document.querySelector("#ty-bonus");
  if (ty && fromPanel) ty.style.display = "block";

  // ---------- product options & referral badge ----------
  const opts = document.querySelectorAll(".option");
  opts.forEach((o) => o.addEventListener("click", () => {
    opts.forEach((x) => x.classList.remove("sel"));
    o.classList.add("sel");
    const buy = document.querySelector("#buy");
    if (buy) buy.href = "checkout.html?item=" + o.dataset.item;
  }));
  document.querySelectorAll(".ref-badge").forEach((b) => {
    if (ref) { b.style.display = "block"; b.querySelector("b").textContent = "@" + ref; }
  });

  // ---------- checkout (mock) ----------
  const items = {
    planner: { name: "The Habit & Budget Planner", price: 37 },
    bundle: { name: "The Becoming System (bundle)", price: 47 },
  };
  const co = document.querySelector("#checkout");
  if (co) {
    const it = items[params.get("item")] || items.planner;
    document.querySelectorAll("[data-item-name]").forEach((el) => (el.textContent = it.name));
    document.querySelectorAll("[data-item-price]").forEach((el) => (el.textContent = "$" + it.price.toFixed(2)));
    const refLine = document.querySelector("#ref-line");
    if (ref && refLine) {
      refLine.style.display = "flex";
      refLine.querySelector("span").textContent = "Referred by @" + ref + " · creator share 50%";
    }
    co.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Demo only: in production the merchant-of-record checkout handles payment.");
      setTimeout(() => (location.href = "thank-you.html?purchase=1"), 1400);
    });
  }
  if (params.get("purchase") && document.querySelector("#ty-title")) {
    document.querySelector("#ty-title").innerHTML = "Thank you, your <em>planner</em> is on its way.";
    document.querySelector("#ty-text").textContent = "We've sent your download link and receipt by email. Start with the Week 1 pages tonight.";
  }

  // ---------- creator earnings calculator ----------
  const calc = document.querySelector("#calc");
  if (calc) {
    const f = calc.querySelector("#followers"), c = calc.querySelector("#conv"), p = calc.querySelector("#price");
    const upd = () => {
      const sales = Math.round(+f.value * (+c.value / 100));
      const price = +p.value;
      const net = price - (price * 0.05 + 0.5); // approx. platform fee 5% + $0.50
      const creator = sales * net * 0.5;
      calc.querySelector("#fv").textContent = (+f.value).toLocaleString("en-US");
      calc.querySelector("#cv").textContent = (+c.value).toFixed(1) + "%";
      calc.querySelector("#pv").textContent = "$" + price;
      calc.querySelector("#sales").textContent = sales.toLocaleString("en-US");
      calc.querySelector(".out").textContent = "$" + Math.round(creator).toLocaleString("en-US");
    };
    [f, c, p].forEach((i) => i.addEventListener("input", upd));
    upd();
  }
  const apply = document.querySelector("#apply-form");
  if (apply) apply.addEventListener("submit", (e) => {
    e.preventDefault();
    const h = apply.querySelector("#handle").value.replace("@", "").trim() || "yourname";
    document.querySelector("#apply-done").style.display = "block";
    document.querySelector("#apply-link").textContent = location.origin + location.pathname.replace("partners.html", "") + "shop.html?ref=" + h;
    document.querySelector("#apply-link").href = "shop.html?ref=" + h;
  });

  // ---------- instagram captions ----------
  document.querySelectorAll(".ig-tile").forEach((t) => t.addEventListener("click", () => {
    const box = document.querySelector(".ig-caption");
    box.style.display = "block";
    box.innerHTML = t.querySelector("template").innerHTML;
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }));

  function sessionStorageSafe(k, v) {
    try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; }
  }
})();
