(function(){
if(['tm-top','mobileMenu','fab'].some(i=>document.getElementById(i)))return;
const B=new URL('.',document.currentScript.src).href, u=p=>B+p+'.html';
const me=location.pathname.split('/').pop().replace(/\.html$/,'');
const el=(t,h,id)=>{const e=document.createElement(t);e.innerHTML=h||'';if(id)e.id=id;return e};
const font=el('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap';
document.head.append(font,el('style',`
:root{color-scheme:dark;--bg:#080d17!important;--panel:#111b2c!important;--panel2:#1a283d!important;--surface:#111b2c!important;--line:#1f2d44!important;--text:#f3ede4!important;--muted:#93a0b5!important;--gold:#d6a26a!important;--cyan:#d6a26a!important;--blue:#e7bd8f!important;--tm-bg:#080d17!important}
html,body{background:#080d17!important;color:#f3ede4!important;font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif!important}
body{background:radial-gradient(circle at 50% 320px,#14243c,#080d17 340px)!important;padding-bottom:80px!important}
h1,h2,h3,h4{color:#f3ede4}a{color:#d6a26a}
.card,.panel,.box,.cat,.feature,.shop,.partner,.product,.product-card,.category-card,.faq-item,.support-card,.stat-card,.content-card,.workspace-card{background:#111b2c!important;border:1px solid #1f2d44!important;border-radius:16px!important;color:#f3ede4!important}
input,select,textarea{background:#111b2c!important;color:#f3ede4!important;border-color:#1f2d44!important;border-radius:12px!important}
button:not(.outline):not(.secondary):not(.tm-pill),.btn:not(.outline):not(.secondary){background:#d6a26a!important;color:#111b2c!important;border-color:#d6a26a!important;border-radius:10px!important}
.secondary,.outline{background:#111b2c!important;color:#f3ede4!important;border-color:#1f2d44!important}
footer{background:#080d17!important;border-color:#1f2d44!important}
#tm-top{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;border-bottom:1px solid #1f2d44;direction:rtl}
#tm-top .tm-brand{display:flex;gap:10px;align-items:center;color:#f3ede4;text-decoration:none;line-height:1.3}
#tm-top i{font-style:normal;font-weight:700;color:#d6a26a;border:1px solid #d6a26a;border-radius:8px;width:44px;height:44px;display:grid;place-items:center}
#tm-top b{display:block;letter-spacing:1px}#tm-top em{font-style:normal;color:#d6a26a}#tm-top small{color:#93a0b5}
#tm-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:12px 16px;direction:rtl;white-space:nowrap}
.tm-pill{flex:none;border:1px solid #1f2d44!important;border-radius:99px!important;padding:7px 16px;background:#0e1728;color:#f3ede4!important;text-decoration:none;font:13px inherit;cursor:pointer}
.tm-pill.on{background:#d6a26a;color:#111b2c!important;font-weight:600}
#tm-fab{position:fixed;z-index:9997;left:14px;bottom:calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:flex-start;gap:8px;direction:rtl}
#tm-fab div{display:none;flex-direction:column;gap:8px}#tm-fab.open div{display:flex}
#tm-assist-launch{display:none!important}
`));
const chips=[['marketplace','السوق الشامل'],['store','المنتجات'],['suppliers','الموردون'],['dropshipping','الدروب شيبنج'],['affiliate','التسويق بالعمولة'],['advertising','الإعلانات'],['favorites','المفضلة'],['cart','السلة'],['ai-helper','✦ المساعد الذكي'],['partners','الشراكة'],['account','حسابي'],['track','تتبع الطلب'],['guides','تعلّم واكتشف'],['support','المساعدة'],['delivery','مراكز التوصيل'],['integrations','الربط والتكاملات'],['owner','لوحة الإدارة']];
document.querySelectorAll('header,.header,.site-header,.topbar,.navbar').forEach(h=>{if(!h.querySelector('button,input,select,h1'))h.style.display='none'});
const top=el('div',`<a class="tm-brand" href="${u('app')}"><i>TM</i><span><b>TECH <em>MARKET</em></b><small>السوق الشامل للمنتجات والخدمات</small></span></a>`,'tm-top');
const bar=el('nav',chips.map(([p,l])=>`<a class="tm-pill${p===me?' on':''}" href="${u(p)}">${l}</a>`).join(''),'tm-chips');
document.body.prepend(top,bar);
const fab=el('nav',`<div><a class="tm-pill" href="https://wa.me/201092752793">واتساب</a><a class="tm-pill" id="tm-ai" href="${u('ai-helper')}">المساعد الذكي</a><a class="tm-pill on" href="${u('account')}">حسابي</a></div><button type="button" class="tm-pill">الخدمات ⋯</button>`,'tm-fab');
document.body.append(fab);
fab.querySelector('button').onclick=()=>fab.classList.toggle('open');
fab.querySelector('#tm-ai').onclick=e=>{const a=document.getElementById('tm-assist-launch');if(a){e.preventDefault();a.click()}};
if(!window.__tmAssistantLoaded){const s=el('script');s.src=B+'assistant-widget.js';document.body.append(s)}
})();
