const SHORTS = [
 {
   title: "Full Laptop Restoration & Repair",
   description: "Watch a complete broken laptop restored from the inside out—screen, cleaning, and hardware repair.",
   file: "assets/laptop repr.mp4"
 },
 {
   title: "Quick IT Troubleshooting Tip",
   description: "Helpful tech tips and quick computer fixes coming soon.",
   file: ""
 },
 {
   title: "Networking & Wi-Fi Tips",
   description: "Router setup, Wi-Fi range and office networking guides coming soon.",
   file: ""
 }
];

document.addEventListener("DOMContentLoaded", () => {
 const grid = document.getElementById("videoGrid");
 if (!grid) return;
 grid.innerHTML = SHORTS.map(v => {
  return `<article class="videoCard">${v.file ? `<video class="videoFrame" src="${v.file}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;background:#000"></video>` : `<div class="videoFrame">▶<span>COMING SOON</span></div>`}<div class="videoInfo"><h3>${v.title}</h3><p>${v.description}</p>${v.file ? `<span style="color:var(--blue);font-weight:800">● Mahakal Digital Solutions</span>` : `<span class="muted">New video uploading soon</span>`}</div></article>`;
 }).join("");
});
