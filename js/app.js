/* =====================================================================
   KITA TOLONG KITA | STUDENT PORTAL  (js/app.js)
   What this file is: the whole student app (sign in, book, pay, provider).
   It is a demo, so data is saved in the browser (localStorage key "ktk").

   MAP OF THIS FILE
   1. Setup and data ........ constants, demo accounts, load and save
   2. Language .............. English, Malay and Mandarin text + t()
   3. Date and hour helpers . pickup and delivery pickers (no minutes)
   4. Small UI helpers ...... toast, popups, call box, cards
   5. Views ................. one function per screen (login ... edit)
   6. Router ................ go() shows the screen that matches the URL
   7. Actions ............... what each button does (act)
   8. Events ................ click, keyboard and form listeners
   ===================================================================== */

/* ---------- 1. SETUP AND DATA ---------- */
const $=s=>document.querySelector(s);                      // short for querySelector
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); // stops HTML injection
const ADMIN="2024269854";                                   // only this student ID sees the Admin area link
const fn=n=>{const p=String(n).split(" ");return /^(mohd\.?|muhammad|nur|nurul|siti)$/i.test(p[0])&&p[1]?p[0]+" "+p[1]:p[0]}; // first name for greetings
const SV={laundry:{p:5,c:1},ironing:{p:3,c:.5}};            // p = price per piece, c = service charge
const rm=n=>"RM "+n.toFixed(2);                             // money format
const mk=(id,sid,name,phone,room)=>({id,sid,name,phone,room,email:sid+"@student.uitm.edu.my",g:"Male",cr:"2026-06-01T09:00"});
let D;try{D=JSON.parse(localStorage.ktk)}catch(e){}         // D = the whole database (users, provs, books)
if(!D||!D.users)D={                                         // first run: create demo data
 users:[mk(1,"2024269854","Mohd Asyraf Razali","0137886757","DS"),mk(2,"2024211266","Mohd Khairul Idzwan","0146734569","DS"),mk(3,"2024222222","Syarafana","0198444119","TP1")],
 provs:[{id:1,uid:1,name:"Mohd Asyraf",no:"0137886757",svc:"both",on:1},{id:2,uid:2,name:"Mohd Khairul Idzwan",no:"0146734569",svc:"both",on:1},{id:3,uid:3,name:"Syarafana",no:"0124453216",svc:"both",on:1}],
 books:[{id:1,uid:1,pid:2,svc:"laundry",q:4,d:"2026-06-23T10:00",dd:"2026-06-24T10:00",n:"",st:"completed",paid:1,pt:"cash",cr:"2026-06-22T20:10"}]};
const save=()=>{try{localStorage.ktk=JSON.stringify(D)}catch(e){}};          // write the database
const me=()=>D.users.find(u=>u.id==UID);                                      // the signed-in student
const nid=a=>Math.max(0,...a.map(x=>x.id))+1;                                 // next free id
const now=()=>new Date().toISOString();
const bk=i=>D.books.find(b=>b.id==i),pv=i=>D.provs.find(p=>p.id==i);          // find a booking / provider
const tot=b=>b.q*SV[b.svc].p+SV[b.svc].c;                                     // booking total
let B={s:1},M="",P,R,UID=null,PA=null,FD=null,FL="all";                       // B booking flow, M message, R route, PA pending action, FD form data, FL filter
try{UID=sessionStorage.uid}catch(e){}                                         // who is signed in (this tab only)

