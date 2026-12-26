(function(){
if(document.getElementById("tm-app-bottom-nav"))return;
const style=document.createElement("style");
style.textContent=`
:root{color-scheme:dark;--bg:#090f19;--panel:#111c2b;--panel2:#142236;--line:#293b50;--text:#edf3f8;--muted:#a8b5c4;--gold:#d7a36c;--teal:#1d7183}
html,body{background-color:#090f19!important;color:#edf3f8!important;font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif!important}
body{padding-bottom:88px!important}
#tm-app-top-nav{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:10px max(14px,calc((100% - 1120px)/2));border-bottom:1px solid #293b50;background:#090f19;white-space:nowrap}
#tm-app-top-nav::-webkit-scrollbar{display:none}
#tm-app-top-nav a{flex:0 0 auto;padding:8px 14px;border:1px solid #293b50;border-radius:24px;background:#111c2b;color:#a8b5c4!important;text-decoration:none;font-size:12px}
#tm-app-top-nav a.active,#tm-app-top-nav a:hover{background:#d7a36c;color:#17120d!important;border-color:#d7a36c}
@media(min-width:900px){#tm-app-top-nav{justify-content:center}}
header,.header,.site-header,.topbar,.navbar{background:#090f19f5!important;border-color:#293b50!important;color:#edf3f8!important}
nav a,.nav a,.menu a{color:#c2ccd6!important}
h1,h2,h3,h4{color:#edf3f8}
.card,.panel,.box,.product-card,.category-card,.faq-item,.support-card,.stat-card,.content-card,.workspace-card{background:linear-gradient(145deg,#142236,#111c2b)!important;color:#edf3f8!important;border-color:#293b50!important}
input,textarea,select{background:#090f19!important;color:#edf3f8!important;border-color:#34495f!important}
button:not(.outline),button.primary,.btn-primary,.primary-btn,.submit-btn,.send{background:linear-gradient(110deg,#d7a36c,#e7bd8f)!important;color:#17120d!important;border-color:transparent!important}
button.secondary,.btn-secondary,.outline{background:#142236!important;color:#edf3f8!important;border-color:#34495f!important}
a{color:#d7a36c}
#tm-app-bottom-nav{position:fixed;z-index:9999;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(6,1fr);gap:2px;background:#090f19f7;border-top:1px solid #293b50;padding:7px 5px calc(7px + env(safe-area-inset-bottom));backdrop-filter:blur(16px)}
#tm-app-bottom-nav a{display:grid;justify-items:center;gap:2px;color:#a8b5c4!important;text-decoration:none;font-size:10px;line-height:1.5;padding:2px 0}
#tm-app-bottom-nav a span{font-size:19px;line-height:1.2;color:inherit}
#tm-app-bottom-nav a.active,#tm-app-bottom-nav a:hover{color:#d7a36c!important}
@media(min-width:900px){#tm-app-bottom-nav{left:50%;right:auto;transform:translateX(-50%);width:min(700px,100%);border:1px solid #293b50;border-bottom:0;border-radius:16px 16px 0 0}}
`;
document.head.appendChild(style);
const links=[
["⌂","الرئيسية","../index.html"],
["▦","المتجر","./store.html"],
["⌖","التتبع","./track.html"],
["♧","الشركاء","./partners.html"],
["✉","الدعم","./support.html"],
["♙","حسابي","./account.html"]
];
const current=location.pathname.split("/").pop()||"index.html";
const topLinks=[
["الرئيسية","../index.html"],["المتجر والأقسام","./store.html"],["المساعد الذكي","./ai-helper.html"],["تتبع الطلبات","./track.html"],["مراكز التوصيل","./delivery.html"],["الشركاء","./partners.html"],["مركز الربط","./integrations.html"],["الدعم","./support.html"],["حسابي","./account.html"],["لوحة الإدارة","./owner.html"]
];
const top=document.createElement("nav");top.id="tm-app-top-nav";top.setAttribute("aria-label","خدمات Tech Market");
topLinks.forEach(([label,href])=>{const a=document.createElement("a");a.href=href;a.textContent=label;const target=href.split("/").pop().split("#")[0];if(current===target)a.className="active";top.appendChild(a);});
const firstHeader=document.querySelector("header,.header,.site-header,.topbar,.navbar");
if(firstHeader)firstHeader.insertAdjacentElement("afterend",top);else document.body.insertBefore(top,document.body.firstChild);
const nav=document.createElement("nav");nav.id="tm-app-bottom-nav";nav.setAttribute("aria-label","التنقل الرئيسي");
links.forEach(([icon,label,href])=>{const a=document.createElement("a");a.href=href;a.innerHTML="<span>"+icon+"</span>"+label;const target=href.split("/").pop().split("#")[0];if((current==="index.html"&&target==="index.html")||(current===target&&target!=="index.html"))a.className="active";nav.appendChild(a);});
document.body.appendChild(nav);
if(!window.__tmAssistantLoaded){const assistant=document.createElement("script");assistant.src="./assistant-widget.js";assistant.async=true;document.body.appendChild(assistant);}
})();