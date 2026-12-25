(() => {
  const WHATSAPP = window.TM_WHATSAPP || "201092752793";
  const products = window.TM_PRODUCTS || [];
  const categories = window.TM_CATEGORIES || [];
  const money = (v) => v == null ? "اسأل عن السعر" : Number(v).toLocaleString("ar-EG") + " ج.م";
  const conditionLabel = (c) => c === "used" ? "مستعمل" : c === "refurbished" ? "مجدد" : "جديد";
  const waLink = (name) => {
    const msg = encodeURIComponent(`استفسار عن ${name} — أرجو تأكيد السعر والتوافر من Tech Market.`);
    return `https://wa.me/${WHATSAPP}?text=${msg}`;
  };
  function productCard(p) {
    const available = Number(p.stock) > 0 && Number(p.price_egp) > 0;
    const badge = p.condition === "used" ? `<span class="badge used">مستعمل</span>` : `<span class="badge new">جديد</span>`;
    return `<article class="product" data-category="${p.category}" data-name="${p.name_ar}">
      <div class="photo">${badge}<span style="font-size:64px">${p.icon || "📦"}</span></div>
      <div class="product-info"><small>${p.category_label || ""} · ${p.brand || ""}</small><h3>${p.name_ar}</h3>
      <p class="desc">${p.description || ""}</p><p class="muted" style="font-size:12px;color:var(--muted)">${[p.model, conditionLabel(p.condition), p.warranty].filter(Boolean).join(" · ")}</p>
      <strong class="price">${money(p.price_egp)}</strong><p class="stock ${available ? "ok" : "out"}">${available ? `متاح · ${p.stock} قطعة` : "غير متوفر حاليًا"}</p>
      <div class="product-actions"><a class="btn wa sm" href="${waLink(p.name_ar)}" target="_blank" rel="noopener">استفسر واتساب</a></div></div></article>`;
  }
  function renderProducts(list, containerId) {
    const el = document.getElementById(containerId); if (!el) return;
    if (!list.length) { el.innerHTML = `<div class="empty">لا توجد منتجات مطابقة للبحث حاليًا.</div>`; return; }
    el.innerHTML = list.map(productCard).join("");
  }
  function renderCategories(containerId) {
    const el = document.getElementById(containerId); if (!el) return;
    el.innerHTML = categories.map(c => `<a class="cat" href="./catalog.html?cat=${c.slug}"><span class="cat-icon">${c.icon}</span><b>${c.label}</b><small>${c.desc}</small></a>`).join("");
  }
  function initCatalog() {
    const grid = document.getElementById("products"), search = document.getElementById("search"), catSelect = document.getElementById("categoryFilter"), countEl = document.getElementById("count");
    if (!grid) return;
    if (catSelect) catSelect.innerHTML = `<option value="">كل الأقسام</option>` + categories.map(c => `<option value="${c.slug}">${c.label}</option>`).join("");
    const params = new URLSearchParams(location.search), initialCat = params.get("cat") || "";
    if (catSelect && initialCat) catSelect.value = initialCat;
    function applyFilters() {
      const q = (search?.value || "").trim().toLowerCase(), cat = catSelect?.value || ""; let list = products.slice();
      if (cat) list = list.filter(p => p.category === cat);
      if (q) list = list.filter(p => p.name_ar.toLowerCase().includes(q) || (p.brand || "").toLowerCase().includes(q) || (p.model || "").toLowerCase().includes(q) || (p.description || "").toLowerCase().includes(q));
      if (countEl) countEl.textContent = list.length + " منتج"; renderProducts(list, "products");
    }
    search?.addEventListener("input", applyFilters); catSelect?.addEventListener("change", applyFilters); applyFilters();
  }
  function initCategoryPage() {
    const slug = document.body.dataset.category; if (!slug) return;
    const list = products.filter(p => p.category === slug), countEl = document.getElementById("count");
    if (countEl) countEl.textContent = list.length + " منتج"; renderProducts(list, "products");
  }
  const yearEl = document.getElementById("year"); if (yearEl) yearEl.textContent = new Date().getFullYear();
  if (document.getElementById("products") && document.getElementById("search")) initCatalog();
  else if (document.body.dataset.category) initCategoryPage();
  if (document.getElementById("categories")) renderCategories("categories");
  if (!document.querySelector(".fab-wa")) {
    const fab = document.createElement("a"); fab.className = "fab-wa";
    fab.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("مرحباً، أريد الاستفسار عن المنتجات في Tech Market")}`;
    fab.target = "_blank"; fab.rel = "noopener"; fab.title = "تواصل واتساب"; fab.innerHTML = "💬"; document.body.appendChild(fab);
  }
})();