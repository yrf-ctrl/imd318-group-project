// Site scripts: menu, last-updated date, contact form
(()=>{const q=s=>document.querySelector(s);
q("#updated").textContent=new Date(document.lastModified).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
const b=q(".burger"),n=q("nav");b.onclick=()=>b.setAttribute("aria-expanded",n.classList.toggle("open"));
n.onclick=e=>{if(e.target.tagName=="A")n.classList.remove("open")};
const f=q("#cf"),m=q("#cm");
f.onsubmit=e=>{e.preventDefault();const a=q("#n").value.trim(),c=q("#e").value.trim(),t=q("#m").value.trim();
if(!a||!t||!/^\S+@\S+\.\S+$/.test(c)){q("#er").textContent="Please add your name, a valid email and a message.";return}
q("#er").textContent="";q("#ct").textContent="Thanks, "+a+". We will reply to "+c+" soon.";m.hidden=false;f.reset()};
q("#cc").onclick=()=>m.hidden=true;m.onclick=e=>{if(e.target==m)m.hidden=true}})();
