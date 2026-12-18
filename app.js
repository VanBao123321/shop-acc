const accounts=[
 {id:"FF001",game:"Free Fire",name:"Free Fire - Bộ sưu tập nổi bật",desc:"Tài khoản mẫu · Thông tin minh họa",price:250000,icon:"🔥"},
 {id:"FF002",game:"Free Fire",name:"Free Fire - Kho đồ đa dạng",desc:"Tài khoản mẫu · Thông tin minh họa",price:420000,icon:"🎯"},
 {id:"LQ001",game:"Liên Quân",name:"Liên Quân - Tướng và trang phục",desc:"Tài khoản mẫu · Thông tin minh họa",price:350000,icon:"⚔️"},
 {id:"LQ002",game:"Liên Quân",name:"Liên Quân - Bộ sưu tập mùa",desc:"Tài khoản mẫu · Thông tin minh họa",price:590000,icon:"🏆"},
 {id:"RB001",game:"Roblox",name:"Roblox - Tài khoản trải nghiệm",desc:"Tài khoản mẫu · Thông tin minh họa",price:120000,icon:"🧱"},
 {id:"PB001",game:"PUBG Mobile",name:"PUBG Mobile - Tài khoản mẫu",desc:"Tài khoản mẫu · Thông tin minh họa",price:480000,icon:"🎯"}
];
let selectedGame="all";
const grid=document.getElementById("accountGrid");
const money=n=>new Intl.NumberFormat("vi-VN").format(n)+"đ";
function render(){
 let list=accounts.filter(a=>(selectedGame==="all"||a.game===selectedGame)&&(`${a.name} ${a.id} ${a.game}`.toLowerCase().includes(document.getElementById("searchInput").value.toLowerCase())));
 const sort=document.getElementById("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 document.getElementById("resultCount").textContent=`Đang hiển thị ${list.length} tài khoản mẫu`;
 grid.innerHTML=list.map(a=>`<article class="account-card"><div class="account-art"><small>${a.id}</small>${a.icon}</div><div class="account-info"><h3>${a.name}</h3><p>${a.game} · ${a.desc}</p><div class="card-bottom"><span class="price">${money(a.price)}</span><button class="small-btn" data-detail="${a.id}">Xem chi tiết</button></div></div></article>`).join("")||'<p class="muted">Không tìm thấy tài khoản phù hợp.</p>';
}
render();
document.querySelectorAll(".game-tile").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".game-tile").forEach(x=>x.classList.remove("active"));btn.classList.add("active");selectedGame=btn.dataset.game;render()}));
document.getElementById("searchInput").addEventListener("input",render);document.getElementById("sortSelect").addEventListener("change",render);
const accountDialog=document.getElementById("accountDialog");
grid.addEventListener("click",e=>{const b=e.target.closest("[data-detail]");if(!b)return;const a=accounts.find(x=>x.id===b.dataset.detail);document.getElementById("accountDetail").innerHTML=`<div class="eyebrow">${a.game} · ${a.id}</div><h2>${a.name}</h2><div class="account-art">${a.icon}</div><p class="muted">${a.desc}. Đây chỉ là sản phẩm minh họa, chưa phải tài khoản đang bán.</p><h2 class="price">${money(a.price)}</h2><button class="btn primary full" id="demoBuy">Mua thử (chưa hoạt động)</button>`;accountDialog.showModal();document.getElementById("demoBuy").onclick=()=>showToast("Đây là bản mẫu, chức năng mua hàng chưa được kết nối.");});
document.getElementById("loginBtn").onclick=()=>document.getElementById("loginDialog").showModal();
document.getElementById("walletBtn").onclick=()=>document.getElementById("walletDialog").showModal();
document.getElementById("demoLogin").onclick=()=>document.getElementById("loginDialog").close();
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");
function showToast(s){const t=document.getElementById("toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2500)}
