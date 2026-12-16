import Link from "next/link";
import { supabase } from "@/lib/supabase";
import AddToCart from "@/components/add-to-cart";
const fallbackCategories = [
  ["airpods-new","سماعات AirPods جديدة"],["airpods-used","سماعات AirPods مستعملة"],
  ["cables-chargers","الكابلات والشواحن"],["cases-iphone","جرابات iPhone"],
  ["cases-samsung","جرابات Samsung"],["cases-xiaomi","جرابات Xiaomi وRedmi"],
  ["cases-other","جرابات OPPO وvivo وRealme"],["power-banks","باور بانك"],["other-accessories","إكسسوارات أخرى"]
];
export default async function Home() {
  let products: {id:string;name_ar:string;description:string|null;price_egp:number|null;condition:string;stock_quantity:number;image_urls:string[];category_id:string|null}[] = [];
  let categories: {id:string;name_ar:string;slug:string}[] = [];
  let databaseReady = false;
  if (supabase) {
    const [p,c] = await Promise.all([
      supabase.from("products").select("id,name_ar,description,price_egp,condition,stock_quantity,image_urls,category_id").eq("is_active",true).eq("is_demo",false).gt("stock_quantity",0).order("created_at",{ascending:false}),
      supabase.from("categories").select("id,name_ar,slug").eq("is_active",true).order("sort_order")
    ]);
    if (!p.error) { products = p.data ?? []; databaseReady = true; }
    if (!c.error) categories = c.data ?? [];
  }
  return <main className="wrap">
    <header className="nav"><Link className="logo" href="/">TECH <span>MARKET</span></Link><nav><a href="#products">المنتجات</a><a href="#categories">الأقسام</a><a href="/login">دخول العملاء</a><a href="/partners">الشركاء</a><a href="/account">طلباتي</a></nav><a className="btn" href="/checkout">السلة</a></header>
    <section className="hero"><div><div className="kicker">متجر إلكترونيات وإكسسوارات في مصر</div><h1>كل احتياجاتك التقنية<br/><span style={{color:"var(--cyan)"}}>في مكان واحد</span></h1><p>سماعات، كابلات، جرابات، باور بانك وإكسسوارات. راجع تفاصيل المنتج وتأكد من السعر والتوافر قبل إتمام الطلب.</p><a className="btn" href="#products">تصفّح المنتجات</a></div><div className="hero-art" aria-hidden>🛍️</div></section>
    <section id="categories"><div className="section-head"><h2>الأقسام</h2></div><div className="grid">{(categories.length?categories:fallbackCategories.map(([slug,name])=>({id:slug,slug,name_ar:name}))).map(c=><a className="card" key={c.id} href={"/category/"+c.slug}><h3>{c.name_ar}</h3><span className="muted">استكشف القسم ←</span></a>)}</div></section>
    <section id="products"><div className="section-head"><h2>المنتجات المتاحة</h2><span className="muted">{products.length} منتج</span></div>
      {!databaseReady && <div className="notice">قاعدة البيانات لم تُربط ببيئة التشغيل بعد. أضف متغيرات Supabase في إعدادات الاستضافة.</div>}
      {databaseReady && products.length===0 && <div className="empty">لا توجد منتجات منشورة ومتاحة حاليًا. أضف المنتجات والأسعار والمخزون من لوحة الإدارة.</div>}
      <div className="grid">{products.map(p=><article className="card" key={p.id}>{p.image_urls[0]?<img src={p.image_urls[0]} alt={p.name_ar} style={{width:"100%",height:145,objectFit:"contain",background:"#fff",borderRadius:14}}/>:<div className="product-art">📦</div>}<h3>{p.name_ar}</h3><p>{p.description}</p><div className="price">{p.price_egp===null?"السعر بعد التأكيد":p.price_egp.toLocaleString("ar-EG")+" ج.م"}</div><small className="muted">{p.condition==="new"?"جديد":p.condition==="used"?"مستعمل":"مجدد"} · متاح: {p.stock_quantity}</small><a className="btn" href={"/product/"+p.id}>تفاصيل المنتج</a><AddToCart productId={p.id} disabled={p.price_egp===null||p.stock_quantity<1}/></article>)}</div>
    </section>
    <footer>© {new Date().getFullYear()} Tech Market Egypt · الأسعار والتوافر يؤكدهما البائع قبل تأكيد الطلب.</footer>
  </main>;
}