/* ---------- 2. LANGUAGE (English, Malay, Mandarin) ---------- */
const I={
en:{sp:"Student services platform",tag:"A community-driven service platform built for students, by students.",stu:"Students",since:"Since",sat:"Satisfaction",
wb:"Welcome back",si_t:"Sign in to your account",si_s:"Enter your Student ID to open your own dashboard.",sid:"Student ID",si:"Sign in",noacc:"Don’t have an account?",mk:"Create one",bw:"Back to website",
joinp:"Join students already helping each other on campus.",how:"How it works",st1:"1. Create your account with your Student ID.",st2:"2. Choose laundry or ironing.",st3:"3. Pick your pickup and delivery hour, then track it from your dashboard.",
bsi:"Back to sign in",su_t:"Create your account",name:"Full name",email:"Email address",phone:"Phone number",gender:"Gender",male:"Male",female:"Female",room:"Room / block",su:"Create account",
t_dash:"Dashboard",t_book:"Book",t_prov:"Provider",t_prof:"Profile",theme:"Theme",logout:"Logout",
gm:"Good morning",ga:"Good afternoon",ge:"Good evening",bk:"Book a service",s_bk:"Bookings",s_pe:"Pending",s_co:"Completed",s_sp:"Total spent",
q1s:"Laundry or ironing",q2:"Provider dashboard",q2s:"Earn from orders",q3:"My profile",q3s:"Update your details",q4:"Admin area",q4s:"Transactions and database",
mp:"My profile",email2:"Email",phone2:"Phone",ns:"Next step",n1:"You have an unpaid booking. Open it below and tap Pay now.",n2:"A provider finished your order. Confirm it below once your clothes arrive.",n3:"Everything is up to date. Book your next wash whenever you are ready.",
mb:"My bookings",f_all:"All",f_pe:"Pending",f_ac:"Active",f_co:"Completed",ne:"Nothing here yet.",pl:"Provider: {0}",pu:"Pickup",de:"Delivery",pay:"Pay now",edit:"Edit",cxl:"Cancel",fin:"Confirm completed",call:"Call",
st_pending:"pending",st_processing:"accepted",st_done:"ready to confirm",st_completed:"completed",st_cancelled:"cancelled",unp:"unpaid",
bsub:"Three quick steps. You can go back at any time.",ss1:"Service",ss2:"Provider",ss3:"Details",back:"Back",ipp:"{0} per piece",plus:"+ {0} service charge",noprov:"No providers are available right now.",
f_q:"Number of clothes",f_nt:"Notes",f_ph:"e.g. Handle with care, no dryer",rev:"Review order",yo:"Your order",ppc:"{0} per piece + {1} charge",ad:"date",ah:"hour",
cl_t:"Call {0}",cl_s:"Tap the button to ring this number.",cl_go:"Call now",cl_cp:"Copy number",cl_ok:"Number copied.",close:"Close",
pt:"Payment",ps:"Review your order and choose how to pay.",os:"Order summary",r_id:"Booking ID",r_sv:"Service",r_pv:"Provider",r_qt:"Quantity",pcs:"{0} pieces",r_pp:"Price per piece",r_sc:"Service charge",r_tt:"Total amount",
pm:"Payment method",qr:"QR payment",qrs:"Scan the QR code (demo)",cash:"Cash",cashs:"Pay the provider directly",qrt:"Scan the QR code to pay {0} (demo only).",cat:"Please pay {0} to {1} ({2}) on the pickup date.",cpay:"Confirm payment",
pd:"Provider dashboard",act1:"Active · tap to pause",act0:"Inactive · tap to go active",how_o:"How orders work:",how_t:"new order, accept or drop, do the service, mark as done. Accept an order before you mark it done.",
s_or:"Orders",s_ea:"Earnings",io:"Incoming orders",cust:"Customer: {0} · {1}",acc:"Accept",drop:"Drop",md:"Mark as done",
rp_t:"Become a service provider",rp_s:"Offer laundry or ironing to fellow students and start earning.",rp_b:"Earn extra income from fellow UiTM Rembau students. Choose your own service, switch active or inactive any time, and accept only the orders that fit your schedule.",
dn:"Display name",cn:"Contact number",so:"Service offered",o_l:"Laundry",o_i:"Ironing",o_b:"Laundry & Ironing",rp:"Register as provider",bd:"Back to dashboard",
pf_t:"Edit profile",pf_s:"Update your personal details below.",idn:"Student ID (cannot be changed)",sv:"Save changes",ed_t:"Update booking #{0}",ed_s:"You can edit this booking while it is still pending.",only:"Only pending bookings can be edited.",rvc:"Review changes",
lo_t:"Log out?",lo_m:"You will return to the website.",lo_y:"Log out",ca_t:"Cancel booking #{0}?",ca_m:"This cannot be undone. The provider will no longer see this order.",ca_y:"Yes, cancel",
dr_t:"Drop order #{0}?",dr_m:"The customer’s booking will be cancelled.",dr_y:"Drop order",ac_t:"Accept order #{0}?",ac_m:"You agree to collect at the pickup hour and deliver on the delivery date.",ac_y:"Accept order",
do_t:"Mark order #{0} as done?",do_m:"The customer will be asked to confirm they received their clothes.",do_y:"Mark as done",fi_t:"Confirm completed?",fi_m:"Only confirm if you have received your clothes for booking #{0}.",fi_y:"Yes, completed",
tg0_t:"Go inactive?",tg0_m:"You will stop receiving new orders.",tg0_y:"Go inactive",tg1_t:"Go active?",tg1_m:"Students will be able to book you again.",tg1_y:"Go active",
co_t:"Confirm your order",co_y:"Place order",total:"Total",pc_t:"Confirm payment?",pc_m:"You are paying {0} by {1} for booking #{2}.",pc_y:"Yes, pay",m_qr:"QR code",m_cash:"cash",
ps_t:"Payment confirmed",ps_m:"Booking #{0} is now with the provider. You will see it move to Active once they accept.",done:"Done",
sp_t:"Save your changes?",sp_m:"Your profile will be updated everywhere in the portal.",ub_t:"Update booking #{0}?",ub_m:"The provider will see the new quantity and times.",
rg_t:"Register as a provider?",rg_m:"Students will be able to book you for {0}. You can pause any time.",rg_y:"Register",rd_t:"Review your details",rd_pr:"Phone and room",
t_out:"You are logged out. See you soon.",t_wel:"Welcome back, {0}.",t_cre:"Account created. Please sign in.",t_noa:"No account found for that ID yet. Create one in under a minute.",t_dup:"That Student ID is already registered.",
t_on:"You are active. Orders can reach you.",t_off:"You are inactive.",t_cx:"Booking #{0} cancelled.",t_dr:"Order #{0} dropped.",t_ac:"Order #{0} accepted.",t_do:"Order #{0} marked as done.",t_fi:"Thank you. Booking #{0} completed.",
t_pl:"Order #{0} placed. One last step: payment.",t_up:"Booking updated.",t_ps:"Profile saved.",t_rp:"You are now a provider.",t_dv:"Delivery must be after pickup.",t_pm:"Please choose a payment method."},
ms:{sp:"Platform perkhidmatan pelajar",tag:"Platform perkhidmatan berasaskan komuniti, dibina oleh pelajar untuk pelajar.",stu:"Pelajar",since:"Sejak",sat:"Kepuasan",
wb:"Selamat kembali",si_t:"Log masuk ke akaun anda",si_s:"Masukkan ID Pelajar untuk membuka papan pemuka anda sendiri.",sid:"ID Pelajar",si:"Log masuk",noacc:"Belum ada akaun?",mk:"Daftar sekarang",bw:"Kembali ke laman web",
joinp:"Sertai pelajar yang saling membantu di kampus.",how:"Cara ia berfungsi",st1:"1. Cipta akaun dengan ID Pelajar anda.",st2:"2. Pilih dobi atau seterika.",st3:"3. Pilih jam ambil dan hantar, kemudian jejak dari papan pemuka anda.",
bsi:"Kembali ke log masuk",su_t:"Cipta akaun anda",name:"Nama penuh",email:"Alamat e-mel",phone:"Nombor telefon",gender:"Jantina",male:"Lelaki",female:"Perempuan",room:"Bilik / blok",su:"Cipta akaun",
t_dash:"Papan pemuka",t_book:"Tempah",t_prov:"Penyedia",t_prof:"Profil",theme:"Tema",logout:"Log keluar",
gm:"Selamat pagi",ga:"Selamat petang",ge:"Selamat malam",bk:"Tempah perkhidmatan",s_bk:"Tempahan",s_pe:"Menunggu",s_co:"Selesai",s_sp:"Jumlah dibelanjakan",
q1s:"Dobi atau seterika",q2:"Papan pemuka penyedia",q2s:"Cari pendapatan daripada tempahan",q3:"Profil saya",q3s:"Kemas kini butiran anda",q4:"Kawasan admin",q4s:"Transaksi dan pangkalan data",
mp:"Profil saya",email2:"E-mel",phone2:"Telefon",ns:"Langkah seterusnya",n1:"Anda ada tempahan yang belum dibayar. Buka di bawah dan tekan Bayar sekarang.",n2:"Penyedia telah siap. Sahkan di bawah apabila pakaian anda tiba.",n3:"Semuanya terkini. Tempah basuhan seterusnya bila-bila masa.",
mb:"Tempahan saya",f_all:"Semua",f_pe:"Menunggu",f_ac:"Aktif",f_co:"Selesai",ne:"Belum ada apa-apa di sini.",pl:"Penyedia: {0}",pu:"Ambil",de:"Hantar",pay:"Bayar sekarang",edit:"Ubah",cxl:"Batal",fin:"Sahkan selesai",call:"Telefon",
st_pending:"menunggu",st_processing:"diterima",st_done:"sedia disahkan",st_completed:"selesai",st_cancelled:"dibatalkan",unp:"belum dibayar",
bsub:"Tiga langkah mudah. Anda boleh kembali bila-bila masa.",ss1:"Perkhidmatan",ss2:"Penyedia",ss3:"Butiran",back:"Kembali",ipp:"{0} sehelai",plus:"+ caj perkhidmatan {0}",noprov:"Tiada penyedia tersedia sekarang.",
f_q:"Bilangan pakaian",f_nt:"Nota",f_ph:"cth. Berhati-hati, jangan guna pengering",rev:"Semak tempahan",yo:"Tempahan anda",ppc:"{0} sehelai + caj {1}",ad:"tarikh",ah:"jam",
cl_t:"Telefon {0}",cl_s:"Tekan butang untuk menelefon nombor ini.",cl_go:"Telefon sekarang",cl_cp:"Salin nombor",cl_ok:"Nombor disalin.",close:"Tutup",
pt:"Pembayaran",ps:"Semak tempahan dan pilih cara bayar.",os:"Ringkasan tempahan",r_id:"ID tempahan",r_sv:"Perkhidmatan",r_pv:"Penyedia",r_qt:"Kuantiti",pcs:"{0} helai",r_pp:"Harga sehelai",r_sc:"Caj perkhidmatan",r_tt:"Jumlah",
pm:"Kaedah bayaran",qr:"Bayaran QR",qrs:"Imbas kod QR (demo)",cash:"Tunai",cashs:"Bayar terus kepada penyedia",qrt:"Imbas kod QR untuk membayar {0} (demo sahaja).",cat:"Sila bayar {0} kepada {1} ({2}) pada tarikh ambil.",cpay:"Sahkan pembayaran",
pd:"Papan pemuka penyedia",act1:"Aktif · tekan untuk jeda",act0:"Tidak aktif · tekan untuk aktif",how_o:"Cara tempahan berfungsi:",how_t:"tempahan baru, terima atau gugur, laksanakan, tandakan selesai. Terima tempahan sebelum menandakannya selesai.",
s_or:"Tempahan",s_ea:"Pendapatan",io:"Tempahan masuk",cust:"Pelanggan: {0} · {1}",acc:"Terima",drop:"Gugur",md:"Tandakan selesai",
rp_t:"Jadi penyedia perkhidmatan",rp_s:"Tawarkan dobi atau seterika kepada rakan pelajar dan mula menjana pendapatan.",rp_b:"Jana pendapatan tambahan daripada pelajar UiTM Rembau. Pilih perkhidmatan anda, tukar aktif atau tidak aktif bila-bila masa, dan terima hanya tempahan yang sesuai dengan jadual anda.",
dn:"Nama paparan",cn:"Nombor perhubungan",so:"Perkhidmatan ditawarkan",o_l:"Dobi",o_i:"Seterika",o_b:"Dobi & Seterika",rp:"Daftar sebagai penyedia",bd:"Kembali ke papan pemuka",
pf_t:"Ubah profil",pf_s:"Kemas kini butiran peribadi anda di bawah.",idn:"ID Pelajar (tidak boleh diubah)",sv:"Simpan perubahan",ed_t:"Kemas kini tempahan #{0}",ed_s:"Anda boleh ubah tempahan ini selagi ia menunggu.",only:"Hanya tempahan yang menunggu boleh diubah.",rvc:"Semak perubahan",
lo_t:"Log keluar?",lo_m:"Anda akan kembali ke laman web.",lo_y:"Log keluar",ca_t:"Batalkan tempahan #{0}?",ca_m:"Tindakan ini tidak boleh dibuat asal. Penyedia tidak lagi nampak tempahan ini.",ca_y:"Ya, batalkan",
dr_t:"Gugurkan tempahan #{0}?",dr_m:"Tempahan pelanggan akan dibatalkan.",dr_y:"Gugurkan",ac_t:"Terima tempahan #{0}?",ac_m:"Anda bersetuju mengambil pada jam ambil dan menghantar pada tarikh hantar.",ac_y:"Terima tempahan",
do_t:"Tandakan tempahan #{0} selesai?",do_m:"Pelanggan akan diminta mengesahkan pakaian telah diterima.",do_y:"Tandakan selesai",fi_t:"Sahkan selesai?",fi_m:"Sahkan hanya jika pakaian untuk tempahan #{0} telah diterima.",fi_y:"Ya, selesai",
tg0_t:"Jadi tidak aktif?",tg0_m:"Anda tidak akan menerima tempahan baru.",tg0_y:"Tidak aktif",tg1_t:"Jadi aktif?",tg1_m:"Pelajar boleh menempah anda semula.",tg1_y:"Aktifkan",
co_t:"Sahkan tempahan anda",co_y:"Buat tempahan",total:"Jumlah",pc_t:"Sahkan pembayaran?",pc_m:"Anda membayar {0} secara {1} untuk tempahan #{2}.",pc_y:"Ya, bayar",m_qr:"kod QR",m_cash:"tunai",
ps_t:"Pembayaran disahkan",ps_m:"Tempahan #{0} kini bersama penyedia. Ia akan bertukar kepada Aktif apabila diterima.",done:"Selesai",
sp_t:"Simpan perubahan?",sp_m:"Profil anda akan dikemas kini di seluruh portal.",ub_t:"Kemas kini tempahan #{0}?",ub_m:"Penyedia akan nampak kuantiti dan masa baharu.",
rg_t:"Daftar sebagai penyedia?",rg_m:"Pelajar boleh menempah anda untuk {0}. Anda boleh jeda bila-bila masa.",rg_y:"Daftar",rd_t:"Semak butiran anda",rd_pr:"Telefon dan bilik",
t_out:"Anda telah log keluar. Jumpa lagi.",t_wel:"Selamat kembali, {0}.",t_cre:"Akaun dicipta. Sila log masuk.",t_noa:"Belum ada akaun untuk ID itu. Daftar dalam masa kurang seminit.",t_dup:"ID Pelajar itu sudah didaftarkan.",
t_on:"Anda aktif. Tempahan boleh sampai kepada anda.",t_off:"Anda tidak aktif.",t_cx:"Tempahan #{0} dibatalkan.",t_dr:"Tempahan #{0} digugurkan.",t_ac:"Tempahan #{0} diterima.",t_do:"Tempahan #{0} ditandakan selesai.",t_fi:"Terima kasih. Tempahan #{0} selesai.",
t_pl:"Tempahan #{0} dibuat. Satu langkah lagi: bayaran.",t_up:"Tempahan dikemas kini.",t_ps:"Profil disimpan.",t_rp:"Anda kini penyedia.",t_dv:"Tarikh hantar mesti selepas tarikh ambil.",t_pm:"Sila pilih kaedah bayaran."},
zh:{sp:"学生服务平台",tag:"由学生为学生打造的社群服务平台。",stu:"学生",since:"创立",sat:"满意度",
wb:"欢迎回来",si_t:"登录您的账户",si_s:"输入学号，进入您自己的控制台。",sid:"学号",si:"登录",noacc:"还没有账户？",mk:"立即注册",bw:"返回网站",
joinp:"加入在校园里互相帮助的同学。",how:"如何运作",st1:"1. 用学号创建账户。",st2:"2. 选择洗衣或熨烫。",st3:"3. 选择取件和送回的时间，并在控制台中跟踪。",
bsi:"返回登录",su_t:"创建您的账户",name:"全名",email:"电子邮箱",phone:"电话号码",gender:"性别",male:"男",female:"女",room:"房间 / 楼栋",su:"创建账户",
t_dash:"控制台",t_book:"预约",t_prov:"服务者",t_prof:"个人资料",theme:"主题",logout:"退出",
gm:"早上好",ga:"下午好",ge:"晚上好",bk:"预约服务",s_bk:"预约",s_pe:"待处理",s_co:"已完成",s_sp:"累计消费",
q1s:"洗衣或熨烫",q2:"服务者控制台",q2s:"通过订单赚取收入",q3:"我的资料",q3s:"更新您的信息",q4:"管理区",q4s:"交易与数据库",
mp:"我的资料",email2:"邮箱",phone2:"电话",ns:"下一步",n1:"您有一笔未付款的预约。请在下方打开并点击“立即付款”。",n2:"服务者已完成订单。收到衣物后请在下方确认。",n3:"一切都已更新。准备好后随时预约下一次洗衣。",
mb:"我的预约",f_all:"全部",f_pe:"待处理",f_ac:"进行中",f_co:"已完成",ne:"这里还没有内容。",pl:"服务者：{0}",pu:"取件",de:"送回",pay:"立即付款",edit:"编辑",cxl:"取消",fin:"确认完成",call:"拨打",
st_pending:"待处理",st_processing:"已接单",st_done:"待确认",st_completed:"已完成",st_cancelled:"已取消",unp:"未付款",
bsub:"只需三步，随时可以返回上一步。",ss1:"服务",ss2:"服务者",ss3:"详情",back:"返回",ipp:"每件 {0}",plus:"+ 服务费 {0}",noprov:"目前没有可用的服务者。",
f_q:"衣物数量",f_nt:"备注",f_ph:"例如：小心处理，不要烘干",rev:"检查订单",yo:"您的订单",ppc:"每件 {0} + 服务费 {1}",ad:"日期",ah:"时间",
cl_t:"致电 {0}",cl_s:"点击按钮拨打此号码。",cl_go:"立即拨打",cl_cp:"复制号码",cl_ok:"号码已复制。",close:"关闭",
pt:"付款",ps:"请核对订单并选择付款方式。",os:"订单摘要",r_id:"预约编号",r_sv:"服务",r_pv:"服务者",r_qt:"数量",pcs:"{0} 件",r_pp:"每件价格",r_sc:"服务费",r_tt:"合计",
pm:"付款方式",qr:"二维码付款",qrs:"扫描二维码（演示）",cash:"现金",cashs:"直接付给服务者",qrt:"扫描二维码支付 {0}（仅演示）。",cat:"请在取件当天向 {1}（{2}）支付 {0}。",cpay:"确认付款",
pd:"服务者控制台",act1:"在线 · 点击暂停",act0:"离线 · 点击上线",how_o:"订单流程：",how_t:"新订单，接单或放弃，完成服务，标记完成。标记完成前必须先接单。",
s_or:"订单",s_ea:"收入",io:"收到的订单",cust:"客户：{0} · {1}",acc:"接单",drop:"放弃",md:"标记完成",
rp_t:"成为服务者",rp_s:"为同学提供洗衣或熨烫服务，开始赚取收入。",rp_b:"向 UiTM Rembau 的同学赚取额外收入。自选服务，随时切换在线或离线，只接适合您时间的订单。",
dn:"显示名称",cn:"联系电话",so:"提供的服务",o_l:"洗衣",o_i:"熨烫",o_b:"洗衣与熨烫",rp:"注册为服务者",bd:"返回控制台",
pf_t:"编辑资料",pf_s:"请在下方更新您的个人信息。",idn:"学号（不可更改）",sv:"保存更改",ed_t:"更新预约 #{0}",ed_s:"在待处理状态下，您可以编辑此预约。",only:"只有待处理的预约才能编辑。",rvc:"检查更改",
lo_t:"退出登录？",lo_m:"您将返回网站。",lo_y:"退出",ca_t:"取消预约 #{0}？",ca_m:"此操作无法撤销，服务者将不再看到此订单。",ca_y:"是，取消",
dr_t:"放弃订单 #{0}？",dr_m:"客户的预约将被取消。",dr_y:"放弃订单",ac_t:"接受订单 #{0}？",ac_m:"您同意在取件时间上门取件，并在送回日期送回。",ac_y:"接受订单",
do_t:"将订单 #{0} 标记为完成？",do_m:"系统将请客户确认已收到衣物。",do_y:"标记完成",fi_t:"确认完成？",fi_m:"只有在收到预约 #{0} 的衣物后才确认。",fi_y:"是，已完成",
tg0_t:"设为离线？",tg0_m:"您将不再收到新订单。",tg0_y:"设为离线",tg1_t:"设为在线？",tg1_m:"同学将可以再次预约您。",tg1_y:"设为在线",
co_t:"确认您的订单",co_y:"提交订单",total:"合计",pc_t:"确认付款？",pc_m:"您将用{1}为预约 #{2} 支付 {0}。",pc_y:"是，付款",m_qr:"二维码",m_cash:"现金",
ps_t:"付款已确认",ps_m:"预约 #{0} 已交给服务者。服务者接单后会显示为“进行中”。",done:"完成",
sp_t:"保存更改？",sp_m:"您的资料将在整个平台更新。",ub_t:"更新预约 #{0}？",ub_m:"服务者将看到新的数量和时间。",
rg_t:"注册为服务者？",rg_m:"同学可以预约您的{0}服务。您可随时暂停。",rg_y:"注册",rd_t:"检查您的信息",rd_pr:"电话和房间",
t_out:"您已退出登录，期待再见。",t_wel:"欢迎回来，{0}。",t_cre:"账户已创建，请登录。",t_noa:"该学号还没有账户，一分钟内即可注册。",t_dup:"该学号已被注册。",
t_on:"您已上线，可以接收订单。",t_off:"您已离线。",t_cx:"预约 #{0} 已取消。",t_dr:"订单 #{0} 已放弃。",t_ac:"订单 #{0} 已接单。",t_do:"订单 #{0} 已标记完成。",t_fi:"谢谢，预约 #{0} 已完成。",
t_pl:"订单 #{0} 已提交，最后一步：付款。",t_up:"预约已更新。",t_ps:"资料已保存。",t_rp:"您现在是服务者了。",t_dv:"送回时间必须晚于取件时间。",t_pm:"请选择付款方式。"}};
const lang=()=>{try{const l=localStorage.getItem("ktk_l");return I[l]?l:"en"}catch(e){return"en"}}; // language chosen on the website or here
let LG=lang();
const t=(k,...a)=>(I[LG][k]||I.en[k]||k).replace(/\{(\d)\}/g,(m,i)=>a[i]);   // t("key", value0, value1) = translated text
const sn=k=>t(k=="laundry"?"o_l":k=="ironing"?"o_i":"o_b");                    // service name in the chosen language
const LOC={en:"en-GB",ms:"ms-MY",zh:"zh-CN"};

