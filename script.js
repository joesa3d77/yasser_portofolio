// Edit these three values to personalise the site.
const CONFIG={name:"Yasser Osama Gaber",email:"yasserosama096@gmail.com",phone:"01097354472",phoneIntl:"201097354472",phoneShown:"+20 109 735 4472"};
const P=[
{t:"Scientific research presentation",s:"A structured slide deck that explains complex information clearly.",v:'<div class="pv s1"><b></b><i style="top:30%;left:52%"></i><i style="top:44%;left:52%;right:30%"></i><i style="top:80%"></i></div>',
d:["Goal: present a complex scientific idea so a mixed audience can follow it.","Focus: visual storytelling, one clear message per slide, and a logical flow from question to conclusion.","Format: a PowerPoint deck with speaker notes."]},
{t:"Excel data organisation",s:"A sample spreadsheet with structured tables, formatting and basic analysis.",v:'<div class="pv s2"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
d:["Goal: turn raw lab-style measurements into a clean, readable workbook.","Includes: formatted tables, consistent headers, sorting and filtering, and summary formulas such as averages and counts.","Format: an Excel workbook with a short guide sheet."]},
{t:"Biotechnology research overview",s:"An educational overview of one biotechnology topic, written for clarity.",v:'<div class="pv s3"><svg viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true"><path d="M10 20C60 20 60 110 110 110S160 20 190 20"/><path d="M10 110C60 110 60 20 110 20S160 110 190 110"/></svg></div>',
d:["Goal: explain a biotechnology topic, for example how CRISPR-Cas9 edits genes, to a first-year student.","Focus: organising sources, summarising evidence and communicating science in plain language.","Format: a short illustrated Word document."]}];
const $=s=>document.querySelector(s),r=document.documentElement;
$("#pl").innerHTML=P.map((p,i)=>`<div class="pr rv">${p.v}<div><span class="badge">Concept project</span><h3>${p.t}</h3><p>${p.s}</p></div><button type="button" data-i="${i}">View details</button></div>`).join("");
const dlg=$("#dlg");
$("#pl").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const p=P[b.dataset.i];$("#dt").textContent=p.t;$("#db").innerHTML="<ul>"+p.d.map(x=>`<li>${x}</li>`).join("")+"</ul>";dlg.showModal()});
$("#dc").onclick=()=>dlg.close();dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
const C=CONFIG;
$("#nm").textContent=C.name;$("#fn").textContent=C.name;$("#logo").textContent=C.name;
$("#cp").textContent="© "+new Date().getFullYear()+" "+C.name;
const gm="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(C.email),wl="https://wa.me/"+C.phoneIntl;
$("#mail").href=$("#em").href=gm;$("#em").lastElementChild.textContent=C.email;
$("#wa").href=$("#wa1").href=wl;$("#wa").lastElementChild.textContent=C.phoneShown;
document.title=C.name+" | Biotechnology Student, Badr University in Cairo";
let th=null;try{th=localStorage.getItem("theme")}catch(e){}
if(th)r.dataset.theme=th;
$("#tg").onclick=()=>{const dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;const n=dark?"light":"dark";r.dataset.theme=n;try{localStorage.setItem("theme",n)}catch(e){}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
