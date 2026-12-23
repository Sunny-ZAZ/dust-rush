// Account: accesso con Google, Apple, email e altri tramite Supabase, più il salvataggio nella nuvola.
// Senza config.js compilato resta tutto spento e si gioca come ospite
const K='windloose_conto',C=()=>window.WLC||{};
export const NOMI={google:'Google',apple:'Apple',facebook:'Facebook',discord:'Discord',azure:'Microsoft',twitter:'X',email:'Email'};
const cima=()=>{try{void top.location.href;return top}catch{return window}};
let ses=null,ult=0,inv=null;try{ses=JSON.parse(localStorage.getItem(K)||'null')}catch{}
const tieni=s=>{ses=s;try{s?localStorage.setItem(K,JSON.stringify(s)):localStorage.removeItem(K)}catch{}};
const DICE=[[/invalid login|invalid_credentials|invalid_grant/i,'Email o password non corrette'],[/not confirmed/i,'Prima conferma l’email: ti abbiamo mandato un messaggio'],[/already|exists/i,'Questa email ha già un account: accedi'],[/weak|at least|short/i,'Password troppo corta: almeno 8 caratteri'],[/rate|too many/i,'Troppi tentativi: riprova tra qualche minuto'],[/provider is not enabled|unsupported provider/i,'Questo accesso non è ancora attivo'],[/invalid.*email|validate email/i,'Email non valida'],[/access_denied/i,'Accesso annullato']];
const dillo=m=>DICE.find(d=>d[0].test(m))?.[1]||'Non riesco a collegarmi. Controlla la connessione e riprova';
const chiama=async(p,{m='GET',b,t,h={},viva}={})=>{let r;try{r=await fetch(C().url.replace(/\/$/,'')+p,{method:m,headers:{apikey:C().chiave,'content-type':'application/json',...(t?{authorization:'Bearer '+t}:{}),...h},body:b&&JSON.stringify(b),keepalive:!!viva})}catch{throw Object.assign(new Error(dillo('')),{rete:1})}const x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch{}if(!r.ok)throw Object.assign(new Error(dillo([j?.error_code,j?.msg,j?.message,j?.error_description,j?.error].join(' '))),{st:r.status});return j};
const apri=j=>{tieni({t:j.access_token,r:j.refresh_token,s:Date.now()+(+j.expires_in||3600)*1e3,u:j.user?{id:j.user.id,n:j.user.user_metadata?.name||j.user.user_metadata?.full_name||j.user.email||'Giocatore'}:ses?.u||null})};
/** gettone valido, rinnovato quando sta per scadere */
let rin=null;const valido=async()=>{if(!ses)return null;if(ses.s-Date.now()>6e4)return ses.t;rin??=chiama('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:ses.r}}).then(apri).catch(e=>{if(e.st>=400&&e.st<500)tieni(null);throw e}).finally(()=>rin=null);await rin;return ses?.t};
export const conto={
get attivo(){return /^https:\/\/.+|^http:\/\/localhost/.test(C().url||'')&&!!C().chiave},get accessi(){return(C().accessi||Object.keys(NOMI)).filter(k=>NOMI[k])},get chi(){return ses?.u||null},errore:'',
/** al ritorno da Google, Apple e simili l'indirizzo contiene il gettone: lo si legge e lo si toglie subito */
async ritorno(){if(!this.attivo)return 0;const w=cima(),q=new URLSearchParams(w.location.hash.slice(1)),e=q.get('error_description')||q.get('error');if(!q.get('access_token')&&!e)return 0;try{w.history.replaceState(null,'',w.location.pathname+w.location.search)}catch{}if(e){this.errore=dillo(e+' '+q.get('error'));return 0}try{const t=q.get('access_token'),u=await chiama('/auth/v1/user',{t});apri({access_token:t,refresh_token:q.get('refresh_token'),expires_in:q.get('expires_in'),user:u});return 1}catch(x){this.errore=x.message;return 0}},
con(p){const w=cima(),d=w.location.origin+w.location.pathname;w.location.href=C().url.replace(/\/$/,'')+'/auth/v1/authorize?provider='+encodeURIComponent(p)+'&redirect_to='+encodeURIComponent(d)},
async entra(email,password){apri(await chiama('/auth/v1/token?grant_type=password',{m:'POST',b:{email,password}}))},
/** torna true se si è già dentro, false se va confermata l'email */
async registra(email,password){const w=cima(),j=await chiama('/auth/v1/signup?redirect_to='+encodeURIComponent(w.location.origin+w.location.pathname),{m:'POST',b:{email,password}});if(j.access_token){apri(j);return true}if(j.identities&&!j.identities.length)throw new Error('Questa email ha già un account: accedi');return false},
async link(email){const w=cima();await chiama('/auth/v1/otp?redirect_to='+encodeURIComponent(w.location.origin+w.location.pathname),{m:'POST',b:{email,create_user:true}})},
async leggi(){const t=await valido();if(!t)return null;const r=await chiama('/rest/v1/salvataggi?select=dati&user_id=eq.'+ses.u.id,{t});return r?.[0]?.dati||null},
async scrivi(S,viva){if(!ses?.u||S.uid!=ses.u.id||!S.trav)return 0;const t=viva?ses.t:await valido();if(!t)return 0;await chiama('/rest/v1/salvataggi?on_conflict=user_id',{m:'POST',t,viva,h:{prefer:'resolution=merge-duplicates,return=minimal'},b:{user_id:ses.u.id,dati:S,aggiornato:new Date().toISOString()}});ult=Date.now();return 1},
/** chiamata a ogni salvataggio: spedisce al massimo ogni 25 secondi, senza mai far aspettare il gioco */
nuvola(S){if(!ses||inv)return;inv=setTimeout(()=>{inv=null;this.scrivi(S()).catch(()=>{})},Math.max(400,25e3-(Date.now()-ult)))},
async azzera(){const t=await valido();if(t)await chiama('/rest/v1/salvataggi?user_id=eq.'+ses.u.id,{m:'DELETE',t})},
async esci(){const t=ses?.t;tieni(null);if(t)chiama('/auth/v1/logout?scope=local',{m:'POST',t}).catch(()=>{})}};
/** quale salvataggio tenere: 'qui', 'nuvola', 'chiedi' oppure 'nuovo' */
export const scegli=(L,N,uid)=>{const l=!!L?.trav,n=!!N?.trav,mio=L?.uid==uid;if(l&&L.uid&&!mio)return n?'nuvola':'nuovo';if(!n)return 'qui';if(!l)return 'nuvola';if(mio)return(N.t||0)>(L.t||0)?'nuvola':'qui';return 'chiedi'};
