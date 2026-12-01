const SHORTS = [
 {
   title: "Fix Mac Grey Flashing Folder Question Mark",
   description: "Quick step-by-step guide to fix startup disk issues on Apple Mac.",
   url: "https://youtu.be"
 },
 {
   title: "Quick IT Troubleshooting Tip",
   description: "Helpful tech tips and quick computer fixes coming soon.",
   url: ""
 },
 {
   title: "Networking & Wi-Fi Tips",
   description: "Router setup, Wi-Fi range and office networking guides coming soon.",
   url: ""
 }
];
function getYouTubeId(url){
 const m=String(url||"").match(/(?:shorts\/|youtu\.be\/|watch\?v=|embed\/)([A-Za-z0-9_-]{6,})/);
 return m?m[1]:"";
}
document.addEventListener("DOMContentLoaded",()=>{
 const grid=document.getElementById("videoGrid"); if(!grid)return;
 grid.innerHTML=SHORTS.map(v=>{
  const id=getYouTubeId(v.url);
  return `<article class="videoCard">${id?`<iframe class="videoFrame" src="https://youtube.com{id}" title="${v.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%;border:0"></iframe>`:`<div class="videoFrame">▶<span>COMING SOON</span></div>`}<div class="videoInfo"><h3>${v.title}</h3><p>${v.description}</p>${id?`<a href="${v.url}" target="_blank" rel="noopener">Watch on YouTube ↗</a>`:`<span class="muted">New video uploading soon</span>`}</div></article>`;
 }).join("");
});
