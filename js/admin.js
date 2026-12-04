/* =====================================================================
   KITA TOLONG KITA | ADMIN AREA (js/admin.js)
   Opens only for the main admin account, then asks for the secret code.
   It reads the same browser data as the student portal (localStorage "ktk").
   NOTE: front-end only, so it keeps casual visitors out but is not real security.
   Flow: blocked() -> gate() -> app() with tabs ov / tx / us / pr / raw
   ===================================================================== */
(function(){
var ADMIN="2024269854",PW="6767";
function $(s){return document.querySelector(s)}
// esc(): makes text safe to put inside HTML
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var SV={laundry:{n:"Laundry",p:5,c:1},ironing:{n:"Ironing",p:3,c:.5}};
function rm(n){return "RM "+n.toFixed(2)}
// tot(): price of one booking = qty x price + service charge
function tot(b){return b.q*SV[b.svc].p+SV[b.svc].c}
// fd(): date + hour like "10 Dec 2026, 9 AM"
function fd(s){if(!s)return "-";var p=s.split("T"),d=new Date(p[0]+"T00:00"),h=p[1]?+p[1].slice(0,2):null;return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+(h===null?"":", "+((h%12)||12)+(h<12?" AM":" PM"))}
// fc(): when something was created
function fc(s){return s?new Date(s).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"}):"Before tracking"}
var D=null,uid=null,TAB="ov",root=$("#a"),Q="",SF="all",tries=0,lock=0;
try{D=JSON.parse(localStorage.ktk)}catch(e){}
try{uid=sessionStorage.uid}catch(e){}
// user(): find a student by id
function user(id){return (D.users||[]).find(function(u){return u.id==id})}
// toast(): small message at the bottom
function toast(m){var t=document.createElement("div");t.className="a-toast";t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2800)}
// modal(): "are you sure" popup
function modal(t,m,yes,label){var el=$("#m");el.innerHTML='<div class="a-modal" id="mm"><div class="a-pop" role="dialog" aria-modal="true"><h2>'+t+'</h2><p>'+m+'</p><div class="a-act"><button class="a-b" id="mx">Cancel</button><button class="a-b g" id="my">'+label+'</button></div></div></div>';
$("#mx").onclick=function(){el.innerHTML=""};$("#my").onclick=function(){el.innerHTML="";yes()};$("#mm").onclick=function(e){if(e.target.id=="mm")el.innerHTML=""};$("#my").focus()}
// theme(): light / dark switch
function theme(){var d=document.documentElement;d.dataset.theme=d.dataset.theme=="dark"?"light":"dark";try{localStorage.setItem("ktk_th",d.dataset.theme)}catch(e){}}
// save(): downloads a file (JSON or CSV)
function save(name,text,type){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:type}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},500)}
// blocked(): shown to anyone who is not the main admin account
function blocked(){root.innerHTML='<div class="a-gate"><div class="a-box"><div class="a-lock">◆</div><h1>Restricted</h1><p>The admin area opens only from the main admin account. Sign in to the student portal first.</p><a class="a-b g" href="index.html#login" style="display:block">Go to sign in</a></div></div>'}
// gate(): the secret-code screen (wrong code shakes the box; 5 wrong tries lock it for 30 seconds)
function gate(){root.innerHTML='<div class="a-gate"><form class="a-box" id="gf"><div class="a-lock">◆</div><h1>Admin access</h1><p>Enter the secret code to continue.</p><input id="pw" type="password" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="Secret code" autofocus><div class="a-err" id="ge" role="alert"></div><button class="a-b g">Unlock</button><p style="margin:18px 0 0"><a href="index.html#dash" style="color:var(--gold)">&larr; Back to my dashboard</a></p></form></div>';
$("#gf").onsubmit=function(e){e.preventDefault();var now=Date.now();if(now<lock){$("#ge").textContent="Too many tries. Wait "+Math.ceil((lock-now)/1000)+"s.";return}
if($("#pw").value===PW){try{sessionStorage.adm="1"}catch(x){}app();toast("Welcome, admin.")}else{tries++;var b=$("#gf");b.classList.remove("a-shake");void b.offsetWidth;b.classList.add("a-shake");$("#pw").value="";if(tries>=5){lock=now+30000;tries=0;$("#ge").textContent="Locked for 30 seconds."}else $("#ge").textContent="That code is not right."}}}
// stats(): counts and totals used by the overview
function stats(){var U=D.users||[],P=D.provs||[],B=D.books||[],paid=B.filter(function(b){return b.paid&&b.st!="cancelled"});
var rev=paid.reduce(function(s,b){return s+tot(b)},0);
function c(s){return B.filter(function(b){return b.st==s}).length}
return{U:U,P:P,B:B,rev:rev,paid:paid.length,pending:c("pending"),active:c("processing")+c("done"),done:c("completed"),canc:c("cancelled")}}
// bars(): draws the little bar charts
function bars(rows){var m=Math.max.apply(null,rows.map(function(r){return r[1]}).concat([1]));return '<div class="a-bars">'+rows.map(function(r){return '<div class="a-r"><span>'+esc(r[0])+'</span><i><s style="width:'+(r[1]/m*100)+'%"></s></i><b>'+r[1]+'</b></div>'}).join("")+'</div>'}
// ov(): OVERVIEW tab (KPIs and charts)
function ov(s){var mon={};s.U.forEach(function(u){var k=u.cr?new Date(u.cr).toLocaleDateString("en-GB",{month:"short",year:"numeric"}):"Earlier";mon[k]=(mon[k]||0)+1});
var sv={laundry:0,ironing:0};s.B.forEach(function(b){sv[b.svc]++});
return '<h1>Overview</h1><p class="a-sub">Everything happening on the platform, from this browser\'s database.</p><div class="a-kpi"><div class="a-k hl"><span>Total sign-ups</span><b>'+s.U.length+'</b></div><div class="a-k"><span>Providers</span><b>'+s.P.length+'</b></div><div class="a-k"><span>Transactions</span><b>'+s.B.length+'</b></div><div class="a-k"><span>Revenue (paid)</span><b>'+rm(s.rev)+'</b></div><div class="a-k"><span>Avg order</span><b>'+rm(s.paid?s.rev/s.paid:0)+'</b></div></div>'
+'<div class="a-g2"><div class="a-card"><h3>Bookings by status</h3>'+bars([["Pending",s.pending],["Active",s.active],["Completed",s.done],["Cancelled",s.canc]])+'</div><div class="a-card"><h3>Services</h3>'+bars([["Laundry",sv.laundry],["Ironing",sv.ironing]])+'<h3 style="margin-top:22px">Sign-ups by month</h3>'+bars(Object.keys(mon).map(function(k){return [k,mon[k]]}))+'</div></div>'}
// tx(): TRANSACTIONS tab (every booking, with search and status filter)
function tx(s){var rows=s.B.slice().reverse().filter(function(b){var u=user(b.uid)||{},p=(s.P.find(function(x){return x.id==b.pid})||{}),t=(b.id+" "+u.name+" "+u.sid+" "+p.name+" "+SV[b.svc].n).toLowerCase();return(SF=="all"||b.st==SF)&&t.indexOf(Q.toLowerCase())>-1});
var sum=rows.reduce(function(a,b){return a+tot(b)},0);
return '<h1>Transactions</h1><p class="a-sub">Every booking, who made it and where it stands.</p><div class="a-tool"><input id="q" placeholder="Search name, ID, service" value="'+esc(Q)+'"><select id="sf">'+["all","pending","processing","done","completed","cancelled"].map(function(k){return '<option value="'+k+'"'+(SF==k?" selected":"")+'>'+(k=="all"?"All statuses":k)+'</option>'}).join("")+'</select><button class="a-b" id="csv">Export CSV</button></div>'
+'<div class="a-tw"><table class="a-t"><thead><tr><th>#</th><th>Created</th><th>Customer</th><th>Provider</th><th>Service</th><th class="num">Qty</th><th class="num">Amount</th><th>Payment</th><th>Status</th><th>Pickup</th><th>Delivery</th></tr></thead><tbody>'+rows.map(function(b){var u=user(b.uid)||{name:"?"},p=s.P.find(function(x){return x.id==b.pid})||{name:"?"};
return '<tr><td>'+b.id+'</td><td>'+fc(b.cr)+'</td><td>'+esc(u.name)+'<br><small style="color:var(--mute)">'+esc(u.sid)+'</small></td><td>'+esc(p.name)+'</td><td>'+SV[b.svc].n+'</td><td class="num">'+b.q+'</td><td class="num">'+rm(tot(b))+'</td><td>'+(b.paid?"Paid · "+esc(b.pt||"-"):"Unpaid")+'</td><td><span class="a-pill '+b.st+'">'+b.st+'</span></td><td>'+fd(b.d)+'</td><td>'+fd(b.dd)+'</td></tr>'}).join("")+'</tbody></table></div><div class="a-foot"><span>'+rows.length+' transactions</span><span>Value shown: '+rm(sum)+'</span></div>'}
// us(): USERS tab (the database of everyone who signed up)
function us(s){var rows=s.U.filter(function(u){return (u.sid+" "+u.name+" "+u.email+" "+u.phone).toLowerCase().indexOf(Q.toLowerCase())>-1});
return '<h1>Database · Users</h1><p class="a-sub">Everyone who has signed up ('+s.U.length+').</p><div class="a-tool"><input id="q" placeholder="Search name, ID, email" value="'+esc(Q)+'"></div><div class="a-tw"><table class="a-t"><thead><tr><th>ID</th><th>Student ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Room</th><th>Gender</th><th>Joined</th><th class="num">Bookings</th><th class="num">Spent</th><th>Provider</th></tr></thead><tbody>'+rows.map(function(u){var b=s.B.filter(function(x){return x.uid==u.id}),sp=b.filter(function(x){return x.paid&&x.st!="cancelled"}).reduce(function(a,x){return a+tot(x)},0);
return '<tr><td>'+u.id+'</td><td>'+esc(u.sid)+'</td><td>'+esc(u.name)+'</td><td class="em" title="'+esc(u.email)+'">'+esc(u.email)+'</td><td>'+esc(u.phone)+'</td><td>'+esc(u.room)+'</td><td>'+esc(u.g)+'</td><td>'+fc(u.cr)+'</td><td class="num">'+b.length+'</td><td class="num">'+rm(sp)+'</td><td>'+(s.P.some(function(p){return p.uid==u.id})?"Yes":"No")+'</td></tr>'}).join("")+'</tbody></table></div>'}
// pr(): PROVIDERS tab
function pr(s){return '<h1>Database · Providers</h1><p class="a-sub">Students offering laundry or ironing ('+s.P.length+').</p><div class="a-tw"><table class="a-t"><thead><tr><th>ID</th><th>Name</th><th>Account</th><th>Phone</th><th>Service</th><th>Status</th><th class="num">Orders</th><th class="num">Earnings</th></tr></thead><tbody>'+s.P.map(function(p){var o=s.B.filter(function(b){return b.pid==p.id}),e=o.filter(function(b){return b.paid&&b.st!="cancelled"}).reduce(function(a,b){return a+tot(b)},0),u=user(p.uid)||{};
return '<tr><td>'+p.id+'</td><td>'+esc(p.name)+'</td><td>'+esc(u.sid||"-")+'</td><td>'+esc(p.no)+'</td><td>'+esc(p.svc)+'</td><td>'+(p.on?"Active":"Inactive")+'</td><td class="num">'+o.length+'</td><td class="num">'+rm(e)+'</td></tr>'}).join("")+'</tbody></table></div>'}
// raw(): RAW DATA tab (the stored JSON)
function raw(){return '<h1>Raw database</h1><p class="a-sub">The exact data stored in this browser.</p><pre class="a-raw">'+esc(JSON.stringify(D,null,2))+'</pre>'}
// app(): draws the whole admin screen and wires every button
function app(){var s=stats(),T=[["ov","Overview"],["tx","Transactions"],["us","Users"],["pr","Providers"],["raw","Raw data"]];
var body={ov:ov,tx:tx,us:us,pr:pr,raw:raw}[TAB](s);
root.innerHTML='<div class="a-bar"><div class="a-wrap"><div class="a-logo">Kita Tolong Kita <em>Admin</em></div><nav class="a-tabs" aria-label="Admin">'+T.map(function(t){return '<button data-t="'+t[0]+'" class="'+(TAB==t[0]?"on":"")+'">'+t[1]+'</button>'}).join("")+'</nav><div class="a-act"><button class="a-b" id="th">Theme</button><button class="a-b" id="ex">Export JSON</button><button class="a-b r" id="rs">Reset demo</button><a class="a-b" href="index.html#dash">Dashboard</a><button class="a-b g" id="lk">Lock</button></div></div></div><main class="a-main"><div class="a-wrap">'+body+'</div></main>';
root.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){TAB=b.dataset.t;Q="";SF="all";app()}});
$("#th").onclick=theme;
$("#ex").onclick=function(){modal("Export the database?","This downloads every user, provider and booking as a JSON file.",function(){save("ktk-database.json",JSON.stringify(D,null,2),"application/json");toast("Database exported.")},"Download")};
$("#lk").onclick=function(){modal("Lock the admin area?","You will need the secret code to come back.",function(){try{sessionStorage.removeItem("adm")}catch(e){}gate()},"Lock")};
$("#rs").onclick=function(){modal("Reset all demo data?","This deletes every account, provider and booking stored in this browser. It cannot be undone.",function(){modal("Are you really sure?","Last chance. All data on this device will be erased.",function(){try{localStorage.removeItem("ktk");sessionStorage.clear()}catch(e){}location.href="index.html#login"},"Erase everything")},"Continue")};
var q=$("#q");if(q){q.oninput=function(){Q=q.value;var p=q.selectionStart;app();var n=$("#q");n.focus();n.setSelectionRange(p,p)}}
var sf=$("#sf");if(sf)sf.onchange=function(){SF=sf.value;app()};
var cv=$("#csv");if(cv)cv.onclick=function(){modal("Export transactions?","A CSV file of all bookings will be downloaded.",function(){var r=[["id","created","customer","student_id","provider","service","qty","amount","paid","method","status","pickup","delivery"]];(D.books||[]).forEach(function(b){var u=user(b.uid)||{},p=(D.provs||[]).find(function(x){return x.id==b.pid})||{};r.push([b.id,b.cr||"",u.name,u.sid,p.name,b.svc,b.q,tot(b).toFixed(2),b.paid?"yes":"no",b.pt||"",b.st,b.d,b.dd||""])});
save("ktk-transactions.csv",r.map(function(x){return x.map(function(c){return '"'+String(c==null?"":c).replace(/"/g,'""')+'"'}).join(",")}).join("\n"),"text/csv");toast("CSV exported.")},"Download")}}
var ok=false;try{ok=sessionStorage.adm==="1"}catch(e){}
var u=D&&D.users&&D.users.find(function(x){return x.id==uid});
if(!D||!u||u.sid!==ADMIN)blocked();else if(ok)app();else gate();
})();
