const SHORTS = [
 {
   title: "Full Laptop Restoration & Repair",
   description: "Watch a complete broken laptop restored from the inside out—screen, cleaning, and hardware repair.",
   id: "V6opaKaLxgY"
 },
 {
   title: "Quick IT Troubleshooting Tip",
   description: "Helpful tech tips and quick computer fixes coming soon.",
   id: ""
 },
 {
   title: "Networking & Wi-Fi Tips",
   description: "Router setup, Wi-Fi range and office networking guides coming soon.",
   id: ""
 }
];

document.addEventListener("DOMContentLoaded", () => {
 const grid = document.getElementById("videoGrid");
 if (!grid) return;
 const yt = "https:" + "//youtu.be/";
 const imgBase = ["https:", "", "img.youtube.com", "vi", ""].join("/");
 grid.innerHTML = SHORTS.map(v => {
  const link = v.id ? yt + v.id : "";
  const thumb = v.id ? imgBase + v.id + "/hqdefault.jpg" : "";
  return `<article class="videoCard">${v.id ? `<a href="${link}" target="_blank" rel="noopener" class="videoFrame" style="background:linear-gradient(to top,#0b1428e6,#00000022),url('${thumb}') center/cover no-repeat;text-decoration:none"><div style="background:#ff0000;width:64px;height:46px;border-radius:12px;display:grid;place-items:center;font-size:22px;color:#fff;box-shadow:0 8px 25px #0008">▶</div></a>` : `<div class="videoFrame">▶<span>COMING SOON</span></div>`}<div class="videoInfo"><h3>${v.title}</h3><p>${v.description}</p>${v.id ? `<a href="${link}" target="_blank" rel="noopener">Watch Video ↗</a>` : `<span class="muted">New video uploading soon</span>`}</div></article>`;
 }).join("");
});
