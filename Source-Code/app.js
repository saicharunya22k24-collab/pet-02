const STORE="petHealthPassport.v1";
const defaultState={pets:[],records:[],owner:{name:"Pet Owner"}};
let state=load(),route="dashboard";

function load(){try{return {...defaultState,...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch{return structuredClone(defaultState)}}
function save(){localStorage.setItem(STORE,JSON.stringify(state))}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2)}
function petName(id){return state.pets.find(p=>p.id===id)?.name||"Unknown pet"}
function dateLabel(v){return v?new Date(v+"T00:00:00").toLocaleDateString():""}

const pages=[
 ["dashboard","Dashboard","⌂"],["pets","My Pets","🐾"],["records","Health Records","✚"],
 ["reminders","Reminders","◷"],["passport","Passport","▤"],["settings","Settings","⚙"]
];
document.querySelector("#nav").innerHTML=pages.map(([key,label,icon])=>`<button data-route="${key}">${icon}&nbsp;&nbsp;${label}</button>`).join("");
document.querySelector("#today").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});

function setRoute(next){
 route=next;
 document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("active",b.dataset.route===next));
 document.querySelector("#pageTitle").textContent=pages.find(p=>p[0]==next)?.[1]||"Dashboard";
 render();
}
document.querySelector("#nav").addEventListener("click",e=>{const b=e.target.closest("[data-route]");if(b){setRoute(b.dataset.route);document.querySelector(".sidebar").classList.remove("open")}});
document.querySelector("#menuBtn").onclick=()=>document.querySelector(".sidebar").classList.toggle("open");
document.querySelector("#printBtn").onclick=()=>{if(route!=="passport")setRoute("passport");setTimeout(()=>window.print(),50)};

function petCard(p){
 const photo=p.photo?`<img class="pet-photo" src="${esc(p.photo)}" alt="">`:`<div class="pet-placeholder">${esc(p.name[0]?.toUpperCase()||"P")}</div>`;
 return `<article class="pet-card">${photo}<div class="pet-info"><h3>${esc(p.name)}</h3><p>${esc(p.species)} · ${esc(p.breed||"Unknown breed")}</p><button class="btn small" data-view-pet="${esc(p.id)}">View profile</button> <button class="btn small secondary" data-edit-pet="${esc(p.id)}">Edit</button></div></article>`;
}
function dashboard(){
 const due=state.records.filter(r=>r.dueDate&&r.dueDate>=new Date().toISOString().slice(0,10)).length;
 return `<section class="hero"><div><h2>Every pet's health,<br>all in one place.</h2><p>One secure, offline-first passport for your family.</p></div><button class="btn" style="background:#ef9d83" data-add-pet>+ Add a pet</button></section>
 <section class="stats"><div class="stat"><strong>${state.pets.length}</strong><span>Registered pets</span></div><div class="stat"><strong>${state.records.length}</strong><span>Health records</span></div><div class="stat"><strong>${due}</strong><span>Upcoming reminders</span></div></section>
 <div class="section-head"><h2>My pets</h2><button class="btn small" data-add-pet>Add pet</button></div>
 ${state.pets.length?`<div class="pet-grid">${state.pets.map(petCard).join("")}</div>`:`<div class="card empty">No pets yet. Add your first pet to begin.</div>`}`;
}
function pets(){
 return `<div class="section-head"><h2>Your pets</h2><button class="btn" data-add-pet>+ Add pet</button></div>${state.pets.length?`<div class="pet-grid">${state.pets.map(petCard).join("")}</div>`:`<div class="card empty">No pets added.</div>`}`;
}
function records(){
 return `<div class="section-head"><h2>Health records</h2><button class="btn" ${state.pets.length?"data-add-record":"disabled"}>+ Add record</button></div>
 ${!state.pets.length?'<div class="card empty">Add a pet before creating records.</div>':state.records.length?`<div class="list">${state.records.map(r=>`<div class="record-row"><div><strong>${esc(r.title)}</strong><small>${esc(petName(r.petId))} · ${esc(r.type)} · ${dateLabel(r.date)}${r.dueDate?" · next "+dateLabel(r.dueDate):""}</small><br>${esc(r.notes||"")}${r.attachment?`<br><a href="${esc(r.attachment)}" target="_blank">View attachment</a>`:""}</div><button class="icon-btn" title="Delete" data-delete-record="${esc(r.id)}">×</button></div>`).join("")}</div>`:'<div class="card empty">No health records yet.</div>'}`;
}
function reminders(){
 const today=new Date().toISOString().slice(0,10);
 const upcoming=state.records.filter(r=>r.dueDate&&r.dueDate>=today).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
 const overdue=state.records.filter(r=>r.dueDate&&r.dueDate<today);
 return `<div class="section-head"><h2>Reminders</h2></div>${overdue.length?`<h3>Overdue</h3><div class="list">${overdue.map(r=>`<div class="record-row"><div><strong>${esc(r.title)}</strong><small>${esc(petName(r.petId))} · due ${dateLabel(r.dueDate)}</small></div><span class="tag">Overdue</span></div>`).join("")}</div>`:""}<h3>Upcoming</h3>${upcoming.length?`<div class="list">${upcoming.map(r=>`<div class="record-row"><div><strong>${esc(r.title)}</strong><small>${esc(petName(r.petId))} · due ${dateLabel(r.dueDate)}</small></div><span class="tag">Scheduled</span></div>`).join("")}</div>`:'<div class="card empty">No upcoming reminders.</div>'}`;
}
function passport(){
 if(!state.pets.length)return '<div class="card empty">Add a pet to create a passport.</div>';
 return state.pets.map(p=>{
  const rs=state.records.filter(r=>r.petId===p.id);
  return `<section class="passport" style="margin-bottom:30px"><div class="passport-header"><small>PETHEALTH PASSPORT</small><h2>${esc(p.name)}</h2><span>${esc(p.species)} · ${esc(p.breed||"Breed not specified")}</span></div><div class="passport-grid"><div><strong>Date of birth</strong><br>${dateLabel(p.birthDate)||"Not recorded"}</div><div><strong>Microchip</strong><br>${esc(p.microchip||"Not recorded")}</div></div><table><thead><tr><th>Date</th><th>Type</th><th>Record</th><th>Next due</th></tr></thead><tbody>${rs.map(r=>`<tr><td>${dateLabel(r.date)}</td><td>${esc(r.type)}</td><td>${esc(r.title)} ${esc(r.notes?"— "+r.notes:"")}</td><td>${dateLabel(r.dueDate)}</td></tr>`).join("")||'<tr><td colspan="4">No records</td></tr>'}</tbody></table></section>`;
 }).join("");
}
function settings(){
 return `<div class="card" style="max-width:560px"><h2>Owner settings</h2><form id="settingsForm"><label>Owner name<input name="owner" value="${esc(state.owner.name)}"></label><div class="dialog-actions"><button class="btn">Save settings</button></div></form><p style="color:#71807d">Data is stored only in this browser. Print or share the passport for offline use.</p></div>`;
}
function render(){
 document.querySelector("#app").innerHTML={dashboard,pets,records,reminders,passport,settings}[route]?.()||dashboard();
}

