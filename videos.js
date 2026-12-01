
// Replace these sample entries with your own YouTube Shorts URLs.
// Use the full URL, for example: https://www.youtube.com/shorts/VIDEO_ID
const SHORTS = [
 {title:"Computer & Laptop Care",description:"Add your short video about laptop and desktop maintenance.",url:""},
 {title:"Quick IT Troubleshooting Tip",description:"Share a useful fix or troubleshooting tip.",url:""},
 {title:"Networking & Wi-Fi Tips",description:"Add a short about routers, Wi-Fi or office networking.",url:""}
];
function getYouTubeId(url){
 const m=String(url||"").match(/(?:shorts\/|youtu\.be\/|watch\?v=|embed\/)([A-Za-z0-9_-]{6,})/);
 return m?m[1]:"";
}
document.addEventListener("DOMContentLoaded",()=>{
 const grid=document.getElementById("videoGrid"); if(!grid)return;
 grid.innerHTML=SHORTS.map(v=>{
  const id=getYouTubeId(v.url);
  return `<article class="videoCard">${id?`<iframe class="videoFrame" src="https://www.youtube-nocookie.com/embed/${id}" title="${v.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%;border:0"></iframe>`:`<div class="videoFrame">▶<span>YOUR YOUTUBE SHORT</span></div>`}<div class="videoInfo"><h3>${v.title}</h3><p>${v.description}</p>${id?`<a href="${v.url}" target="_blank" rel="noopener">Watch on YouTube ↗</a>`:`<span class="muted">Add your YouTube Shorts URL in assets/videos.js</span>`}</div></article>`;
 }).join("");
});