/* ---------- 3. DATE AND HOUR HELPERS (no minutes) ---------- */
const HR=[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22];                         // hours students can pick
const hl=h=>LG=="zh"?(h<12?"上午":"下午")+(h%12||12)+"点":(h%12||12)+(h<12?" AM":" PM"); // label for an hour
const z=n=>String(n).padStart(2,"0");
const fd=s=>{if(!s)return"-";const[d,tm]=s.split("T");return new Date(d+"T00:00").toLocaleDateString(LOC[LG],{day:"numeric",month:"short",year:"numeric"})+(tm?", "+hl(+tm.slice(0,2)):"")}; // "10 Dec 2026, 9 AM"
// tp() draws one picker: a date box plus a clock-style grid of hours. n = "p" (pickup) or "r" (return/delivery).
const tp=(l,n,v)=>{const[d,tm]=(v||"").split("T"),h=tm?+tm.slice(0,2):0;return `<fieldset class="tp"><legend>${l}</legend><input type="date" name="${n}d" value="${d||""}" min="${new Date().toLocaleDateString("en-CA")}" required aria-label="${l} ${t("ad")}"><div class="hrs" role="radiogroup" aria-label="${l} ${t("ah")}">${HR.map(x=>`<input type="radio" name="${n}h" id="${n}${x}" value="${x}" ${x===h?"checked":""} required><label for="${n}${x}">${hl(x)}</label>`).join("")}</div></fieldset>`};
const mt=(d,n)=>d[n+"d"]+"T"+z(d[n+"h"])+":00";                                // join date + hour into "2026-12-10T09:00"
const ck=d=>mt(d,"p")<mt(d,"r")?"":t("t_dv");                                   // delivery must be after pickup

