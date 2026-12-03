// Marketing site: language, theme and team cards. The booking portal lives in app.js.
(function(){
var T={
en:{n_about:"About",n_services:"Services",n_book:"Book",n_team:"Team",n_contact:"Contact",signin:"Sign in",h1:"Help, from one student to another.",sub:"Laundry and ironing by trusted students at UiTM Rembau. Book in three steps.",cta:"Book a service",est:"Established 2026",
a_h:"Students helping students",a_p:"Kita Tolong Kita connects students who need laundry or ironing done with fellow students who have the time. Every booking is simple, fair and on campus.",v1h:"Trust",v1:"Every provider is a verified UiTM student.",v2h:"Clarity",v2:"Fixed prices, and a clear status on every booking.",v3h:"Community",v3:"Income stays within the campus.",
s_h:"Services",s1:"Wash and fold",s1d:"Washed, dried and folded, ready in 24 hours.",s2:"Ironing",s2d:"Shirts, baju kurung and uniforms, pressed and hung.",s3:"Wash and iron",s3d:"The full service in one booking.",
t_h:"The team",t_p:"Five students, one company, established 2026.",o0:"Group leader",o1:"Operations",o2:"Technology",o3:"Design",o4:"Finance",
c_h:"Contact",c_p:"Questions about a booking? Write to us and we will reply within one day.",upd:"Last updated:"},
ms:{n_about:"Tentang",n_services:"Perkhidmatan",n_book:"Tempah",n_team:"Pasukan",n_contact:"Hubungi",signin:"Log masuk",h1:"Bantuan daripada pelajar, untuk pelajar.",sub:"Dobi dan seterika oleh pelajar yang dipercayai di UiTM Rembau. Tempah dalam tiga langkah.",cta:"Tempah perkhidmatan",est:"Ditubuhkan 2026",
a_h:"Pelajar membantu pelajar",a_p:"Kita Tolong Kita menghubungkan pelajar yang memerlukan dobi atau seterika dengan rakan pelajar yang berkelapangan. Setiap tempahan mudah, adil dan di dalam kampus.",v1h:"Kepercayaan",v1:"Setiap penyedia ialah pelajar UiTM yang disahkan.",v2h:"Jelas",v2:"Harga tetap dan status yang jelas pada setiap tempahan.",v3h:"Komuniti",v3:"Pendapatan kekal dalam kampus.",
s_h:"Perkhidmatan",s1:"Basuh dan lipat",s1d:"Dibasuh, dikeringkan dan dilipat, siap dalam 24 jam.",s2:"Seterika",s2d:"Kemeja, baju kurung dan pakaian seragam, siap digantung.",s3:"Basuh dan seterika",s3d:"Perkhidmatan penuh dalam satu tempahan.",
t_h:"Pasukan",t_p:"Lima pelajar, satu syarikat, ditubuhkan 2026.",o0:"Ketua kumpulan",o1:"Operasi",o2:"Teknologi",o3:"Reka bentuk",o4:"Kewangan",
c_h:"Hubungi kami",c_p:"Ada soalan tentang tempahan? Tulis kepada kami dan kami balas dalam sehari.",upd:"Dikemas kini:"},
zh:{n_about:"关于",n_services:"服务",n_book:"预约",n_team:"团队",n_contact:"联系",signin:"登录",h1:"学生帮助学生。",sub:"由UiTM Rembau值得信赖的学生提供洗衣与熨烫服务。三步即可预约。",cta:"预约服务",est:"创立于2026年",
a_h:"学生互助",a_p:"Kita Tolong Kita 把需要洗衣或熨烫的学生，与有空闲时间的同学连接起来。每次预约都简单、公平，并在校园内完成。",v1h:"信任",v1:"每位服务者都是经过验证的UiTM学生。",v2h:"清晰",v2:"价格固定，每次预约状态一目了然。",v3h:"社群",v3:"收入留在校园内。",
s_h:"服务",s1:"洗衣与折叠",s1d:"洗净、烘干并折好，24小时内完成。",s2:"熨烫",s2d:"衬衫、马来传统服装和制服，熨好并挂起。",s3:"洗衣加熨烫",s3d:"一次预约，全套服务。",
t_h:"团队",t_p:"五位学生，一家公司，创立于2026年。",o0:"组长",o1:"运营",o2:"技术",o3:"设计",o4:"财务",
c_h:"联系我们",c_p:"对预约有疑问？给我们留言，我们会在一天内回复。",upd:"最后更新："}};
function $(i){return document.getElementById(i)}
var L="en",th="light";
try{L=localStorage.getItem("ktk_l")||"en";th=localStorage.getItem("ktk_th")||"light"}catch(e){}
if(!T[L])L="en";
function apply(){document.documentElement.lang=L==="zh"?"zh-Hans":L;
document.querySelectorAll("[data-t]").forEach(function(e){e.textContent=T[L][e.dataset.t]||""});
document.querySelectorAll("[data-l]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===L)})}
function setTheme(x){th=x;document.documentElement.dataset.theme=x;$("theme").setAttribute("aria-pressed",x==="dark");
var m=document.querySelector("meta[name=theme-color]");if(m)m.content=x==="dark"?"#0d0a22":"#fbf9f5";try{localStorage.setItem("ktk_th",x)}catch(e){}}
window.ktkTheme=function(){setTheme(th==="dark"?"light":"dark")};
$("theme").onclick=window.ktkTheme;
document.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){L=b.dataset.l;try{localStorage.setItem("ktk_l",L)}catch(e){}apply()}});
$("signin").onclick=function(){var u=null;try{u=sessionStorage.getItem("uid")}catch(e){}location.hash=u?"dash":"login"};
var tm=$("team5");for(var i=1;i<=5;i++){var d=document.createElement("div");d.className="m";d.innerHTML='<div class="ph">Photo</div><h3>Member '+i+'</h3><p>'+(i===1?"Group leader":"Role")+'</p>';tm.appendChild(d)}
setTheme(th);apply();
})();