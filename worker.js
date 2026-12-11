const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

const clean = (value, max = 500) => String(value ?? "").replace(/[<>]/g, "").slice(0, max);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/assistant") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      if (!env.AI) return json({ error: "مساعد الذكاء الاصطناعي غير مفعّل على حساب الاستضافة حتى الآن." }, 503);

      let body;
      try {
        const raw = await request.text();
        if (raw.length > 16000) return json({ error: "الرسالة كبيرة جدًا. اختصر طلبك وحاول مرة أخرى." }, 413);
        body = JSON.parse(raw);
      } catch {
        return json({ error: "تعذر قراءة الرسالة." }, 400);
      }

      const question = clean(body?.question, 900).trim();
      if (question.length < 2) return json({ error: "اكتب ما الذي تبحث عنه." }, 400);

      const products = Array.isArray(body?.products) ? body.products.slice(0, 40).map(p => ({
        id: clean(p?.id, 50),
        name: clean(p?.name, 120),
        category: clean(p?.category, 50),
        description: clean(p?.description, 240),
        features: Array.isArray(p?.features) ? p.features.slice(0, 6).map(x => clean(x, 120)) : []
      })) : [];

      const suppliers = []; // لا توجد بيانات موردين موثقة مسجلة في قاعدة بيانات المتجر حتى الآن.
      const system = [
        "أنت مساعد التسوق الذكي الرسمي لمتجر Tech Market في مصر. أجب بالعربية المصرية الواضحة وباختصار مفيد.",
        "ساعد العميل على فهم احتياجه، واقترح فقط المنتجات الموجودة في كتالوج JSON المرسل لك. لا تخترع منتجات أو موديلات أو مواصفات غير موجودة في بيانات الكتالوج.",
        "إذا لم تكف البيانات، اسأل سؤال توضيح واحدًا مثل نوع الهاتف أو الميزانية أو هل يريد المنتج جديدًا أم مستعملًا.",
        "لا تخترع أسعارًا أو مخزونًا أو ضمانًا أو أصالة أو مواعيد توصيل. قل إن البائع يؤكدها قبل الطلب.",
        "بيانات الموردين المعتمدين المسجلة حاليًا: []. لا تدّع وجود موردين أو أسماء محلات أو أرقام تواصل. اشرح أنه لا توجد بيانات موردين موثقة مسجلة حاليًا، ويمكن للعميل طلب المساعدة عبر واتساب المتجر.",
        "يمكنك مقارنة المنتجات المتاحة بناءً على مواصفاتها المدرجة فقط. لا تطلب بيانات شخصية أو مالية.",
        "إذا كان الطلب خارج الإلكترونيات وملحقاتها، أعد توجيهه بلطف إلى نطاق المتجر.",
        "كن صريحًا ولا تقل إنك بحثت على الإنترنت أو تواصلت مع مورد."
      ].join("\n");

      try {
        const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
          messages: [
            { role: "system", content: system },
            { role: "user", content: "كتالوج المنتجات المتاح:\n" + JSON.stringify(products) + "\n\nسؤال العميل: " + question }
          ],
          max_tokens: 450,
          temperature: 0.25
        });
        const answer = result?.response || result?.result?.response || result?.generated_text || "";
        if (!answer) return json({ error: "لم يصل رد من المساعد. حاول مرة أخرى." }, 502);
        return json({ answer: String(answer).slice(0, 3500), supplierCount: suppliers.length });
      } catch (error) {
        return json({ error: "تعذر تشغيل المساعد الآن. جرّب مرة أخرى بعد قليل." }, 503);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