/* ---------- 4. SMALL UI HELPERS ---------- */
const PH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></svg>'; // phone icon
// pic(): service photo (images/laundry.jpg, images/ironing.jpg). If the file is missing it shows a clean placeholder.
const pic=k=>`<div class="pic" data-n="${sn(k)}"><img src="images/${k}.jpg" alt="${sn(k)}" width="800" height="600" loading="lazy" decoding="async" onerror="this.remove()"></div>`;
// toast(): small message that slides up and disappears.
const toast=m=>{let c=document.getElementById("tt");if(!c){c=document.createElement("div");c.id="tt";c.setAttribute("role","status");c.setAttribute("aria-live","polite");document.body.appendChild(c)}
 const e=document.createElement("div");e.className="toast";e.textContent=m;c.appendChild(e);setTimeout(()=>{e.classList.add("out");setTimeout(()=>e.remove(),400)},3400)};
// er(): shows the message M. A "!" at the start means error (red box); otherwise it becomes a toast.
const er=()=>{const m=M;M="";if(!m)return"";if(m[0]!="!"){toast(m);return""}return `<p class="ok bad" role="alert">${esc(m.slice(1))}</p>`};
const nav=h=>{if(location.hash=="#"+h)go();else location.hash=h};              // change screen
const f=(l,n,v,ty,x)=>`<label>${l}<input name="${n}" type="${ty||"text"}" value="${esc(v)}" ${x||""}></label>`; // one text field
const gs=v=>`<label>${t("gender")}<select name="g">${["Male","Female"].map(o=>`<option value="${o}" ${o==v?"selected":""}>${t(o.toLowerCase())}</option>`).join("")}</select></label>`;
const TB=[["dash","t_dash"],["book","t_book"],["prov","t_prov"],["profile","t_prof"]];  // tab bar items
const on=k=>R==k||(k=="book"&&R=="pay")||(k=="dash"&&R=="edit");               // which tab is highlighted
const tabs=()=>TB.map(([k,l])=>`<a class="${on(k)?"on":""}" href="#${k}"${on(k)?' aria-current="page"':""}>${t(l)}</a>`).join("");
// hd(): top bar (desktop tabs) + bottom dock (phone tabs)
const hd=x=>`<div class="bar"><a class="lg" href="#home" title="${t("bw")}">Kita Tolong Kita${x||""}</a><nav class="tabs" aria-label="Portal">${tabs()}</nav><span><em>${esc(fn(me().name))}</em><button class="bt" data-a="th" aria-label="${t("theme")}">${t("theme")}</button><button class="bt" data-a="lo">${t("logout")}</button></span></div><nav class="dock" aria-label="Portal">${tabs()}</nav>`;
const tag=b=>`<span class="tag ${b.st}">${t("st_"+b.st)}</span>${b.paid||b.st=="cancelled"?"":` <small>${t("unp")}</small>`}`;
// modal(): "are you sure" popup. y = the action name for the confirm button.
const modal=(ti,h,y,yl,tn)=>{$("#md").innerHTML=`<div class="modal" data-a="bg"><div class="box ${tn||""}" role="dialog" aria-modal="true" aria-label="${esc(ti)}"><h2>${ti}</h2><div class="mb">${h}</div><p class="mf"><button class="bt2" data-a="x">${t("cxl")}</button><button class="btn ${tn=="danger"?"dg":""}" data-a="${y}">${yl}</button></p></div></div>`;const b=$("#md .btn");if(b)b.focus()};
// succ(): success popup with an animated tick.
const succ=(ti,m)=>{$("#md").innerHTML=`<div class="modal" data-a="bg"><div class="box" role="dialog" aria-modal="true" aria-label="${esc(ti)}"><svg class="chk" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><h2>${ti}</h2><div class="mb"><p>${m}</p></div><p class="mf"><button class="btn" data-a="x">${t("done")}</button></p></div></div>`;const b=$("#md .btn");if(b)b.focus()};
// callBox(): popup that shows a phone number with a Call button (tel: link) and a Copy button.
const callBox=(name,no)=>{const dial=String(no).replace(/[^\d+]/g,"");$("#md").innerHTML=`<div class="modal" data-a="bg"><div class="box callbox" role="dialog" aria-modal="true" aria-label="${esc(t("cl_t",name))}"><div class="ring">${PH}</div><h2>${esc(t("cl_t",name))}</h2><p>${t("cl_s")}</p><p class="phone">${esc(no)}</p><p class="mf"><button class="bt2" data-a="x">${t("close")}</button><button class="bt2" data-a="copy" data-i="${esc(no)}">${t("cl_cp")}</button><a class="btn" href="tel:${dial}">${t("cl_go")}</a></p></div></div>`;const b=$("#md .btn");if(b)b.focus()};
// CF: which buttons ask "are you sure?" first. Each returns [title, message, button label, style].
const CF={
 lo:()=>[t("lo_t"),t("lo_m"),t("lo_y")],
 cancel:i=>[t("ca_t",i),t("ca_m"),t("ca_y"),"danger"],
 drop:i=>[t("dr_t",i),t("dr_m"),t("dr_y"),"danger"],
 acc:i=>[t("ac_t",i),t("ac_m"),t("ac_y")],
 done:i=>[t("do_t",i),t("do_m"),t("do_y")],
 fin:i=>[t("fi_t"),t("fi_m",i),t("fi_y")],
 tog:i=>{const o=pv(i).on?0:1;return[t("tg"+o+"_t"),t("tg"+o+"_m"),t("tg"+o+"_y")]}};
