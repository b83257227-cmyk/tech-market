(()=>{'use strict';
const root=document.getElementById('tmProducts');
if(!root)return;
const cards=[...root.querySelectorAll('.tm-product')];
const search=document.getElementById('tmProductSearch');
const sort=document.getElementById('tmProductSort');
const filters=[...document.querySelectorAll('#tmProductFilters [data-filter]')];
const empty=document.getElementById('tmNoProducts');
let category='all';
function render(){
 const q=(search?.value||'').trim().toLocaleLowerCase('ar');
 let visible=cards.filter(card=>(category==='all'||card.dataset.category===category)&&(!q||(card.dataset.name||'').toLocaleLowerCase('ar').includes(q)));
 if(sort?.value==='name')visible.sort((a,b)=>(a.dataset.name||'').localeCompare(b.dataset.name||'','ar'));
 cards.forEach(card=>card.hidden=!visible.includes(card));
 if(sort?.value==='name')visible.forEach(card=>root.appendChild(card));
 if(empty)empty.hidden=visible.length>0;
}
filters.forEach(button=>button.addEventListener('click',()=>{
 category=button.dataset.filter;
 filters.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
 render();
}));
search?.addEventListener('input',render);
sort?.addEventListener('change',render);
render();
})();