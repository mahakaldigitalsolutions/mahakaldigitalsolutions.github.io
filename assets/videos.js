const SHORTS = [
 {
   title: "Tech Support & IT Solutions",
   description: "Watch our quick guide and service update from Mahakal Digital Solutions.",
   embed: "https://youtube.com/embed/V6opaKaLxgY",
   url: "https://youtu.be/V6opaKaLxgY"
 },
 {
   title: "Quick IT Troubleshooting Tip",
   description: "Helpful tech tips and quick computer fixes coming soon.",
   embed: "",
   url: ""
 },
 {
   title: "Networking & Wi-Fi Tips",
   description: "Router setup, Wi-Fi range and office networking guides coming soon.",
   embed: "",
   url: ""
 }
];

document.addEventListener("DOMContentLoaded", () => {
 const grid = document.getElementById("videoGrid");
 if (!grid) return;
 grid.innerHTML = SHORTS.map(v => {
  return `<article class="videoCard">${v.embed ? `<iframe class="videoFrame" src="${v.embed}" title="${v.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen style="width:100%;border:0"></iframe>` : `<div class="videoFrame">▶<span>COMING SOON</span></div>`}<div class="videoInfo"><h3>${v.title}</h3><p>${v.description}</p>${v.url ? `<a href="${v.url}" target="_blank" rel="noopener">Watch on YouTube ↗</a>` : `<span class="muted">New video uploading soon</span>`}</div></article>`;
 }).join("");
});
