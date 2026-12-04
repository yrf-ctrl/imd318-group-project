/* =====================================================================
   KITA TOLONG KITA | WEBSITE SCRIPT (js/script.js)
   What this file does for the public website (the portal is js/app.js):
   1. Setup ............ shortcuts and saved choices (language, theme)
   2. Language ......... English / Malay / Mandarin text (T) and apply()
   3. Theme ............ light and dark mode
   4. Sign in + menu ... header button and the phone menu
   5. Team cards ....... five cards with photo, name and corporate title
   6. Reveal + tilt .... fade-up on scroll, 3D tilt on cards
   7. Scroll scene ..... progress bar, hero parallax, washing machine zoom
   ===================================================================== */
(function(){
/* ---------- 2. LANGUAGE: T holds all website text. data-t="key" in index.html picks a line. ---------- */
var T={
en:{n_process:"How it works",n_services:"Services",n_about:"About",n_team:"Team",n_contact:"Contact",signin:"Sign in",dash:"Dashboard",
eye:"Established 2026 · UiTM Rembau",h1:"Fresh clothes, from one student to another.",sub:"Laundry and ironing by verified students on campus. You choose the pickup hour and the delivery hour.",cta:"Book a service",cta2:"See how it works",
cd_t:"Your booking",cd_p:"Pickup",cd_d:"Delivery",cd_tot:"Total",
pr_e:"How it works",pr_h:"From your door, and back again.",pr_s:"Keep scrolling",
k1:"Pickup",k1d:"We collect at the hour you choose.",k2:"Care",k2d:"Washed or ironed by a verified UiTM student.",k3:"Delivery",k3d:"Returned to your room on the date you set.",
s_e:"Services",s_h:"Two services. Your timing.",s1:"Laundry",s1d:"Washed, dried and folded with care, then returned to your room.",s2:"Ironing",s2d:"Shirts, baju kurung and uniforms, pressed and ready to wear.",s3:"Pickup and delivery",s3d:"Pick a date and an hour for both. No minutes, no fuss.",s3p:"Your hour",
a_e:"About",a_h:"Students helping students.",a_p:"Kita Tolong Kita connects students who need laundry or ironing with fellow students who have the time.",v1h:"Trust",v1:"Every provider is a verified UiTM student.",v2h:"Clarity",v2:"Fixed prices, and a clear status on every booking.",v3h:"Community",v3:"Income stays within the campus.",
t_e:"Team",t_h:"The people behind it.",t_p:"Five students, one company, established 2026.",r_ceo:"Chief Executive Officer",r_cto:"Chief Technology Officer",r_coo:"Chief Operations Officer",r_cfo:"Chief Financial Officer",r_cdo:"Chief Design Officer",
c_e:"Contact",c_h:"Ready when you are.",c_p:"Questions about a booking? Write to us and we will reply within one day.",upd:"Last updated:"},
ms:{n_process:"Cara ia berfungsi",n_services:"Perkhidmatan",n_about:"Tentang",n_team:"Pasukan",n_contact:"Hubungi",signin:"Log masuk",dash:"Papan pemuka",
eye:"Ditubuhkan 2026 · UiTM Rembau",h1:"Pakaian segar, daripada pelajar untuk pelajar.",sub:"Dobi dan seterika oleh pelajar yang disahkan di kampus. Anda pilih jam ambil dan jam hantar.",cta:"Tempah perkhidmatan",cta2:"Lihat caranya",
cd_t:"Tempahan anda",cd_p:"Ambil",cd_d:"Hantar",cd_tot:"Jumlah",
pr_e:"Cara ia berfungsi",pr_h:"Dari pintu anda, dan kembali.",pr_s:"Teruskan tatal",
k1:"Ambil",k1d:"Kami ambil pada jam yang anda pilih.",k2:"Dijaga",k2d:"Dibasuh atau diseterika oleh pelajar UiTM yang disahkan.",k3:"Hantar",k3d:"Dihantar ke bilik anda pada tarikh yang anda tetapkan.",
s_e:"Perkhidmatan",s_h:"Dua perkhidmatan. Masa anda.",s1:"Dobi",s1d:"Dibasuh, dikeringkan dan dilipat dengan teliti, kemudian dihantar ke bilik anda.",s2:"Seterika",s2d:"Kemeja, baju kurung dan pakaian seragam, siap dipakai.",s3:"Ambil dan hantar",s3d:"Pilih tarikh dan jam untuk kedua-duanya. Tiada minit, tiada leceh.",s3p:"Jam pilihan anda",
a_e:"Tentang",a_h:"Pelajar membantu pelajar.",a_p:"Kita Tolong Kita menghubungkan pelajar yang memerlukan dobi atau seterika dengan rakan yang berkelapangan.",v1h:"Kepercayaan",v1:"Setiap penyedia ialah pelajar UiTM yang disahkan.",v2h:"Jelas",v2:"Harga tetap dan status yang jelas pada setiap tempahan.",v3h:"Komuniti",v3:"Pendapatan kekal dalam kampus.",
t_e:"Pasukan",t_h:"Orang di sebaliknya.",t_p:"Lima pelajar, satu syarikat, ditubuhkan 2026.",r_ceo:"Ketua Pegawai Eksekutif",r_cto:"Ketua Pegawai Teknologi",r_coo:"Ketua Pegawai Operasi",r_cfo:"Ketua Pegawai Kewangan",r_cdo:"Ketua Pegawai Reka Bentuk",
c_e:"Hubungi",c_h:"Kami sedia bila anda sedia.",c_p:"Ada soalan tentang tempahan? Tulis kepada kami dan kami balas dalam sehari.",upd:"Dikemas kini:"},
zh:{n_process:"如何运作",n_services:"服务",n_about:"关于",n_team:"团队",n_contact:"联系",signin:"登录",dash:"控制台",
eye:"创立于2026年 · UiTM Rembau",h1:"同学之间，焕然一新。",sub:"由校园内经过验证的学生提供洗衣与熨烫。取件和送回的时间，由您来定。",cta:"预约服务",cta2:"了解流程",
cd_t:"您的预约",cd_p:"取件",cd_d:"送回",cd_tot:"合计",
pr_e:"如何运作",pr_h:"从您的门口出发，再回到您身边。",pr_s:"继续向下滚动",
k1:"取件",k1d:"在您选择的时间上门取件。",k2:"护理",k2d:"由经过验证的UiTM学生洗涤或熨烫。",k3:"送回",k3d:"在您设定的日期送回宿舍。",
s_e:"服务",s_h:"两项服务，时间由您定。",s1:"洗衣",s1d:"用心洗净、烘干并折好，送回您的房间。",s2:"熨烫",s2d:"衬衫、马来传统服装和制服，熨好即穿。",s3:"取件与送回",s3d:"为两者选择日期和整点时间，无需分钟，简单省心。",s3p:"您选的时间",
a_e:"关于",a_h:"学生互助。",a_p:"Kita Tolong Kita 把需要洗衣或熨烫的学生，与有空闲时间的同学连接起来。",v1h:"信任",v1:"每位服务者都是经过验证的UiTM学生。",v2h:"清晰",v2:"价格固定，每次预约状态一目了然。",v3h:"社群",v3:"收入留在校园内。",
t_e:"团队",t_h:"幕后的人。",t_p:"五位学生，一家公司，创立于2026年。",r_ceo:"首席执行官",r_cto:"首席技术官",r_coo:"首席运营官",r_cfo:"首席财务官",r_cdo:"首席设计官",
c_e:"联系",c_h:"随时为您服务。",c_p:"对预约有疑问？给我们留言，我们会在一天内回复。",upd:"最后更新："}};
/* ---------- 1. SETUP ---------- */
var de=document.documentElement;
function $(i){return document.getElementById(i)}
function cl(x){return x<0?0:x>1?1:x}
var L="en",th="light";
try{L=localStorage.getItem("ktk_l")||"en";th=localStorage.getItem("ktk_th")||"light"}catch(e){}
if(!T[L])L="en";
function logged(){try{return !!sessionStorage.getItem("uid")}catch(e){return false}}
// apply(): writes the chosen language into every element that has data-t
function apply(){de.lang=L==="zh"?"zh-Hans":L;
document.querySelectorAll("[data-t]").forEach(function(e){e.textContent=T[L][e.dataset.t]||""});
document.querySelectorAll("[data-l]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===L)});
$("signin").textContent=T[L][logged()?"dash":"signin"]}
/* ---------- 3. THEME: sets data-theme="light|dark" on <html>; CSS does the rest ---------- */
function setTheme(x){th=x;de.dataset.theme=x;$("theme").setAttribute("aria-pressed",x==="dark");
var m=document.querySelector("meta[name=theme-color]");if(m)m.content=x==="dark"?"#0b0818":"#f8f5ef";try{localStorage.setItem("ktk_th",x)}catch(e){}}
window.ktkLang=function(x){L=x;apply()};   // called by the portal so both stay in the same language
window.ktkTheme=function(){setTheme(th==="dark"?"light":"dark")};
$("theme").onclick=window.ktkTheme;
document.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){L=b.dataset.l;try{localStorage.setItem("ktk_l",L)}catch(e){}apply()}});
/* ---------- 4. SIGN IN BUTTON + PHONE MENU ---------- */
$("signin").onclick=function(){location.hash=logged()?"dash":"login"};
addEventListener("hashchange",function(){$("signin").textContent=T[L][logged()?"dash":"signin"]});
// mobile menu
var hdr=document.querySelector("header"),mn=$("mn");
mn.onclick=function(){var o=hdr.classList.toggle("open");mn.setAttribute("aria-expanded",o)};
document.querySelectorAll("#nav a").forEach(function(a){a.onclick=function(){hdr.classList.remove("open");mn.setAttribute("aria-expanded",false)}});
/* ---------- 5. TEAM CARDS ---------- */
// team cards: photo (images/members/<name>.jpg), name, short title and full corporate title
var TEAM=[["asyraf","Asyraf","CEO","r_ceo"],["sazaril","Sazaril","CTO","r_cto"],["syukri","Syukri","COO","r_coo"],["idzwan","Idzwan","CFO","r_cfo"],["amirul","Amirul","CDO","r_cdo"]];
var tm=$("team5");TEAM.forEach(function(m,i){var d=document.createElement("div");d.className="m rv";d.style.setProperty("--d",(i*.08)+"s");
d.innerHTML='<div class="ph" data-n="Photo"><img src="images/members/'+m[0]+'.jpg" alt="'+m[1]+'" width="600" height="800" loading="lazy" decoding="async" onerror="this.remove()"></div><h3>'+m[1]+'</h3><span class="ab">'+m[2]+'</span><p data-t="'+m[3]+'"></p>';tm.appendChild(d)});
/* ---------- 6. REVEAL ON SCROLL + 3D TILT ---------- */
// reveal on scroll
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)})}else document.querySelectorAll(".rv").forEach(function(e){e.classList.add("in")});
// 3D tilt on pointer devices
if(matchMedia("(hover:hover) and (pointer:fine)").matches)document.querySelectorAll("[data-tilt]").forEach(function(el){
var host=el.classList.contains("tilt")?el.parentNode:el;
host.addEventListener("pointermove",function(e){var r=host.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty("--ry",(x*14).toFixed(1));el.style.setProperty("--rx",(-y*14).toFixed(1))});
host.addEventListener("pointerleave",function(){el.style.setProperty("--ry",0);el.style.setProperty("--rx",0)})});
/* ---------- 7. SCROLL SCENE ----------
   p = how far through the washing-machine section you are (0 to 1).
   0.00-0.16 the machine straightens   0.00-0.52 the camera zooms into the door
   0.05-0.45 water rises               0.46-1.00 three captions fade in one by one */
