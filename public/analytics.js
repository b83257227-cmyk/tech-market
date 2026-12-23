(()=>{try{
 const key='tm_visitor_v1',session='tm_session_v1';
 const make=()=>{if(crypto&&crypto.randomUUID)return crypto.randomUUID();return 'tm-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)};
 let visitor=localStorage.getItem(key);if(!visitor){visitor=make();localStorage.setItem(key,visitor)}
 let sid=sessionStorage.getItem(session);if(!sid){sid=make();sessionStorage.setItem(session,sid)}
 const sb=window.supabase;if(!sb||!sb.createClient)return;
 const client=sb.createClient('https://gfvskfxenniquzawvpjs.supabase.co','sb_publishable_tIsq3DtUjRLjJfxcdRFfdQ_Px0IE7m');
 const path=location.pathname.slice(0,300)||'/';
 client.from('site_analytics_events').insert({visitor_key:visitor,session_key:sid,page_path:path}).then(()=>{}).catch(()=>{});
 }catch(e){console.debug('Analytics unavailable',e)}})();