const stat=a=>`<div class="stats">${a.map(([n,l,c])=>`<div class="sc ${c||""}"><b>${n}</b><span>${l}</span></div>`).join("")}</div>`;      // row of stat cards
const cbtn=(a,i)=>`<button class="bt2 cl" data-a="${a}" data-i="${i}">${PH}${t("call")}</button>`;                                          // "Call" button
// bc(): one booking card (photo, title, who, pickup -> delivery, price, buttons)
const bc=(x,who,acts)=>`<article class="bc"><div class="bi">${pic(x.svc)}</div><div class="bm"><div class="bt1"><h3>${sn(x.svc)} <small>×${x.q}</small></h3>${tag(x)}</div><p class="who" title="${esc(who)}">${esc(who)}</p><div class="when"><span><small>${t("pu")}</small>${fd(x.d)}</span><i aria-hidden="true">→</i><span><small>${t("de")}</small>${fd(x.dd)}</span></div></div><div class="bs"><b>${rm(tot(x))}</b><div class="ba">${acts}</div></div></article>`;
const hero=(g,s,extra)=>`<section class="hc"><div><small>${g}</small><h2>${s}</h2></div>${extra||""}</section>`;                                // coloured greeting card
const cnt=(l,k)=>l.filter(x=>k=="all"||(k=="pending"&&x.st=="pending")||(k=="active"&&(x.st=="processing"||x.st=="done"))||(k=="completed"&&x.st=="completed")).length;
const flt=l=>`<div class="chips" role="tablist">${[["all","f_all"],["pending","f_pe"],["active","f_ac"],["completed","f_co"]].map(([k,n])=>`<button class="${FL==k?"on":""}" data-a="flt" data-i="${k}">${t(n)} <small>${cnt(l,k)}</small></button>`).join("")}</div>`; // filter chips
const fl=l=>l.filter(x=>FL=="all"||(FL=="pending"&&x.st=="pending")||(FL=="active"&&(x.st=="processing"||x.st=="done"))||(FL=="completed"&&x.st=="completed"));
const sumRows=b=>`<dl class="pf one"><div><dt>${t("r_sv")}</dt><dd>${sn(b.svc)} × ${b.q}</dd></div><div><dt>${t("r_pv")}</dt><dd>${esc(pv(b.pid).name)}</dd></div><div><dt>${t("pu")}</dt><dd>${fd(b.d)}</dd></div><div><dt>${t("de")}</dt><dd>${fd(b.dd)}</dd></div><div><dt>${t("total")}</dt><dd><b>${rm(tot(b))}</b></dd></div></dl>`;

