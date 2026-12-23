(() => {
 const SUPABASE_URL="https://gfvskfxenniquzawvpjs.supabase.co";
 const SUPABASE_KEY="sb_publishable_tIsq3DtUjRLjJfxcdRFfdQ_Px0IE7mG";
 const slug=document.body.dataset.category;
 const label=document.body.dataset.label||"منتجات القسم";
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const money=v=>v==null?"اسأل عن السعر":Number(v).toLocaleString("ar-EG")+" ج.م";
 async function load(){
  $("sectionTitle").textContent=label;
  $("crumb").textContent=label;
  try{
   const client=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
   const {data,error}=await client.from("products").select("id,name_ar,description,brand,model,condition,price_egp,stock_quantity,image_urls,warranty_text,categories(slug)").eq("is_active",true).eq("is_demo",false).order("created_at",{ascending:false});
   if(error)throw error;
   const rows=(data||[]).filter(p=>(p.categories&&p.categories.slug)===slug);
   $("count").textContent=rows.length+" منتج";
   if(!rows.length){$("products").innerHTML='<div class="empty">لا توجد منتجات منشورة في هذا القسم حاليًا. سيتم عرض المنتجات عند إضافتها واعتمادها من الإدارة.</div>';return;}
   $("products").innerHTML=rows.map(p=>{
    const stock=Number(p.stock_quantity||0),available=stock>0&&Number(p.price_egp)>0;
    const image=Array.isArray(p.image_urls)?p.image_urls[0]:"";
    const details=[p.brand,p.model,p.condition==="used"?"مستعمل":p.condition==="refurbished"?"مجدد":"جديد",p.warranty_text].filter(Boolean).join(" · ");
    const msg=encodeURIComponent("استفسار عن "+p.name_ar+" — أرجو تأكيد السعر والتوافر.");
    return '<article class="product"><div class="photo">'+(image?'<img src="'+esc(image)+'" alt="'+esc(p.name_ar)+'" loading="lazy">':'<span>TECH MARKET</span>')+'</div><div class="product-info"><small>'+esc(label)+'</small><h2>'+esc(p.name_ar)+'</h2><p>'+esc(p.description||"راجع التفاصيل مع البائع قبل الشراء.")+'</p><p class="muted">'+esc(details)+'</p><strong class="price">'+money(p.price_egp)+'</strong><p class="stock">'+(available?"متاح بالمخزون المسجل":stock===0?"غير متوفر حاليًا":"يلزم تأكيد السعر")+'</p><a class="button" href="https://wa.me/201092752793?text='+msg+'" target="_blank" rel="noopener">استفسر عن المنتج</a></div></article>';
   }).join("");
  }catch(e){$("products").innerHTML='<div class="empty">تعذر تحميل منتجات القسم الآن. حاول مرة أخرى لاحقًا.</div>';console.error(e);}
 }
 load();
})();