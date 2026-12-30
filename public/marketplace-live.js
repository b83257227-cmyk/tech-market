(() => {
  const SUPABASE_URL = "https://gfvskfxenniquzawvpjs.supabase.co";
  const SUPABASE_KEY = "sb_publishable_tIsq3DtUjRLjJfxcdRFfdQ_Px0IE7m";
  const host = document.getElementById("liveProducts");
  if (!host || !window.supabase) return;
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const money = value => value == null ? "اسأل عن السعر" : Number(value).toLocaleString("ar-EG") + " ج.م";
  const safeImage = value => {
    if (typeof value !== "string") return "";
    try { const url = new URL(value); return url.protocol === "https:" ? url.href : ""; }
    catch { return ""; }
  };
  async function load() {
    const status = document.getElementById("liveProductsStatus");
    status.textContent = "جارٍ تحميل المنتجات المنشورة من كتالوج Tech Market...";
    const { data, error } = await client.from("products")
      .select("id,name_ar,description,brand,model,price_egp,stock_quantity,image_urls,categories(name_ar)")
      .eq("is_active", true).eq("is_demo", false)
      .order("created_at", { ascending: false }).limit(8);
    if (error) {
      status.textContent = "تعذر تحميل الكتالوج الحي حاليًا. يمكنك فتح المتجر لعرض المنتجات.";
      return;
    }
    host.replaceChildren();
    if (!data || data.length === 0) {
      status.textContent = "لا توجد منتجات منشورة حاليًا. ستظهر هنا تلقائيًا بعد اعتماد المنتجات.";
      return;
    }
    status.textContent = "منتجات منشورة من قاعدة بيانات Tech Market · " + data.length + " عناصر";
    for (const product of data) {
      const card = document.createElement("a");
      card.className = "tm-card";
      card.href = "product.html?id=" + encodeURIComponent(product.id);
      const art = document.createElement("div");
      art.className = "tm-cardart";
      const image = safeImage(Array.isArray(product.image_urls) ? product.image_urls[0] : "");
      if (image) {
        const img = document.createElement("img");
        img.src = image; img.alt = product.name_ar || "منتج Tech Market";
        img.loading = "lazy"; img.style.cssText = "width:100%;height:100%;object-fit:contain;background:#fff;border-radius:14px";
        art.append(img);
      } else { art.textContent = "🛍️"; }
      const title = document.createElement("h3"); title.textContent = product.name_ar || "منتج";
      const category = document.createElement("p"); category.className = "tm-muted"; category.textContent = product.categories?.name_ar || "من كتالوج Tech Market";
      const price = document.createElement("strong"); price.className = "tm-price"; price.textContent = money(product.price_egp);
      const stock = document.createElement("p"); stock.className = "tm-muted"; stock.textContent = Number(product.stock_quantity || 0) > 0 ? "المخزون المسجل: " + Number(product.stock_quantity).toLocaleString("ar-EG") : "غير متوفر بالمخزون المسجل";
      card.append(art, title, category, price, stock);
      host.append(card);
    }
  }
  load();
})();