/* ---------- 5. VIEWS (one function per screen) ---------- */
const V={
// Sign in screen
login:()=>`<div class="split"><div class="l"><small>${t("sp")}</small><h1>Kita<br>Tolong<br><em>Kita.</em></h1><p>${t("tag")}</p><div class="st"><b>5000+<small>${t("stu")}</small></b><b>2026<small>${t("since")}</small></b><b>99.99%<small>${t("sat")}</small></b></div></div><div class="r"><form data-f="login"><small>${t("wb")}</small><h2>${t("si_t")}</h2><p>${t("si_s")}</p>${er()}${f(t("sid"),"sid","","text",'placeholder="e.g. 2023123456" required autocomplete="username"')}<button class="pb">${t("si")}</button><p>${t("noacc")} <a href="#signup">${t("mk")}</a></p><p><a href="#home">&larr; ${t("bw")}</a></p></form></div></div>`,
// Create account screen
signup:()=>`<div class="split"><div class="l"><small>${t("sp")}</small><h1>Kita<br>Tolong<br><em>Kita.</em></h1><p>${t("joinp")}</p><small>${t("how")}</small><p>${t("st1")}<br>${t("st2")}<br>${t("st3")}</p></div><div class="r"><form data-f="signup"><a href="#login">&larr; ${t("bsi")}</a><h2>${t("su_t")}</h2>${er()}${f(t("sid"),"sid",P&&P.sid||"","text","required")}${f(t("name"),"name","","text","required")}${f(t("email"),"email","","email","required")}${f(t("phone"),"phone","","text","required")}${gs()}${f(t("room"),"room","","text","required")}<button class="pb">${t("su")}</button></form></div></div>`,
// Student dashboard (home after sign in)
dash:(a,u)=>{const b=D.books.filter(x=>x.uid==u.id).reverse(),h=new Date().getHours(),g=t(h<12?"gm":h<18?"ga":"ge"),spent=b.filter(x=>x.paid&&x.st!="cancelled").reduce((s,x)=>s+tot(x),0),
 act=x=>(x.st=="pending"?(x.paid?"":`<a class="bt2 gd" href="#pay/${x.id}">${t("pay")}</a>`)+`<a class="bt2" href="#edit/${x.id}">${t("edit")}</a><button class="bt2 dg" data-a="cancel" data-i="${x.id}">${t("cxl")}</button>`:x.st=="done"?`<button class="bt2 gd" data-a="fin" data-i="${x.id}">${t("fin")}</button>`:"")+cbtn("call",x.pid),
 l=fl(b),isA=u.sid==ADMIN;
 return hd()+`<main>${er()}${hero(g,esc(fn(u.name))+".",`<a class="pb" href="#book">${t("bk")}</a>`)}${stat([[b.length,t("s_bk")],[b.filter(x=>x.st=="pending").length,t("s_pe"),"y"],[b.filter(x=>x.st=="completed").length,t("s_co"),"g"],[rm(spent),t("s_sp")]])}
 <div class="qa"><a href="#book"><i>+</i><b>${t("bk")}</b><small>${t("q1s")}</small></a><a href="#prov"><i>◈</i><b>${t("q2")}</b><small>${t("q2s")}</small></a><a href="#profile"><i>◉</i><b>${t("q3")}</b><small>${t("q3s")}</small></a>${isA?`<a href="admin.html" class="adm"><i>◆</i><b>${t("q4")}</b><small>${t("q4s")}</small></a>`:""}</div>
 <div class="g2"><section class="cd"><h3>${t("mp")}</h3><dl class="pf"><div><dt>${t("sid")}</dt><dd>${esc(u.sid)}</dd></div><div><dt>${t("name")}</dt><dd title="${esc(u.name)}">${esc(u.name)}</dd></div><div><dt>${t("email2")}</dt><dd title="${esc(u.email)}">${esc(u.email)}</dd></div><div><dt>${t("phone2")}</dt><dd>${esc(u.phone)}</dd></div><div><dt>${t("room")}</dt><dd>${esc(u.room)}</dd></div></dl></section>
 <section class="cd"><h3>${t("ns")}</h3><p>${b.some(x=>x.st=="pending"&&!x.paid)?t("n1"):b.some(x=>x.st=="done")?t("n2"):t("n3")}</p></section></div>
 <section class="cd"><div class="hh"><h3>${t("mb")}</h3>${flt(b)}</div>${l.length?`<div class="bl">${l.map(x=>bc(x,t("pl",pv(x.pid).name),act(x))).join("")}</div>`:`<p class="mt">${t("ne")}</p>`}</section></main>`},
// Booking: step 1 service, step 2 provider (with Call button), step 3 details
book:(a,u)=>{const s=B.s||1,ps=D.provs.filter(p=>p.on&&p.uid!=u.id&&(p.svc=="both"||p.svc==B.svc)),sv=SV[B.svc]||{},
 stp=`<div class="stp">${["ss1","ss2","ss3"].map((x,i)=>`<i class="${s>i+1?"dn":s==i+1?"on":""}"><b>${i+1}</b>${t(x)}</i>`).join("")}</div>`,
 bkl=s>1?`<a class="bk" href="#" data-a="bk" data-i="${s-1}">&larr; ${t("back")}</a>`:"";
 return hd()+`<main>${er()}<h2>${t("bk")}</h2><p class="sub">${t("bsub")}</p>${stp}${bkl}`+(s==1?`<div class="cards">${Object.entries(SV).map(([k,x])=>`<div class="opt" tabindex="0" data-a="svc" data-i="${k}">${pic(k)}<div class="ob"><h3>${sn(k)}</h3><p>${t("ipp",rm(x.p))}<br><small>${t("plus",rm(x.c))}</small></p></div></div>`).join("")}</div>`
 :s==2?`<div class="cards">${ps.map(p=>`<div class="opt pr" tabindex="0" data-a="pv" data-i="${p.id}"><i class="av">${esc(p.name[0])}</i><div class="ob"><h3>${esc(p.name)}</h3><p><small>${sn(p.svc)}</small></p></div>${cbtn("call",p.id)}</div>`).join("")||`<p>${t("noprov")}</p>`}</div>`
 :`<div class="two"><form data-f="book">${f(t("f_q"),"q",1,"number","min=1 max=50 required")}${tp(t("pu"),"p")}${tp(t("de"),"r")}<label>${t("f_nt")}<textarea name="n" rows="3" placeholder="${t("f_ph")}"></textarea></label><p class="ok bad fe" hidden role="alert"></p><button class="pb">${t("rev")}</button></form><aside class="cd sum">${pic(B.svc)}<h3>${t("yo")}</h3><p><b>${sn(B.svc)}</b><br>${esc(pv(B.pid).name)}<br>${t("ppc",rm(sv.p),rm(sv.c))}</p></aside></div>`)+`</main>`},
// Payment screen
pay:(a,u)=>{const b=bk(a),p=pv(b.pid),s=SV[b.svc],r=(x,y)=>`<tr><td>${x}</td><td>${y}</td></tr>`;
 return hd()+`<main>${er()}<h2>${t("pt")}</h2><p class="sub">${t("ps")}</p><section class="cd"><h3>${t("os")}</h3><div class="tw"><table>${r(t("r_id"),"#"+b.id)+r(t("r_sv"),sn(b.svc))+r(t("r_pv"),esc(p.name))+r(t("r_qt"),t("pcs",b.q))+r(t("pu"),fd(b.d))+r(t("de"),fd(b.dd))+r(t("r_pp"),rm(s.p))+r(t("r_sc"),rm(s.c))}<tr><th>${t("r_tt")}</th><th>${rm(tot(b))}</th></tr></table></div></section><h3 class="sh">${t("pm")}</h3><div class="cards two-c"><div class="opt ${B.pm=="qr"?"on":""}" tabindex="0" data-a="pm" data-i="qr"><div class="ob"><h3>${t("qr")}</h3><p><small>${t("qrs")}</small></p></div></div><div class="opt ${B.pm=="cash"?"on":""}" tabindex="0" data-a="pm" data-i="cash"><div class="ob"><h3>${t("cash")}</h3><p><small>${t("cashs")}</small></p></div></div></div>${B.pm=="qr"?`<p class="cd">${t("qrt",rm(tot(b)))}</p>`:B.pm=="cash"?`<p class="cd">${t("cat",rm(tot(b)),esc(p.name),esc(p.no))}</p>`:""}<form data-f="pay" data-i="${b.id}"><button class="pb">${t("cpay")}</button></form></main>`},
// Provider dashboard (orders that students booked with me)
prov:(a,u)=>{const p=D.provs.find(x=>x.uid==u.id);if(!p)return V.regprov(a,u);const o=D.books.filter(b=>b.pid==p.id).reverse(),
 ac=x=>(x.st=="pending"?`<button class="bt2 gd" data-a="acc" data-i="${x.id}">${t("acc")}</button><button class="bt2 dg" data-a="drop" data-i="${x.id}">${t("drop")}</button>`:x.st=="processing"?`<button class="bt2 gd" data-a="done" data-i="${x.id}">${t("md")}</button>`:"")+cbtn("callu",x.uid),
 cu=x=>{const c=D.users.find(c=>c.id==x.uid);return t("cust",c.name,c.room)};
 return hd(" · "+t("t_prov"))+`<main>${er()}${hero(t("pd"),esc(p.name),`<button class="pb ${p.on?"":"off"}" data-a="tog" data-i="${p.id}">${t(p.on?"act1":"act0")}</button>`)}<p class="note"><b>${t("how_o")}</b> ${t("how_t")}</p>${stat([[o.length,t("s_or")],[o.filter(x=>x.st=="pending").length,t("s_pe"),"y"],[o.filter(x=>x.st=="completed").length,t("s_co"),"g"],[rm(o.filter(x=>x.paid&&x.st!="cancelled").reduce((s,x)=>s+tot(x),0)),t("s_ea")]])}
 <section class="cd"><div class="hh"><h3>${t("io")}</h3>${flt(o)}</div>${fl(o).length?`<div class="bl">${fl(o).map(x=>bc(x,cu(x),ac(x))).join("")}</div>`:`<p class="mt">${t("ne")}</p>`}</section></main>`},
// Register as provider
regprov:(a,u)=>hd()+`<main>${er()}<h2>${t("rp_t")}</h2><p class="sub">${t("rp_s")}</p><p class="cd">${t("rp_b")}</p><form data-f="rp">${f(t("dn"),"name",u.name,"text","required")}${f(t("cn"),"no",u.phone,"text","required")}<label>${t("so")}<select name="svc"><option value="laundry">${t("o_l")}</option><option value="ironing">${t("o_i")}</option><option value="both">${t("o_b")}</option></select></label><button class="pb">${t("rp")}</button></form><p><a href="#dash">&larr; ${t("bd")}</a></p></main>`,
// Edit profile
profile:(a,u)=>hd()+`<main>${er()}<h2>${t("pf_t")}</h2><p class="sub">${t("pf_s")}</p><form data-f="prof">${f(t("idn"),"x",u.sid,"text","disabled")}${f(t("name"),"name",u.name,"text","required")}${f(t("email"),"email",u.email,"email","required")}${f(t("phone"),"phone",u.phone,"text","required")}${gs(u.g)}${f(t("room"),"room",u.room,"text","required")}<button class="pb">${t("sv")}</button></form></main>`,
// Edit a pending booking
edit:(a,u)=>{const b=bk(a);if(!b||b.st!="pending"||b.uid!=u.id)return M="!"+t("only"),location.hash="dash","";const s=SV[b.svc];
 return hd()+`<main><p><a href="#dash">&larr; ${t("bd")}</a></p><h2>${t("ed_t",b.id)}</h2><p class="sub">${t("ed_s")}</p><section class="cd"><dl class="pf"><div><dt>${t("r_sv")}</dt><dd>${sn(b.svc)}</dd></div><div><dt>${t("r_pv")}</dt><dd>${esc(pv(b.pid).name)}</dd></div><div><dt>${t("r_pp")}</dt><dd>${rm(s.p)}</dd></div></dl></section><form data-f="edit" data-i="${b.id}">${f(t("f_q"),"q",b.q,"number","min=1 max=50 required")}${tp(t("pu"),"p",b.d)}${tp(t("de"),"r",b.dd)}<label>${t("f_nt")}<textarea name="n" rows="3">${esc(b.n)}</textarea></label><p class="ok bad fe" hidden role="alert"></p><button class="pb">${t("rvc")}</button></form></main>`}};

