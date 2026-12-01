const SHORTS = [
 {
   title: "Fix Mac Grey Flashing Folder Question Mark",
   description: "Quick step-by-step guide to fix startup disk issues on Apple Mac.",
   id: "4MXa-UgS5k8",
   url: "https://youtu.be"
 },
 {
   title: "Quick IT Troubleshooting Tip",
   description: "Helpful tech tips and quick computer fixes coming soon.",
   id: "",
   url: ""
 },
 {
   title: "Networking & Wi-Fi Tips",
   description: "Router setup, Wi-Fi range and office networking guides coming soon.",
   id: "",
   url: ""
 }
];

document.addEventListener("DOMContentLoaded", () => {
 const grid = document.getElementById("videoGrid");
 if (!grid) return;
 grid.innerHTML = SHORTS.map(v => {
  return `<article class="videoCard">${v.id ? `<a href="${v.url}" target="_blank" rel="noopener" class="videoFrame" style="background:linear-gradient(to top,#0b1428d9,#00000033),url('https://youtube.com{v.id}/hqdefault.jpg') center/cover no-repeat;text-decoration:none"><div style="background:#ff0000;width:62px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:22px;box-shadow:0 8px 25px #0006">▶</div></a>` : `<div class="videoFrame">▶<span>COMING SOON</span></div>`}<div class="videoInfo"><h3>${v.title}</h3><p>${v.description}</p>${v.id ? `<a href="${v.url}" target="_blank" rel="noopener">Watch on YouTube ↗</a>` : `<span class="muted">New video uploading soon</span>`}</div></article>`;
 }).join("");
});
