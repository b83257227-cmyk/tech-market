"use client";
import {useEffect,useMemo,useState} from "react";
import {getSupabaseBrowserClient} from "@/lib/supabase-browser";
type Product={id:string;name_ar:string;price_egp:number|null;stock_quantity:number;is_active:boolean;is_demo:boolean};
type CartLine={productId:string;quantity:number};
const CART_KEY="tm-cart-v2";
export default function CheckoutForm(){
 const [cart,setCart]=useState<CartLine[]>([]);const [products,setProducts]=useState<Product[]>([]);const [centers,setCenters]=useState<{id:string;name:string;address:string}[]>([]);
 const [userId,setUserId]=useState<string|null>(null);const [loading,setLoading]=useState(true);const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [success,setSuccess]=useState<{number:number;total:number}|null>(null);
 const [form,setForm]=useState({name:"",phone:"",address:"",center:"",payment:"cash_on_delivery",notes:""});
 useEffect(()=>{let alive=true;const supabase=getSupabaseBrowserClient();Promise.all([supabase.auth.getUser(),supabase.from("products").select("id,name_ar,price_egp,stock_quantity,is_active,is_demo").eq("is_active",true).eq("is_demo",false),supabase.from("shipping_centers").select("id,name,address").eq("is_active",true)]).then(([u,p,c])=>{if(!alive)return;setUserId(u.data.user?.id??null);setProducts(p.data??[]);setCenters(c.data??[]);try{const raw=JSON.parse(localStorage.getItem(CART_KEY)||"[]");if(Array.isArray(raw))setCart(raw.filter(x=>typeof x.productId==="string"&&Number.isInteger(x.quantity)&&x.quantity>0));}catch{setCart([]);}setLoading(false);}).catch(e=>{if(alive){setError(e instanceof Error?e.message:"تعذر تحميل الطلب.");setLoading(false);}});return()=>{alive=false}},[]);
 const lines=useMemo(()=>cart.map(x=>({...x,product:products.find(p=>p.id===x.productId)})).filter((x):x is CartLine&{product:Product}=>!!x.product),[cart,products]);
 const total=lines.reduce((s,x)=>s+(x.product.price_egp??0)*x.quantity,0);
 function setQty(id:string,quantity:number){const next=cart.map(x=>x.productId===id?{...x,quantity}:x).filter(x=>x.quantity>0);setCart(next);localStorage.setItem(CART_KEY,JSON.stringify(next));}
 async function submit(e:React.FormEvent){e.preventDefault();setError("");if(!userId){setError("سجّل الدخول أولًا لإتمام الطلب.");return;}if(!lines.length){setError("السلة فارغة.");return;}setBusy(true);
  try{const supabase=getSupabaseBrowserClient();const {data,error}=await supabase.rpc("create_store_order",{p_items:lines.map(x=>({product_id:x.productId,quantity:x.quantity})),p_customer_name:form.name,p_phone:form.phone,p_address:form.address,p_payment_method:form.payment,p_shipping_center_id:form.center||null,p_notes:form.notes||null});if(error)throw error;const order=data?.[0];if(!order)throw new Error("لم يتم إنشاء الطلب.");setSuccess({number:order.order_number,total:order.subtotal_egp});setCart([]);localStorage.removeItem(CART_KEY);}
  catch(e){setError(e instanceof Error?e.message:"تعذر تسجيل الطلب.");}finally{setBusy(false);}
 }
 if(loading)return <div className="card">جارٍ تحميل السلة…</div>;
 if(success)return <div className="card"><h2>تم استلام طلبك بنجاح</h2><p>رقم الطلب: #{success.number}</p><p className="price">{success.total.toLocaleString("ar-EG")} ج.م قبل الشحن</p><p className="muted">حالة الطلب: قيد المراجعة. سيتم تأكيد تكلفة الشحن والدفع معك.</p><a className="btn" href="/account">متابعة طلباتي</a></div>;
 return <div className="grid" style={{gridTemplateColumns:"1fr 1fr",alignItems:"start"}}><section className="card"><h2>محتويات السلة</h2>{lines.length===0?<p className="muted">السلة فارغة أو المنتجات لم تعد متاحة.</p>:lines.map(x=><div key={x.productId} style={{display:"flex",justifyContent:"space-between",gap:10,padding:"10px 0",borderBottom:"1px solid var(--line)"}}><div><b>{x.product.name_ar}</b><div className="muted">{x.product.price_egp===null?"السعر غير محدد":x.product.price_egp.toLocaleString("ar-EG")+" ج.م"}</div></div><div><button type="button" onClick={()=>setQty(x.productId,x.quantity-1)}>−</button> {x.quantity} <button type="button" onClick={()=>setQty(x.productId,x.quantity+1)} disabled={x.quantity>=10||x.quantity>=x.product.stock_quantity}>+</button></div></div>)}<h3>الإجمالي الفرعي: {total.toLocaleString("ar-EG")} ج.م</h3><p className="muted">الشحن غير محسوب بعد. سيتم تأكيده قبل تجهيز الطلب.</p></section>
 <form className="card" onSubmit={submit}><h2>بيانات الاستلام</h2>{!userId&&<div className="notice">يجب <a href="/login">تسجيل الدخول</a> قبل إتمام الطلب.</div>}
 <label>الاسم<input required minLength={2} maxLength={120} value={form.name} onChange={e=>setForm(v=>({...v,name:e.target.value}))}/></label>
 <label>رقم الهاتف<input required inputMode="tel" minLength={8} maxLength={30} value={form.phone} onChange={e=>setForm(v=>({...v,phone:e.target.value}))}/></label>
 <label>العنوان بالتفصيل<input required minLength={8} maxLength={500} value={form.address} onChange={e=>setForm(v=>({...v,address:e.target.value}))}/></label>
 <label>مركز الشحن (اختياري)<select value={form.center} onChange={e=>setForm(v=>({...v,center:e.target.value}))}><option value="">التوصيل للعنوان</option>{centers.map(c=><option key={c.id} value={c.id}>{c.name} — {c.address}</option>)}</select></label>
 <label>طريقة الدفع<select value={form.payment} onChange={e=>setForm(v=>({...v,payment:e.target.value}))}><option value="cash_on_delivery">الدفع عند الاستلام</option><option value="vodafone_cash">Vodafone Cash — تأكيد يدوي</option><option value="instapay">InstaPay — تأكيد يدوي</option></select></label>
 <label>ملاحظات<textarea rows={3} maxLength={500} value={form.notes} onChange={e=>setForm(v=>({...v,notes:e.target.value}))}/></label>
 <div className="notice">لا توجد بوابة دفع إلكتروني متصلة. اختيار Vodafone Cash أو InstaPay لا يعني تحويل الأموال تلقائيًا.</div>
 {error&&<p role="alert" style={{color:"#ff9b9b"}}>{error}</p>}<button disabled={busy||!userId||!lines.length}>{busy?"جارٍ تسجيل الطلب…":"تأكيد الطلب"}</button></form></div>;
}