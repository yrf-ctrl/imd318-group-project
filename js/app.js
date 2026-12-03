// Kita Tolong Kita student portal (demo). Data lives in this browser's localStorage, so no database is needed.
const $=s=>document.querySelector(s),esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ADMIN="2024269854",fn=n=>{const p=String(n).split(" ");return /^(mohd\.?|muhammad|nur|nurul|siti)$/i.test(p[0])&&p[1]?p[0]+" "+p[1]:p[0]};
const SV={laundry:{n:"Laundry",p:5,c:1},ironing:{n:"Ironing",p:3,c:.5}},rm=n=>"RM "+n.toFixed(2);
const mk=(id,sid,name,phone,room)=>({id,sid,name,phone,room,email:sid+"@student.uitm.edu.my",g:"Male",cr:"2026-06-01T09:00"});
let D;try{D=JSON.parse(localStorage.ktk)}catch(e){}
if(!D||!D.users)D={users:[mk(1,"2024269854","Mohd Asyraf Razali","0137886757","DS"),mk(2,"2024211266","Mohd Khairul Idzwan","0146734569","DS"),mk(3,"2024222222","Syarafana","0198444119","TP1")],
provs:[{id:1,uid:1,name:"Mohd Asyraf",no:"0137886757",svc:"both",on:1},{id:2,uid:2,name:"Mohd Khairul Idzwan",no:"0146734569",svc:"both",on:1},{id:3,uid:3,name:"Syarafana",no:"0124453216",svc:"both",on:1}],
books:[{id:1,uid:1,pid:2,svc:"laundry",q:4,d:"2026-06-23T10:00",dd:"2026-06-24T10:00",n:"",st:"completed",paid:1,pt:"cash",cr:"2026-06-22T20:10"}]};
const save=()=>{try{localStorage.ktk=JSON.stringify(D)}catch(e){}},me=()=>D.users.find(u=>u.id==UID),nid=a=>Math.max(0,...a.map(x=>x.id))+1,now=()=>new Date().toISOString();
const bk=i=>D.books.find(b=>b.id==i),pv=i=>D.provs.find(p=>p.id==i),tot=b=>b.q*SV[b.svc].p+SV[b.svc].c;
// Pickup and delivery: a date plus a whole hour (no minutes), picked from a clock-style hour grid.
const HR=[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],hl=h=>(h%12||12)+(h<12?" AM":" PM"),z=n=>String(n).padStart(2,"0");
const fd=s=>{if(!s)return"-";const[d,t]=s.split("T");return new Date(d+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+(t?", "+hl(+t.slice(0,2)):"")};
const tp=(l,n,v)=>{const[d,t]=(v||"").split("T"),h=t?+t.slice(0,2):0;return `<fieldset class="tp"><legend>${l}</legend><input type="date" name="${n}d" value="${d||""}" min="${new Date().toLocaleDateString("en-CA")}" required aria-label="${l} date"><div class="hrs" role="radiogroup" aria-label="${l} hour">${HR.map(x=>`<input type="radio" name="${n}h" id="${n}${x}" value="${x}" ${x===h?"checked":""} required><label for="${n}${x}">${hl(x)}</label>`).join("")}</div></fieldset>`};
const mt=(d,n)=>d[n+"d"]+"T"+z(d[n+"h"])+":00",ck=d=>mt(d,"p")<mt(d,"r")?"":"Delivery must be after pickup.";
let B={s:1},M="",P,R,UID=null,PA=null,FD=null,FL="all";try{UID=sessionStorage.uid}catch(e){}
const pic=k=>`<div class="pic" data-n="${SV[k].n}"><img src="images/${k}.jpg" alt="${SV[k].n}" width="800" height="600" loading="lazy" decoding="async" onerror="this.remove()"></div>`;
const toast=m=>{let t=document.getElementById("tt");if(!t){t=document.createElement("div");t.id="tt";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t)}
const e=document.createElement("div");e.className="toast";e.textContent=m;t.appendChild(e);setTimeout(()=>{e.classList.add("out");setTimeout(()=>e.remove(),400)},3400)};
const er=()=>{const m=M;M="";if(!m)return"";if(m[0]!="!"){toast(m);return""}return `<p class="ok bad" role="alert">${esc(m.slice(1))}</p>`};
const nav=h=>{if(location.hash=="#"+h)go();else location.hash=h};
const f=(l,n,v,t,x)=>`<label>${l}<input name="${n}" type="${t||"text"}" value="${esc(v)}" ${x||""}></label>`;
const gs=v=>`<label>GENDER<select name="g">${["Male","Female"].map(o=>`<option ${o==v?"selected":""}>${o}</option>`).join("")}</select></label>`;
const TB=[["dash","Dashboard"],["book","Book"],["prov","Provider"],["profile","Profile"]],on=k=>R==k||(k=="book"&&R=="pay")||(k=="dash"&&R=="edit");
const tabs=()=>TB.map(([k,l])=>`<a class="${on(k)?"on":""}" href="#${k}"${on(k)?' aria-current="page"':""}>${l}</a>`).join("");
const hd=t=>`<div class="bar"><a class="lg" href="#home" title="Back to website">Kita Tolong Kita${t||""}</a><nav class="tabs" aria-label="Portal">${tabs()}</nav><span><em>${esc(fn(me().name))}</em><button class="bt" data-a="th" aria-label="Toggle theme">Theme</button><button class="bt" data-a="lo">Logout</button></span></div><nav class="dock" aria-label="Portal">${tabs()}</nav>`;
const tag=b=>`<span class="tag ${b.st}">${b.st=="done"?"ready to confirm":b.st}</span>${b.paid||b.st=="cancelled"?"":" <small>unpaid</small>"}`;
// popups
const modal=(t,h,y,yl,tn)=>{$("#md").innerHTML=`<div class="modal" data-a="bg"><div class="box ${tn||""}" role="dialog" aria-modal="true" aria-label="${esc(t)}"><h2>${t}</h2><div class="mb">${h}</div><p class="mf"><button class="bt2" data-a="x">Cancel</button><button class="btn ${tn=="danger"?"dg":""}" data-a="${y}">${yl}</button></p></div></div>`;const b=$("#md .btn");if(b)b.focus()};
const succ=(t,m)=>{$("#md").innerHTML=`<div class="modal" data-a="bg"><div class="box" role="dialog" aria-modal="true" aria-label="${esc(t)}"><svg class="chk" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><h2>${t}</h2><div class="mb"><p>${m}</p></div><p class="mf"><button class="btn" data-a="x">Done</button></p></div></div>`;const b=$("#md .btn");if(b)b.focus()};
const CF={
 lo:()=>["Log out?","You will return to the website.","Log out"],
 cancel:i=>["Cancel booking #"+i+"?","This cannot be undone. The provider will no longer see this order.","Yes, cancel","danger"],
 drop:i=>["Drop order #"+i+"?","The customer's booking will be cancelled.","Drop order","danger"],
 acc:i=>["Accept order #"+i+"?","You agree to collect at the pickup hour and deliver on the delivery date.","Accept order"],
 done:i=>["Mark order #"+i+" as done?","The customer will be asked to confirm they received their clothes.","Mark as done"],
 fin:i=>["Confirm completed?","Only confirm if you have received your clothes for booking #"+i+".","Yes, completed"],
 tog:i=>{const p=pv(i);return [p.on?"Go inactive?":"Go active?",p.on?"You will stop receiving new orders.":"Students will be able to book you again.",p.on?"Go inactive":"Go active"]}};
