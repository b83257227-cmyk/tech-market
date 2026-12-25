(() => {
  if (window.__tmAssistantLoaded) return;
  window.__tmAssistantLoaded = true;
  const css = `
  #tm-assist-launch{position:fixed;z-index:9998;left:18px;bottom:20px;width:58px;height:58px;border:1px solid #d4b56e;border-radius:50%;background:linear-gradient(145deg,#f0d18c,#b68b42);color:#111;font:900 25px Tahoma;box-shadow:0 8px 28px #0008;cursor:pointer}
  #tm-back-button{position:fixed;z-index:9997;right:18px;bottom:20px;min-height:54px;padding:0 19px;border:1px solid #2b8796;border-radius:999px;background:linear-gradient(120deg,#22c6d8,#69e0e6);color:#06151b;font:800 15px Tahoma,Arial,sans-serif;box-shadow:0 8px 26px #0008;cursor:pointer;display:flex;align-items:center;gap:9px}
  #tm-back-button:focus-visible{outline:3px solid #fff;outline-offset:3px}
  @media(max-width:480px){#tm-back-button{right:13px;bottom:155px;z-index:100000;min-height:52px;padding:0 16px;font-size:14px}}

  #tm-assist-panel{position:fixed;z-index:9999;left:18px;bottom:90px;width:min(360px,calc(100vw - 36px));max-height:min(520px,70vh);display:none;flex-direction:column;overflow:hidden;border:1px solid #b99655;border-radius:18px;background:#091321;color:#f5f2eb;box-shadow:0 18px 55px #000b;font:14px/1.7 Tahoma,Arial}
  #tm-assist-panel.open{display:flex}#tm-assist-head{padding:13px 15px;background:#14243a;display:flex;justify-content:space-between;align-items:center}#tm-assist-head strong{color:#e4c27d;font-size:16px}
  #tm-assist-close{background:transparent;color:#fff;border:0;font-size:22px;cursor:pointer}#tm-assist-body{padding:14px;overflow:auto}#tm-assist-body p{margin:0 0 12px;color:#c4cedb}
  .tm-assist-actions{display:grid;gap:8px}.tm-assist-actions button,.tm-assist-actions a{display:block;text-align:right;padding:10px 12px;border:1px solid #344963;border-radius:11px;background:#102239;color:#f5f2eb;text-decoration:none;font:inherit;cursor:pointer}
  #tm-assist-inputrow{display:flex;gap:7px;padding:10px;border-top:1px solid #2a3c52}#tm-assist-input{min-width:0;flex:1;padding:10px;border:1px solid #344963;border-radius:10px;background:#0d1a2a;color:white;font:inherit}#tm-assist-send{border:0;border-radius:10px;padding:9px 12px;background:#d6b56f;color:#16120a;font-weight:bold}
  @media(max-width:480px){#tm-assist-launch{left:13px;bottom:85px;width:54px;height:54px}#tm-assist-panel{left:12px;bottom:145px;width:calc(100vw - 24px)}}
  `;
  const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
  const panel=document.createElement('section');panel.id='tm-assist-panel';panel.setAttribute('aria-label','مساعد Tech Market');
  panel.innerHTML='<div id="tm-assist-head"><strong>مساعد Tech Market</strong><button id="tm-assist-close" aria-label="إغلاق">×</button></div><div id="tm-assist-body"><p>أهلًا بك. أستطيع إرشادك إلى الأقسام والخدمات ومعلومات الطلبات.</p><div class="tm-assist-actions"><a href="./index.html">الصفحة الرئيسية</a><a href="./ai-helper.html">المساعد الذكي الكامل</a><a href="./track.html">تتبع طلباتي</a><a href="./support.html">الدعم الفني</a><a href="./delivery.html">بوابة مندوب التوصيل</a><a href="./faq.html">الأسئلة الشائعة</a></div></div><form id="tm-assist-inputrow"><input id="tm-assist-input" maxlength="180" placeholder="اكتب سؤالك..." autocomplete="off"><button id="tm-assist-send" type="submit">إرسال</button></form>';
  const launch=document.createElement('button');launch.id='tm-assist-launch';launch.type='button';launch.title='افتح مساعد Tech Market';launch.setAttribute('aria-label','افتح مساعد Tech Market');launch.textContent='✦';
  const back=document.createElement('button');
  back.id='tm-back-button';back.type='button';back.setAttribute('aria-label','العودة إلى الصفحة السابقة');
  back.innerHTML='<span aria-hidden="true">←</span><span>رجوع</span>';
  back.addEventListener('click',()=>{
    const ref=document.referrer;
    if(ref){try{if(new URL(ref).origin===location.origin){history.back();return;}}catch(_){}}
    location.href='./index.html';
  });
  document.body.append(panel,launch,back);
  const body=panel.querySelector('#tm-assist-body');
  const close=()=>{panel.classList.remove('open');launch.setAttribute('aria-expanded','false')};
  launch.onclick=()=>{panel.classList.toggle('open');launch.setAttribute('aria-expanded',String(panel.classList.contains('open')))};
  panel.querySelector('#tm-assist-close').onclick=close;
  const reply=(q)=>{
    const s=q.toLowerCase();
    if(/طلب|تتبع|اوردر|أوردر/.test(s))return 'لمتابعة طلبك افتح صفحة «تتبع طلباتي» وسجّل الدخول بالحساب الذي أنشأت به الطلب. <a href="./track.html">فتح تتبع الطلبات</a>';
    if(/مندوب|توصيل|شحن/.test(s))return 'معلومات الشحن للعملاء متاحة في صفحة الشحن، أما المندوب فيستخدم بوابة التوصيل بعد اعتماد حسابه. <a href="./shipping.html">الشحن والاستلام</a> · <a href="./delivery.html">بوابة المندوب</a>';
    if(/شريك|محل|مورد/.test(s))return 'يمكنك تقديم طلب الانضمام من صفحة المتجر، ثم تتابع الإدارة الطلب وتفعّل الحساب بعد المراجعة. <a href="./index.html#partners">طلب الشراكة</a>';
    if(/ادارة|إدارة|مدير/.test(s))return 'لوحة الإدارة مخصصة لحساب إداري نشط فقط. <a href="./admin.html">فتح لوحة الإدارة</a>';
    if(/سعر|متاح|مخزون|منتج/.test(s))return 'تحقق من صفحة القسم أو تواصل مع المتجر لتأكيد السعر والمخزون قبل الشراء. <a href="./index.html#categories">عرض الأقسام</a>';
    if(/حساب|دخول|تسجيل/.test(s))return 'يمكنك تسجيل الدخول أو إنشاء حساب من هنا. <a href="./account.html">صفحة الحساب</a>';
    if(/مساعدة|دعم|مشكلة/.test(s))return 'يمكنك فتح تذكرة دعم من صفحة مركز الدعم. <a href="./support.html">مركز الدعم</a>';
    return 'لم أجد إجابة مؤكدة لهذا السؤال. أرسل استفسارك لفريق المتجر عبر <a href="https://wa.me/201092752793" target="_blank" rel="noopener">واتساب الدعم</a> أو افتح <a href="./faq.html">الأسئلة الشائعة</a>.';
  };
  panel.querySelector('#tm-assist-inputrow').addEventListener('submit',async e=>{
    e.preventDefault();
    const input=panel.querySelector('#tm-assist-input');
    const q=input.value.trim();
    if(!q)return;
    input.value='';
    const item=document.createElement('p');
    const userLabel=document.createElement('strong');userLabel.textContent='أنت: ';
    const assistantLabel=document.createElement('strong');assistantLabel.textContent='المساعد: ';
    const response=document.createElement('span');
    item.append(userLabel,document.createTextNode(q),document.createElement('br'),assistantLabel,response);
    body.appendChild(item);
    body.scrollTop=body.scrollHeight;

    const localAnswer=reply(q);
    const needsAI=localAnswer.startsWith('لم أجد إجابة مؤكدة');
    if(!needsAI){
      response.innerHTML=localAnswer;
      return;
    }

    response.textContent='جارٍ إعداد إجابة...';
    try{
      const result=await fetch('https://tech-market.b83257227-9f1.workers.dev/api/assistant',{
        method:'POST',
        mode:'cors',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({question:q,products:[]})
      });
      const data=await result.json();
      if(!result.ok||!data.answer)throw new Error(data.error||'تعذر الحصول على رد.');
      response.textContent=String(data.answer).slice(0,3500);
    }catch(error){
      response.innerHTML=localAnswer;
    }
    body.scrollTop=body.scrollHeight;
  });
})();