/* ---------- 6. ROUTER: show the screen that matches the URL (#dash, #book ...) ---------- */
function go(){const h=location.hash.slice(1),[r,a]=h.split("/"),u=me(),p=$("#portal"),show=!!V[r];LG=lang();
 p.hidden=!show;document.body.style.overflow=show?"hidden":"";if(!show)return;     // not a portal route: show the website
 if(r!=R){B={s:1};R=r}if(r=="login")P=null;
 if(!u&&r!="login"&&r!="signup")return nav("login");                               // not signed in: go to sign in
 if(u&&(r=="login"||r=="signup"))return nav("dash");                               // signed in: always open own dashboard
 try{$("#app").innerHTML=V[r](a,u);p.scrollTop=0}catch(e){nav("dash")}
 document.querySelectorAll("#portal .lg2 button").forEach(b=>{const o=b.dataset.i==LG;b.classList.toggle("on",o);b.setAttribute("aria-pressed",o)})} // highlight chosen language
const set=(i,o,m)=>{Object.assign(bk(i),o);save();if(m)toast(m);go()};              // update a booking, toast, redraw

/* ---------- 7. ACTIONS: what each button does ---------- */
function act(a,i){const c=()=>$("#md").innerHTML="",u=me();
 switch(a){
  case"th":return window.ktkTheme&&window.ktkTheme();                                // light / dark
  case"lg":LG=i;try{localStorage.setItem("ktk_l",i)}catch(e){}window.ktkLang&&window.ktkLang(i);return go(); // change language
  case"lo":UID=null;try{sessionStorage.clear()}catch(e){}toast(t("t_out"));return nav("home");
  case"ok":{c();D.users.push({id:nid(D.users),sid:P.sid.trim(),name:P.name,phone:P.phone,room:P.room,email:P.email,g:P.g,cr:now()});save();M=t("t_cre");return nav("login")}
  case"call":{const p=pv(i);return callBox(p.name,p.no)}                             // call a provider
  case"callu":{const c2=D.users.find(x=>x.id==i);return callBox(c2.name,c2.phone)}   // provider calls a customer
  case"copy":try{navigator.clipboard.writeText(i)}catch(e){}return toast(t("cl_ok"));
  case"svc":B={svc:i,s:2};return go();
  case"pv":B.pid=+i;B.s=3;return go();
  case"bk":B.s=+i;return go();
  case"pm":B.pm=i;return go();
  case"flt":FL=i;return go();
  case"tog":{const p=pv(i);p.on=p.on?0:1;save();toast(t(p.on?"t_on":"t_off"));return go()}
  case"cancel":return set(i,{st:"cancelled"},t("t_cx",i));
  case"drop":return set(i,{st:"cancelled"},t("t_dr",i));
  case"acc":return set(i,{st:"processing"},t("t_ac",i));
  case"done":return set(i,{st:"done"},t("t_do",i));
  case"fin":return set(i,{st:"completed"},t("t_fi",i));
  case"bk2":{c();const id=nid(D.books);D.books.push({id,uid:u.id,pid:B.pid,svc:B.svc,q:+FD.q,d:mt(FD,"p"),dd:mt(FD,"r"),n:FD.n,st:"pending",paid:0,cr:now()});save();toast(t("t_pl",id));return nav("pay/"+id)}
  case"ed2":{c();Object.assign(bk(FD.i),{q:+FD.q,d:mt(FD,"p"),dd:mt(FD,"r"),n:FD.n});save();toast(t("t_up"));return nav("dash")}
  case"pay2":{Object.assign(bk(FD.i),{paid:1,pt:B.pm});save();nav("dash");return succ(t("ps_t"),t("ps_m",FD.i))}
  case"prof2":{c();Object.assign(u,{name:FD.name,email:FD.email,phone:FD.phone,g:FD.g,room:FD.room});save();toast(t("t_ps"));return nav("dash")}
  case"rp2":{c();D.provs.push({id:nid(D.provs),uid:u.id,name:FD.name,no:FD.no,svc:FD.svc,on:1,cr:now()});save();toast(t("t_rp"));return nav("prov")}}}

