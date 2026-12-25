(function(){
if(document.getElementById("tm-app-bottom-nav"))return;
const style=document.createElement("style");
style.textContent=`
:root{color-scheme:dark;--bg:#071421;--panel:#0d2031;--panel2:#10283c;--line:#1e3b52;--text:#f3f7fb;--muted:#a8bac9;--cyan:#28d4e8;--blue:#2788f5}
html,body{background-color:#071421!important;color:#f3f7fb!important;font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif!important}
body{padding-bottom:84px!important}
header,.header,.site-header,.topbar,.navbar{background:#071421f5!important;border-color:#1e3b52!important;color:#f3f7fb!important}
nav a,.nav a,.menu a{color:#c0ceda!important}
h1,h2,h3,h4{color:#f3f7fb}
p,.muted,.description,small{color:inherit}
.card,.panel,.box,.product-card,.category-card,.faq-item,.support-card,.stat-card,.content-card,.workspace-card{background:linear-gradient(145deg,#10283b,#0b1c2b)!important;color:#f3f7fb!important;border-color:#1e3b52!important}
input,textarea,select{background:#091827!important;color:#f3f7fb!important;border-color:#1e3b52!important}
button.primary,.btn-primary,.primary-btn,.submit-btn{background:linear-gradient(110deg,#28d4e8,#2788f5)!important;color:#061321!important;border-color:transparent!important}
button.secondary,.btn-secondary,.outline{background:#10283d!important;color:#e9f5fc!important;border-color:#1e4963!important}
a{color:#28d4e8}
#tm-app-bottom-nav{position:fixed;z-index:9999;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(6,1fr);gap:2px;background:#071421f7;border-top:1px solid #1e3b52;padding:7px 5px calc(7px + env(safe-area-inset-bottom));backdrop-filter:blur(16px)}
#tm-app-bottom-nav a{display:grid;justify-items:center;gap:2px;color:#8da4b7;text-decoration:none;font-size:9px;line-height:1.5;padding:2px 0}
#tm-app-bottom-nav a span{font-size:19px;line-height:1.2}
#tm-app-bottom-nav a.active,#tm-app-bottom-nav a:hover{color:#28d4e8}
@media(min-width:900px){#tm-app-bottom-nav{left:50%;right:auto;transform:translateX(-50%);width:min(700px,100%);border:1px solid #1e3b52;border-bottom:0;border-radius:16px 16px 0 0}}
`;
document.head.appendChild(style);
const links=[
["⌂","الرئيسية","../index.html"],
["▦","الأقسام","./store.html#categories"],
["⌕","المنتجات","./store.html#products"],
["🛒","السلة","./store.html#cart"],
["♧","الشركاء","./partners.html"],
["♙","حسابي","./account.html"]
];
const nav=document.createElement("nav");nav.id="tm-app-bottom-nav";nav.setAttribute("aria-label","التنقل الرئيسي");
const current=location.pathname.split("/").pop()||"store.html";
links.forEach(([icon,label,href])=>{const a=document.createElement("a");a.href=href;a.innerHTML="<span>"+icon+"</span>"+label;if((current==="store.html"&&href.includes("store.html"))||(current==="account.html"&&href.includes("account.html"))||(current==="partners.html"&&href.includes("partners.html")))a.className="active";nav.appendChild(a);});
document.body.appendChild(nav);
})();