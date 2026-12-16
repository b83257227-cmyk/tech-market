"use client";
import {useState} from "react";
import {getSupabaseBrowserClient} from "@/lib/supabase-browser";
export default function LoginForm(){
 const [mode,setMode]=useState<"login"|"signup"|"reset">("login");
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [name,setName]=useState("");const [phone,setPhone]=useState("");
 const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");const [error,setError]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");setMessage("");
  try{const supabase=getSupabaseBrowserClient();
   if(mode==="signup"){const {error}=await supabase.auth.signUp({email,password,options:{data:{display_name:name,phone}}});if(error)throw error;setMessage("تم إنشاء الحساب. إذا كان تأكيد البريد مفعّلًا، افتح رسالة التأكيد قبل تسجيل الدخول.");}
   else if(mode==="login"){const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;window.location.href="/";}
   else {const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+"/login?reset=1"});if(error)throw error;setMessage("إذا كان البريد مسجلًا، ستصلك رسالة لإعادة تعيين كلمة المرور.");}
  }catch(e){setError(e instanceof Error?e.message:"تعذر تنفيذ العملية.");}finally{setBusy(false);}
 }
 return <form className="card" onSubmit={submit}>
  {mode==="signup"&&<><label>الاسم<input required maxLength={100} value={name} onChange={e=>setName(e.target.value)}/></label><label>رقم الهاتف<input inputMode="tel" maxLength={30} value={phone} onChange={e=>setPhone(e.target.value)}/></label></>}
  <label>البريد الإلكتروني<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
  {mode!=="reset"&&<label>كلمة المرور<input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="login"?"current-password":"new-password"}/></label>}
  {error&&<p role="alert" style={{color:"#ff9b9b"}}>{error}</p>}{message&&<p role="status" className="muted">{message}</p>}
  <button disabled={busy}>{busy?"جارٍ التنفيذ…":mode==="login"?"تسجيل الدخول":mode==="signup"?"إنشاء الحساب":"إرسال رابط الاستعادة"}</button>
  <div style={{display:"flex",gap:12,flexWrap:"wrap",fontSize:13}}>{mode!=="login"&&<button type="button" className="secondary" onClick={()=>{setMode("login");setMessage("");setError("");}}>لدي حساب</button>}{mode!=="signup"&&<button type="button" className="secondary" onClick={()=>{setMode("signup");setMessage("");setError("");}}>إنشاء حساب جديد</button>}{mode!=="reset"&&<button type="button" className="secondary" onClick={()=>{setMode("reset");setMessage("");setError("");}}>نسيت كلمة المرور؟</button>}</div>
 </form>;
}