const stat=(a)=>`<div class="stats">${a.map(([n,l,c])=>`<div class="sc ${c||""}"><b>${n}</b><span>${l}</span></div>`).join("")}</div>`;
const bc=(x,who,acts)=>`<article class="bc"><div class="bi">${pic(x.svc)}</div><div class="bm"><div class="bt1"><h3>${SV[x.svc].n} <small>×${x.q}</small></h3>${tag(x)}</div><p class="who" title="${esc(who)}">${esc(who)}</p><div class="when"><span><small>Pickup</small>${fd(x.d)}</span><i aria-hidden="true">→</i><span><small>Delivery</small>${fd(x.dd)}</span></div></div><div class="bs"><b>${rm(tot(x))}</b><div class="ba">${acts}</div></div></article>`;
const hero=(g,s,extra)=>`<section class="hc"><div><small>${g}</small><h2>${s}</h2></div>${extra||""}</section>`;
const flt=l=>{const cnt=k=>l.filter(x=>k=="all"||(k=="pending"&&x.st=="pending")||(k=="active"&&(x.st=="processing"||x.st=="done"))||(k=="completed"&&x.st=="completed")).length;return `<div class="chips" role="tablist">${[["all","All"],["pending","Pending"],["active","Active"],["completed","Completed"]].map(([k,n])=>`<button class="${FL==k?"on":""}" data-a="flt" data-i="${k}">${n} <small>${cnt(k)}</small></button>`).join("")}</div>`};
const fl=l=>l.filter(x=>FL=="all"||(FL=="pending"&&x.st=="pending")||(FL=="active"&&(x.st=="processing"||x.st=="done"))||(FL=="completed"&&x.st=="completed"));
const V={
login:()=>`<div class="split"><div class="l"><small>Student services platform</small><h1>Kita<br>Tolong<br><em>Kita.</em></h1><p>A community-driven service platform built for students, by students.</p><div class="st"><b>5000+<small>Students</small></b><b>2026<small>Since</small></b><b>99.99%<small>Satisfaction</small></b></div></div><div class="r"><form data-f="login"><small>Welcome back</small><h2>Sign in to your account</h2><p>Enter your Student ID to open your own dashboard.</p>${er()}${f("STUDENT ID","sid","","text",'placeholder="e.g. 2023123456" required autocomplete="username"')}<button class="pb">Sign in</button><p>Don’t have an account? <a href="#signup">Create one</a></p><p><a href="#home">&larr; Back to website</a></p></form></div></div>`,
signup:()=>`<div class="split"><div class="l"><small>Student services platform</small><h1>Kita<br>Tolong<br><em>Kita.</em></h1><p>Join students already helping each other on campus.</p><small>How it works</small><p>1. Create your account with your Student ID.<br>2. Choose laundry or ironing.<br>3. Pick your pickup and delivery hour, then track it from your dashboard.</p></div><div class="r"><form data-f="signup"><a href="#login">&larr; Back to Sign In</a><h2>Create your account</h2>${er()}${f("STUDENT ID","sid",P&&P.sid||"","text","required")}${f("FULL NAME","name","","text","required")}${f("EMAIL ADDRESS","email","","email","required")}${f("PHONE NUMBER","phone","","text","required")}${gs()}${f("ROOM / BLOCK","room","","text","required")}<button class="pb">Create account</button></form></div></div>`,
dash:(a,u)=>{const b=D.books.filter(x=>x.uid==u.id).reverse(),h=new Date().getHours(),g=h<12?"Good morning":h<18?"Good afternoon":"Good evening",spent=b.filter(x=>x.paid&&x.st!="cancelled").reduce((s,x)=>s+tot(x),0),pn=x=>"Provider: "+pv(x.pid).name,
act=x=>x.st=="pending"?(x.paid?"":`<a class="bt2 gd" href="#pay/${x.id}">Pay now</a>`)+`<a class="bt2" href="#edit/${x.id}">Edit</a><button class="bt2 dg" data-a="cancel" data-i="${x.id}">Cancel</button>`:x.st=="done"?`<button class="bt2 gd" data-a="fin" data-i="${x.id}">Confirm completed</button>`:"",
l=fl(b),isA=u.sid==ADMIN;
return hd()+`<main>${er()}${hero(g,esc(fn(u.name))+".",`<a class="pb" href="#book">Book a service</a>`)}${stat([[b.length,"Bookings"],[b.filter(x=>x.st=="pending").length,"Pending","y"],[b.filter(x=>x.st=="completed").length,"Completed","g"],[rm(spent),"Total spent"]])}
<div class="qa"><a href="#book"><i>+</i><b>Book a service</b><small>Laundry or ironing</small></a><a href="#prov"><i>◈</i><b>Provider dashboard</b><small>Earn from orders</small></a><a href="#profile"><i>◉</i><b>My profile</b><small>Update your details</small></a>${isA?`<a href="admin.html" class="adm"><i>◆</i><b>Admin area</b><small>Transactions and database</small></a>`:""}</div>
<div class="g2"><section class="cd"><h3>My profile</h3><dl class="pf"><div><dt>Student ID</dt><dd>${esc(u.sid)}</dd></div><div><dt>Full name</dt><dd title="${esc(u.name)}">${esc(u.name)}</dd></div><div><dt>Email</dt><dd title="${esc(u.email)}">${esc(u.email)}</dd></div><div><dt>Phone</dt><dd>${esc(u.phone)}</dd></div><div><dt>Room / block</dt><dd>${esc(u.room)}</dd></div></dl></section>
<section class="cd"><h3>Next step</h3><p>${b.some(x=>x.st=="pending"&&!x.paid)?"You have an unpaid booking. Open it below and tap <b>Pay now</b>.":b.some(x=>x.st=="done")?"A provider finished your order. Confirm it below once your clothes arrive.":"Everything is up to date. Book your next wash whenever you are ready."}</p></section></div>
<section class="cd"><div class="hh"><h3>My bookings</h3>${flt(b)}</div>${l.length?`<div class="bl">${l.map(x=>bc(x,pn(x),act(x))).join("")}</div>`:`<p class="mt">Nothing here yet.</p>`}</section></main>`},
book:(a,u)=>{const s=B.s||1,ps=D.provs.filter(p=>p.on&&p.uid!=u.id&&(p.svc=="both"||p.svc==B.svc)),sv=SV[B.svc]||{},
stp=`<div class="stp">${["Service","Provider","Details"].map((x,i)=>`<i class="${s>i+1?"dn":s==i+1?"on":""}"><b>${i+1}</b>${x}</i>`).join("")}</div>`,
bkl=s>1?`<a class="bk" href="#" data-a="bk" data-i="${s-1}">&larr; Back</a>`:"";
return hd()+`<main>${er()}<h2>Book a service</h2><p class="sub">Three quick steps. You can go back at any time.</p>${stp}${bkl}`+(s==1?`<div class="cards">${Object.entries(SV).map(([k,x])=>`<div class="opt" tabindex="0" data-a="svc" data-i="${k}">${pic(k)}<div class="ob"><h3>${x.n}</h3><p>${rm(x.p)} per piece<br><small>+ ${rm(x.c)} service charge</small></p></div></div>`).join("")}</div>`:s==2?`<div class="cards">${ps.map(p=>`<div class="opt pr" tabindex="0" data-a="pv" data-i="${p.id}"><i class="av">${esc(p.name[0])}</i><div class="ob"><h3>${esc(p.name)}</h3><p><small>${esc(p.no)} · ${p.svc}</small></p></div></div>`).join("")||"<p>No providers are available right now.</p>"}</div>`:`<div class="two"><form data-f="book">${f("NUMBER OF CLOTHES","q",1,"number","min=1 max=50 required")}${tp("Pickup","p")}${tp("Delivery","r")}<label>NOTES<textarea name="n" rows="3" placeholder="e.g. Handle with care, no dryer"></textarea></label><p class="ok bad fe" hidden role="alert"></p><button class="pb">Review order</button></form><aside class="cd sum">${pic(B.svc)}<h3>Your order</h3><p><b>${sv.n}</b><br>${esc(pv(B.pid).name)}<br>${rm(sv.p)} per piece + ${rm(sv.c)} charge</p></aside></div>`)+`</main>`},
pay:(a,u)=>{const b=bk(a),p=pv(b.pid),s=SV[b.svc],r=(x,y)=>`<tr><td>${x}</td><td>${y}</td></tr>`;
return hd()+`<main>${er()}<h2>Payment</h2><p class="sub">Review your order and choose how to pay.</p><section class="cd"><h3>Order summary</h3><div class="tw"><table>${r("Booking ID","#"+b.id)+r("Service",s.n)+r("Provider",esc(p.name))+r("Quantity",b.q+" pieces")+r("Pickup",fd(b.d))+r("Delivery",fd(b.dd))+r("Price per piece",rm(s.p))+r("Service charge",rm(s.c))}<tr><th>Total amount</th><th>${rm(tot(b))}</th></tr></table></div></section><h3 class="sh">Payment method</h3><div class="cards two-c"><div class="opt ${B.pm=="qr"?"on":""}" tabindex="0" data-a="pm" data-i="qr"><div class="ob"><h3>QR payment</h3><p><small>Scan the QR code (demo)</small></p></div></div><div class="opt ${B.pm=="cash"?"on":""}" tabindex="0" data-a="pm" data-i="cash"><div class="ob"><h3>Cash</h3><p><small>Pay the provider directly</small></p></div></div></div>${B.pm=="qr"?`<p class="cd">Scan the QR code to pay ${rm(tot(b))} (demo only).</p>`:B.pm=="cash"?`<p class="cd">Please pay ${rm(tot(b))} to ${esc(p.name)} (${esc(p.no)}) on the pickup date.</p>`:""}<form data-f="pay" data-i="${b.id}"><button class="pb">Confirm payment</button></form></main>`},
prov:(a,u)=>{const p=D.provs.find(x=>x.uid==u.id);if(!p)return V.regprov(a,u);const o=D.books.filter(b=>b.pid==p.id).reverse(),
ac=x=>x.st=="pending"?`<button class="bt2 gd" data-a="acc" data-i="${x.id}">Accept</button><button class="bt2 dg" data-a="drop" data-i="${x.id}">Drop</button>`:x.st=="processing"?`<button class="bt2 gd" data-a="done" data-i="${x.id}">Mark as done</button>`:"",
cu=x=>{const c=D.users.find(c=>c.id==x.uid);return "Customer: "+c.name+" · "+c.room};
return hd(" · Provider")+`<main>${er()}${hero("Provider dashboard",esc(p.name),`<button class="pb ${p.on?"":"off"}" data-a="tog" data-i="${p.id}">${p.on?"Active · tap to pause":"Inactive · tap to go active"}</button>`)}<p class="note"><b>How orders work:</b> new order, accept or drop, do the service, mark as done. Accept an order before you mark it done.</p>${stat([[o.length,"Orders"],[o.filter(x=>x.st=="pending").length,"Pending","y"],[o.filter(x=>x.st=="completed").length,"Completed","g"],[rm(o.filter(x=>x.paid&&x.st!="cancelled").reduce((s,x)=>s+tot(x),0)),"Earnings"]])}
<section class="cd"><div class="hh"><h3>Incoming orders</h3>${flt(o)}</div>${fl(o).length?`<div class="bl">${fl(o).map(x=>bc(x,cu(x),ac(x))).join("")}</div>`:`<p class="mt">No orders here yet.</p>`}</section></main>`},
regprov:(a,u)=>hd()+`<main>${er()}<h2>Become a service provider</h2><p class="sub">Offer laundry or ironing to fellow students and start earning.</p><p class="cd">Earn extra income from fellow UiTM Rembau students. Choose your own service, switch active or inactive any time, and accept only the orders that fit your schedule.</p><form data-f="rp">${f("DISPLAY NAME","name",u.name,"text","required")}${f("CONTACT NUMBER","no",u.phone,"text","required")}<label>SERVICE OFFERED<select name="svc"><option value="laundry">Laundry</option><option value="ironing">Ironing</option><option value="both">Laundry &amp; Ironing</option></select></label><button class="pb">Register as provider</button></form><p><a href="#dash">&larr; Back to dashboard</a></p></main>`,
profile:(a,u)=>hd()+`<main>${er()}<h2>Edit profile</h2><p class="sub">Update your personal details below.</p><form data-f="prof">${f("STUDENT ID (cannot be changed)","x",u.sid,"text","disabled")}${f("FULL NAME","name",u.name,"text","required")}${f("EMAIL ADDRESS","email",u.email,"email","required")}${f("PHONE NUMBER","phone",u.phone,"text","required")}${gs(u.g)}${f("ROOM / BLOCK","room",u.room,"text","required")}<button class="pb">Save changes</button></form></main>`,
edit:(a,u)=>{const b=bk(a);if(!b||b.st!="pending"||b.uid!=u.id)return M="!Only pending bookings can be edited.",location.hash="dash","";const s=SV[b.svc];
return hd()+`<main><p><a href="#dash">&larr; Back to dashboard</a></p><h2>Update booking #${b.id}</h2><p class="sub">You can edit this booking while it is still pending.</p><section class="cd"><dl class="pf"><div><dt>Service</dt><dd>${s.n}</dd></div><div><dt>Provider</dt><dd>${esc(pv(b.pid).name)}</dd></div><div><dt>Price per piece</dt><dd>${rm(s.p)}</dd></div></dl></section><form data-f="edit" data-i="${b.id}">${f("NUMBER OF CLOTHES","q",b.q,"number","min=1 max=50 required")}${tp("Pickup","p",b.d)}${tp("Delivery","r",b.dd)}<label>NOTES<textarea name="n" rows="3">${esc(b.n)}</textarea></label><p class="ok bad fe" hidden role="alert"></p><button class="pb">Review changes</button></form></main>`}};
function go(){const h=location.hash.slice(1),[r,a]=h.split("/"),u=me(),p=$("#portal"),on=!!V[r];p.hidden=!on;document.body.style.overflow=on?"hidden":"";if(!on)return;
if(r!=R){B={s:1};R=r}if(r=="login")P=null;
if(!u&&r!="login"&&r!="signup")return nav("login");if(u&&(r=="login"||r=="signup"))return nav("dash");
try{$("#app").innerHTML=V[r](a,u);p.scrollTop=0}catch(e){nav("dash")}}
const set=(i,o,m)=>{Object.assign(bk(i),o);save();if(m)toast(m);go()};
const sumRows=b=>`<dl class="pf one"><div><dt>Service</dt><dd>${SV[b.svc].n} × ${b.q}</dd></div><div><dt>Provider</dt><dd>${esc(pv(b.pid).name)}</dd></div><div><dt>Pickup</dt><dd>${fd(b.d)}</dd></div><div><dt>Delivery</dt><dd>${fd(b.dd)}</dd></div><div><dt>Total</dt><dd><b>${rm(tot(b))}</b></dd></div></dl>`;
function act(a,i){const c=()=>$("#md").innerHTML="",u=me();
switch(a){
case"th":return window.ktkTheme&&window.ktkTheme();
case"lo":UID=null;try{sessionStorage.clear()}catch(e){}toast("You are logged out. See you soon.");return nav("home");
case"ok":{c();D.users.push({id:nid(D.users),sid:P.sid.trim(),name:P.name,phone:P.phone,room:P.room,email:P.email,g:P.g,cr:now()});save();M="Account created. Please sign in.";return nav("login")}
case"svc":B={svc:i,s:2};return go();
case"pv":B.pid=+i;B.s=3;return go();
case"bk":B.s=+i;return go();
case"pm":B.pm=i;return go();
case"flt":FL=i;return go();
case"tog":{const p=pv(i);p.on=p.on?0:1;save();toast(p.on?"You are active. Orders can reach you.":"You are inactive.");return go()}
case"cancel":return set(i,{st:"cancelled"},"Booking #"+i+" cancelled.");
case"drop":return set(i,{st:"cancelled"},"Order #"+i+" dropped.");
case"acc":return set(i,{st:"processing"},"Order #"+i+" accepted.");
case"done":return set(i,{st:"done"},"Order #"+i+" marked as done.");
case"fin":return set(i,{st:"completed"},"Thank you. Booking #"+i+" completed.");
case"bk2":{c();const id=nid(D.books);D.books.push({id,uid:u.id,pid:B.pid,svc:B.svc,q:+FD.q,d:mt(FD,"p"),dd:mt(FD,"r"),n:FD.n,st:"pending",paid:0,cr:now()});save();toast("Order #"+id+" placed. One last step: payment.");return nav("pay/"+id)}
case"ed2":{c();Object.assign(bk(FD.i),{q:+FD.q,d:mt(FD,"p"),dd:mt(FD,"r"),n:FD.n});save();toast("Booking updated.");return nav("dash")}
case"pay2":{Object.assign(bk(FD.i),{paid:1,pt:B.pm});save();nav("dash");return succ("Payment confirmed","Booking #"+FD.i+" is now with the provider. You will see it move to Active once they accept.")}
case"prof2":{c();Object.assign(u,{name:FD.name,email:FD.email,phone:FD.phone,g:FD.g,room:FD.room});save();toast("Profile saved.");return nav("dash")}
case"rp2":{c();D.provs.push({id:nid(D.provs),uid:u.id,name:FD.name,no:FD.no,svc:FD.svc,on:1,cr:now()});save();toast("You are now a provider.");return nav("prov")}}}
document.addEventListener("click",e=>{const t=e.target.closest("[data-a]");if(!t)return;const a=t.dataset.a,i=t.dataset.i,c=()=>$("#md").innerHTML="";
if(a=="bg"){if(e.target===t)c();return}
e.preventDefault();
if(a=="x")return c();
if(a=="yes"){c();return act(PA.a,PA.i)}
if(CF[a]){PA={a,i};const[ti,m,yl,tn]=CF[a](i);return modal(ti,`<p>${m}</p>`,"yes",yl,tn)}
act(a,i)});
document.addEventListener("keydown",e=>{if(e.key=="Escape")$("#md").innerHTML="";if((e.key=="Enter"||e.key==" ")&&e.target.classList&&e.target.classList.contains("opt")){e.preventDefault();e.target.click()}});
const bad=(fm,m)=>{const x=fm.querySelector(".fe");if(x){x.textContent=m;x.hidden=false}};
document.addEventListener("submit",e=>{e.preventDefault();const fm=e.target,d=Object.fromEntries(new FormData(fm)),k=fm.dataset.f,u=me(),i=fm.dataset.i;
if(k=="login"){const x=D.users.find(y=>y.sid==d.sid.trim());if(!x){P={sid:d.sid.trim()};M="No account found for that ID yet. Create one in under a minute.";return nav("signup")}UID=x.id;try{sessionStorage.uid=x.id}catch(e){}M="Welcome back, "+fn(x.name)+".";return nav("dash")}
if(k=="signup"){if(D.users.some(y=>y.sid==d.sid.trim())){M="!That Student ID is already registered.";return go()}P=d;return modal("Review your details",`<dl class="pf one"><div><dt>Student ID</dt><dd>${esc(d.sid)}</dd></div><div><dt>Name</dt><dd>${esc(d.name)}</dd></div><div><dt>Email</dt><dd title="${esc(d.email)}">${esc(d.email)}</dd></div><div><dt>Phone and room</dt><dd>${esc(d.phone)} · ${esc(d.room)}</dd></div></dl>`,"ok","Create account")}
if(k=="prof"){FD=d;return modal("Save your changes?","<p>Your profile will be updated everywhere in the portal.</p>","prof2","Save changes")}
if(k=="book"){const m=ck(d);if(m)return bad(fm,m);FD=d;return modal("Confirm your order",sumRows({svc:B.svc,q:+d.q,pid:B.pid,d:mt(d,"p"),dd:mt(d,"r")}),"bk2","Place order")}
if(k=="pay"){if(!B.pm){M="!Please choose a payment method.";return go()}FD={i};const b=bk(i);return modal("Confirm payment?",`<p>You are paying <b>${rm(tot(b))}</b> by <b>${B.pm=="qr"?"QR code":"cash"}</b> for booking #${i}.</p>`,"pay2","Yes, pay")}
if(k=="edit"){const m=ck(d);if(m)return bad(fm,m);FD=Object.assign({i},d);return modal("Update booking #"+i+"?","<p>The provider will see the new quantity and times.</p>","ed2","Save changes")}
if(k=="rp"){FD=d;return modal("Register as a provider?","<p>Students will be able to book you for <b>"+esc(d.svc)+"</b>. You can pause any time.</p>","rp2","Register")}});
addEventListener("hashchange",go);go();