/* ---------- 8. EVENTS ---------- */
// Every click on something with data-a="..." comes here.
document.addEventListener("click",e=>{const el=e.target.closest("[data-a]");if(!el)return;const a=el.dataset.a,i=el.dataset.i,c=()=>$("#md").innerHTML="";
 if(a=="bg"){if(e.target===el)c();return}                      // click on the dark backdrop closes the popup (links inside still work)
 e.preventDefault();
 if(a=="x")return c();                                          // Cancel / Close
 if(a=="yes"){c();return act(PA.a,PA.i)}                        // user said yes in an "are you sure" popup
 if(CF[a]){PA={a,i};const[ti,m,yl,tn]=CF[a](i);return modal(ti,`<p>${m}</p>`,"yes",yl,tn)} // ask first
 act(a,i)});                                                    // otherwise do it straight away
document.addEventListener("keydown",e=>{if(e.key=="Escape")$("#md").innerHTML="";if((e.key=="Enter"||e.key==" ")&&e.target.classList&&e.target.classList.contains("opt")){e.preventDefault();e.target.click()}}); // Esc closes popups; Enter picks a card
const bad=(fm,m)=>{const x=fm.querySelector(".fe");if(x){x.textContent=m;x.hidden=false}};  // show a red message inside a form
// Every form submit comes here. Most forms show a confirm popup first, then act() saves.
document.addEventListener("submit",e=>{e.preventDefault();const fm=e.target,d=Object.fromEntries(new FormData(fm)),k=fm.dataset.f,u=me(),i=fm.dataset.i;
 if(k=="login"){const x=D.users.find(y=>y.sid==d.sid.trim());if(!x){P={sid:d.sid.trim()};M=t("t_noa");return nav("signup")}UID=x.id;try{sessionStorage.uid=x.id}catch(er2){}M=t("t_wel",fn(x.name));return nav("dash")}
 if(k=="signup"){if(D.users.some(y=>y.sid==d.sid.trim())){M="!"+t("t_dup");return go()}P=d;return modal(t("rd_t"),`<dl class="pf one"><div><dt>${t("sid")}</dt><dd>${esc(d.sid)}</dd></div><div><dt>${t("name")}</dt><dd>${esc(d.name)}</dd></div><div><dt>${t("email2")}</dt><dd title="${esc(d.email)}">${esc(d.email)}</dd></div><div><dt>${t("rd_pr")}</dt><dd>${esc(d.phone)} · ${esc(d.room)}</dd></div></dl>`,"ok",t("su"))}
 if(k=="prof"){FD=d;return modal(t("sp_t"),`<p>${t("sp_m")}</p>`,"prof2",t("sv"))}
 if(k=="book"){const m=ck(d);if(m)return bad(fm,m);FD=d;return modal(t("co_t"),sumRows({svc:B.svc,q:+d.q,pid:B.pid,d:mt(d,"p"),dd:mt(d,"r")}),"bk2",t("co_y"))}
 if(k=="pay"){if(!B.pm){M="!"+t("t_pm");return go()}FD={i};const b=bk(i);return modal(t("pc_t"),`<p>${t("pc_m",rm(tot(b)),t(B.pm=="qr"?"m_qr":"m_cash"),i)}</p>`,"pay2",t("pc_y"))}
 if(k=="edit"){const m=ck(d);if(m)return bad(fm,m);FD=Object.assign({i},d);return modal(t("ub_t",i),`<p>${t("ub_m")}</p>`,"ed2",t("sv"))}
 if(k=="rp"){FD=d;return modal(t("rg_t"),`<p>${t("rg_m",sn(d.svc))}</p>`,"rp2",t("rg_y"))}});
addEventListener("hashchange",go);go();                         // start: show the screen for the current URL
