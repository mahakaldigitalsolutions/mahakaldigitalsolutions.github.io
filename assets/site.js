
// Shared site content. Keep the Supabase project URL and public anon key from the supplied website.
const SUPABASE_URL = "https://nydgclqkexonhvqerqwr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_D8GEn4IIbq-Y-HyEVENFEg_uOqTnOXY";
const DEFAULT = {name:"Mahakal Digital Solutions",phone:"917827494843",address:"B-44, Street No. 5, Bhajanpura, Delhi 110053",services:[
{icon:"🖥️",name:"Computer & Laptop Services",desc:"Desktop/laptop troubleshooting, OS and software installation, upgrades and repair assistance.",price:"Enquiry based pricing"},
{icon:"🌐",name:"Networking Solutions",desc:"LAN setup, Wi-Fi configuration, router/switch installation and network troubleshooting.",price:"Enquiry based pricing"},
{icon:"📹",name:"CCTV & Surveillance",desc:"Camera, NVR/DVR installation, configuration, remote viewing and maintenance.",price:"Enquiry based pricing"},
{icon:"🛡️",name:"AMC & IT Support",desc:"Preventive maintenance and ongoing IT support for offices and businesses.",price:"Enquiry based pricing"},
{icon:"🗄️",name:"Server & Data Storage",desc:"Server setup support, NAS configuration, storage and backup assistance.",price:"Enquiry based pricing"},
{icon:"🧰",name:"IT Hardware & Accessories",desc:"IT hardware, peripherals and equipment sourcing as per requirement.",price:"Enquiry based pricing"}]};
let data=JSON.parse(JSON.stringify(DEFAULT)), sbClient=null, loggedIn=false;
const configured=()=>SUPABASE_URL.startsWith("https://") && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes("PASTE_");
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function wa(){return "https://wa.me/"+data.phone.replace(/\D/g,"")+"?text="+encodeURIComponent("Hello Mahakal Digital Solutions, I want to enquire about your IT services.")}
function renderShared(){
 document.querySelectorAll("[data-brand]").forEach(e=>e.textContent=data.name);
 document.querySelectorAll("[data-phone]").forEach(e=>e.textContent="+"+data.phone);
 document.querySelectorAll("[data-address]").forEach(e=>e.textContent=data.address);
 document.querySelectorAll(".waLink").forEach(a=>a.href=wa());
 document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
 const cards=document.getElementById("serviceCards");
 if(cards) cards.innerHTML=data.services.map(s=>`<article class="card"><div class="ico">${esc(s.icon)}</div><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p><div class="price">${esc(s.price)}</div></article>`).join("");
}
async function initSite(){
 renderShared();
 if(configured() && window.supabase){
  sbClient=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
  try{const {data:r,error}=await sbClient.from("site_content").select("content").eq("id",1).single();if(!error&&r?.content){data={...DEFAULT,...r.content};renderShared();}}catch(e){console.warn("Supabase content load:",e)}
 }
}
function openAdmin(){document.getElementById("adminModal")?.classList.add("show")}
function closeAdmin(){document.getElementById("adminModal")?.classList.remove("show")}
async function login(){
 const st=document.getElementById("loginStatus");
 if(!configured()||!sbClient){st.textContent="Supabase is not available. Check project settings and connection.";return}
 const email=document.getElementById("adminEmail").value.trim(),password=document.getElementById("adminPass").value;
 st.textContent="Signing in…";
 const {error}=await sbClient.auth.signInWithPassword({email,password});
 if(error){st.textContent=error.message;return}
 loggedIn=true;document.getElementById("loginBox").classList.add("hidden");document.getElementById("adminArea").classList.remove("hidden");fillAdmin();
}
function fillAdmin(){
 document.getElementById("editName").value=data.name;document.getElementById("editPhone").value=data.phone;document.getElementById("editAddress").value=data.address;
 document.getElementById("editServices").innerHTML=data.services.map((s,i)=>editor(s,i)).join("");
}
function editor(s,i){return `<div class="adminItem"><div style="display:flex;justify-content:space-between"><b>Service ${i+1}</b><button class="close" onclick="removeService(${i})">Remove</button></div><div class="adminGrid"><input class="field" id="si${i}" value="${esc(s.icon)}" placeholder="Icon"><input class="field" id="sn${i}" value="${esc(s.name)}" placeholder="Service name"></div><input class="field" id="sd${i}" value="${esc(s.desc)}" placeholder="Description"><input class="field" id="sp${i}" value="${esc(s.price)}" placeholder="Pricing label"></div>`}
function collect(){return data.services.map((s,i)=>({icon:document.getElementById("si"+i)?.value??s.icon,name:document.getElementById("sn"+i)?.value??s.name,desc:document.getElementById("sd"+i)?.value??s.desc,price:document.getElementById("sp"+i)?.value??s.price}))}
function addService(){data.services=collect();data.services.push({icon:"⭐",name:"New service",desc:"Add service details here.",price:"Enquiry based pricing"});fillAdmin()}
function removeService(i){data.services=collect();data.services.splice(i,1);fillAdmin()}
async function saveAdmin(){
 if(!loggedIn||!sbClient){alert("Please login first.");return}
 data.services=collect();data.name=document.getElementById("editName").value.trim();data.phone=document.getElementById("editPhone").value.trim().replace(/\D/g,"");data.address=document.getElementById("editAddress").value.trim();
 const st=document.getElementById("adminStatus");st.textContent="Publishing…";
 const {error}=await sbClient.from("site_content").upsert({id:1,content:data});
 if(error){st.textContent="Could not publish: "+error.message;return}
 renderShared();st.textContent="Published successfully. Visitors will see updated content after refreshing.";
}
async function logout(){if(sbClient)await sbClient.auth.signOut();loggedIn=false;document.getElementById("adminArea").classList.add("hidden");document.getElementById("loginBox").classList.remove("hidden");document.getElementById("adminPass").value=""}
document.addEventListener("DOMContentLoaded",()=>{
 initSite();
 const adminBtn=document.getElementById("adminBtn");
 if(adminBtn && new URLSearchParams(location.search).get("admin")==="1")adminBtn.classList.remove("hidden");
});