// scroll: progress bar, hero parallax and the washing machine zoom
var sc=$("process"),pg=$("pg"),hero=$("home"),busy=false,K=8,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
// ease(): smooth start and end for the zoom
function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
// win(): 0 -> 1 -> 0 curve used to fade each caption in and out
function win(p,a,b,c,d){return p<a||p>d?0:p<b?(p-a)/(b-a):p<=c?1:1-(p-c)/(d-c)}
// measure(): works out how much to scale so the door fills the screen
function measure(){var door=sc.querySelector(".door").offsetWidth;if(door)K=Math.max(innerWidth,innerHeight)*1.3/door-1;sc.style.setProperty("--k",K.toFixed(2))}
// frame(): runs once per animation frame while scrolling and updates the CSS variables
function frame(){busy=false;var y=scrollY,vh=innerHeight,max=de.scrollHeight-vh;
pg.style.transform="scaleX("+(max>0?y/max:0)+")";
if(y<vh*1.2)hero.style.setProperty("--sy",y|0);
if(still)return;
var r=sc.getBoundingClientRect();if(r.bottom<-80||r.top>vh+80)return;
var p=cl(-r.top/(r.height-vh)),s=sc.style;
s.setProperty("--z",ease(cl(p/.52)).toFixed(4));s.setProperty("--r",(p*900).toFixed(1));
s.setProperty("--wl",(.12+.5*cl((p-.05)/.4)).toFixed(3));s.setProperty("--u",(1-cl(p/.16)).toFixed(3));s.setProperty("--ti",(1-cl(p/.15)).toFixed(3));
s.setProperty("--c1",win(p,.46,.54,.62,.68).toFixed(3));s.setProperty("--c2",win(p,.66,.73,.8,.86).toFixed(3));s.setProperty("--c3",win(p,.84,.9,1,1.01).toFixed(3))}
function tick(){if(!busy){busy=true;requestAnimationFrame(frame)}}
addEventListener("scroll",tick,{passive:true});addEventListener("resize",function(){measure();tick()});
setTheme(th);apply();measure();frame();
})();
