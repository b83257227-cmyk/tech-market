(()=>{'use strict';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch{return[]}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const names={
'wireless-earbuds':['سماعة لاسلكية ذكية','product-wireless-earbuds.html','🎧'],
'usb-c-charger':['شاحن USB-C سريع','product-usb-c-charger.html','🔌'],
'medical-kit':['حقيبة إسعافات أولية','product-medical-kit.html','🩺'],
'skin-care-set':['مجموعة عناية بالبشرة','product-skin-care-set.html','🧴'],
'cotton-fabric':['قماش قطني متعدد الاستخدام','product-cotton-fabric.html','🧵'],
'natural-honey':['منتج طبيعي معبأ','product-natural-honey.html','🍯'],
'rural-handmade':['منتج حرفي ريفي','product-rural-handmade.html','🧺'],
'local-project':['مشروع إنتاج محلي','product-local-project.html','🏡']};
document.querySelectorAll('[data-fav]').forEach(b=>b.addEventListener('click',()=>{
 const id=b.dataset.fav,items=read('tm-market-favorites-v1'),next=items.includes(id)?items.filter(x=>x!==id):[...items,id];
 write('tm-market-favorites-v1',next);b.textContent=next.includes(id)?'♥ محفوظ في المفضلة':'♡ أضف للمفضلة';b.setAttribute('aria-pressed',String(next.includes(id)));
}));
document.querySelectorAll('[data-cart]').forEach(b=>b.addEventListener('click',()=>{
 const id=b.dataset.cart,items=read('tm-market-cart-v1'),item=items.find(x=>x.id===id);
 if(item)item.quantity=Math.min(99,(Number(item.quantity)||1)+1);else items.push({id,quantity:1});
 write('tm-market-cart-v1',items);b.textContent='✓ أضيف إلى السلة';b.setAttribute('aria-live','polite');
}));
document.querySelectorAll('[data-share]').forEach(b=>b.addEventListener('click',async()=>{
 const data={title:document.title,text:'اكتشف هذا النموذج على Tech Market',url:location.href};
 try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);b.textContent='تم نسخ الرابط'}}
 catch(e){if(e.name!=='AbortError')b.textContent='انسخ الرابط من شريط العنوان'}
}));
const list=document.querySelector('[data-saved-list]');
if(list){
 const key=list.dataset.savedList,items=read(key),isCart=key.includes('cart');
 if(!items.length){list.innerHTML='<div class="tm-status">لا توجد عناصر '+(isCart?'في السلة':'محفوظة في المفضلة')+' حتى الآن. <a href="marketplace.html" style="color:var(--cyan);text-decoration:underline">استكشف السوق</a></div>';return;}
 list.classList.add('tm-grid');
 list.innerHTML=items.map(raw=>{
  const id=typeof raw==='string'?raw:raw.id,qty=typeof raw==='object'?Math.max(1,Number(raw.quantity)||1):1,item=names[id];
  if(!item)return '<article class="tm-card"><p class="tm-muted">عنصر غير معروف</p></article>';
  return '<article class="tm-card"><div class="tm-cardart">'+item[2]+'</div><h3>'+item[0]+'</h3><p class="tm-muted">'+(isCart?'الكمية: '+qty:'محفوظ في المفضلة')+'</p><div class="tm-actionsrow"><a class="tm-btn ghost" href="'+item[1]+'">فتح الصفحة</a><button class="tm-btn" type="button" data-remove="'+id+'">إزالة</button></div></article>';
 }).join('');
 list.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{
  const id=b.dataset.remove,next=read(key).filter(x=>(typeof x==='string'?x:x.id)!==id);write(key,next);location.reload();
 }));
}
})();