document.querySelector("#app").addEventListener("click",e=>{
 if(e.target.closest("[data-add-pet]"))openPet();
 if(e.target.closest("[data-edit-pet]"))openPet(e.target.closest("[data-edit-pet]").dataset.editPet);
 if(e.target.closest("[data-view-pet]"))openProfile(e.target.closest("[data-view-pet]").dataset.viewPet);
 if(e.target.closest("[data-add-record]"))openRecord();
 if(e.target.closest("[data-delete-record]")){
  const id=e.target.closest("[data-delete-record]").dataset.deleteRecord;
  if(confirm("Delete this record?")){state.records=state.records.filter(r=>r.id!==id);save();render()}
 }
 if(e.target.closest("#settingsForm"))return;
});

function openPet(id){
 const p=id?state.pets.find(x=>x.id===id):null;
 document.querySelector("#petDialogTitle").textContent=p?"Edit pet":"Add pet";
 const f=document.querySelector("#petForm");f.reset();const data=p||{};
 [...f.elements].forEach(el=>{if(el.name&&el.name in data)el.value=data[el.name]||""});
 f.elements.id.value=p?.id||"";document.querySelector("#petDialog").showModal();
}
function openRecord(){
 if(!state.pets.length)return;
 const f=document.querySelector("#recordForm");f.reset();f.elements.petId.value=state.pets[0].id;
 if(state.pets.length>1){
  f.elements.petId.outerHTML=`<label>Pet<select name="petId">${state.pets.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("")}</select></label>`;
 }else{
  f.elements.petId.outerHTML=`<input type="hidden" name="petId" value="${esc(state.pets[0].id)}"><p>Pet: <strong>${esc(state.pets[0].name)}</strong></p>`;
 }
 document.querySelector("#recordDialog").showModal();
}
function openProfile(id){
 const p=state.pets.find(x=>x.id===id);if(!p)return;
 const rs=state.records.filter(r=>r.petId===id);
 document.querySelector("#app").innerHTML=`<button class="btn secondary" id="backPets">← Back</button><div class="passport" style="margin-top:18px"><div class="passport-header"><h2>${esc(p.name)}</h2><span>${esc(p.species)} · ${esc(p.breed||"Breed not specified")}</span></div><div class="passport-grid"><div><strong>Birth date</strong><br>${dateLabel(p.birthDate)||"Not recorded"}</div><div><strong>Microchip</strong><br>${esc(p.microchip||"Not recorded")}</div></div><h3>Health records</h3>${rs.length?`<div class="list">${rs.map(r=>`<div class="record-row"><div><strong>${esc(r.title)}</strong><small>${esc(r.type)} · ${dateLabel(r.date)}</small></div></div>`).join("")}</div>`:'<div class="empty">No records.</div>'}</div>`;
 document.querySelector("#backPets").onclick=()=>setRoute("pets");
}

document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelector("#petForm").addEventListener("submit",e=>{
 e.preventDefault();const f=e.currentTarget,fd=new FormData(f),id=fd.get("id");
 const p={id:id||uid(),name:fd.get("name").trim(),species:fd.get("species"),breed:fd.get("breed").trim(),birthDate:fd.get("birthDate"),microchip:fd.get("microchip").trim(),photo:fd.get("photo").trim()};
 if(!p.name)return;
 if(id){state.pets=state.pets.map(x=>x.id===id?p:x)}else state.pets.push(p);
 save();f.closest("dialog").close();render();
});
document.querySelector("#recordForm").addEventListener("submit",e=>{
 e.preventDefault();const f=e.currentTarget,fd=new FormData(f);state.records.push({id:uid(),petId:fd.get("petId"),type:fd.get("type"),title:fd.get("title").trim(),date:fd.get("date"),dueDate:fd.get("dueDate"),notes:fd.get("notes").trim(),attachment:fd.get("attachment").trim()});
 save();f.closest("dialog").close();render();
});
document.querySelector("#app").addEventListener("submit",e=>{
 if(e.target.id==="settingsForm"){e.preventDefault();state.owner.name=new FormData(e.target).get("owner").trim()||"Pet Owner";save();alert("Settings saved")}
});

setRoute("dashboard");
if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
