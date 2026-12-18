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

/* SHOP ACC - GIO HANG */
(() => {
  const KEY = "shop_acc_cart_v1";

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(cart)) cart = [];
  } catch {
    cart = [];
  }

  const save = () => {
    localStorage.setItem(KEY, JSON.stringify(cart));
    renderCart();
  };

  const money = n =>
    new Intl.NumberFormat("vi-VN").format(n) + "đ";

  // Nút giỏ hàng
  const button = document.createElement("button");
  button.id = "shopCartButton";
  button.innerHTML = "🛒 Giỏ hàng (0)";
  button.style.cssText = `
    position:fixed;right:18px;bottom:25px;z-index:99999;
    background:linear-gradient(120deg,#8845ed,#ce43d0);
    color:white;border:0;border-radius:30px;
    padding:15px 22px;font-size:15px;font-weight:bold;
    box-shadow:0 5px 20px #0008;
  `;
  document.body.appendChild(button);

  // Khung giỏ hàng
  const panel = document.createElement("div");
  panel.id = "shopCartPanel";
  panel.style.cssText = `
    display:none;position:fixed;z-index:100000;
    inset:10% 5%;background:#171222;color:white;
    border:1px solid #7650a5;border-radius:18px;
    padding:20px;overflow:auto;font-family:Arial;
    box-shadow:0 10px 40px #000b;
  `;
  document.body.appendChild(panel);

  function renderCart() {
    button.innerHTML = `🛒 Giỏ hàng (${cart.length})`;

    panel.innerHTML = `
      <h2>🛒 Giỏ hàng của bạn</h2>
      <button id="closeShopCart"
        style="float:right;padding:9px">Đóng ✕</button>
      <hr>
      ${cart.length ? cart.map((item, i) => `
        <div style="padding:12px;border-bottom:1px solid #55436b">
          <b>${item.name}</b>
          <p>${item.id}</p>
          <b style="color:#ce91ff">${money(item.price)}</b>
          <button data-remove="${i}"
            style="float:right;padding:7px">Xóa</button>
        </div>
      `).join("") : "<p>Giỏ hàng đang trống.</p>"}
      <h3>Tổng tiền: ${money(
        cart.reduce((sum, item) => sum + item.price, 0)
      )}</h3>
      <p style="color:#bbb;font-size:13px">
        Đây là giỏ hàng thử nghiệm. Chưa thực hiện thanh toán.
      </p>
    `;

    panel.querySelector("#closeShopCart").onclick =
      () => panel.style.display = "none";

    panel.querySelectorAll("[data-remove]").forEach(btn => {
      btn.onclick = () => {
        cart.splice(Number(btn.dataset.remove), 1);
        save();
      };
    });
  }

  button.onclick = () => {
    renderCart();
    panel.style.display = "block";
  };

  // Thêm sản phẩm từ trang chi tiết
  document.addEventListener("click", event => {
    const btn = event.target.closest("button");
    if (!btn) return;

    if (!/Mua thử|Mua ngay/i.test(btn.innerText)) return;

    const area = btn.closest(
      '[role="dialog"],dialog,.modal,.account-modal'
    ) || btn.parentElement.parentElement;

    const content = area.innerText || "";
    const id = content.match(/\b(?:FF|LQ|RB|PB)\d{3}\b/i);
    const price = content.match(
      /([\d.,]+)\s*(?:đ|₫)/i
    );

    if (!id || !price) {
      alert("Không đọc được mã acc hoặc giá. Vui lòng kiểm tra lại.");
      return;
    }

    const name =
      area.querySelector("h1,h2,h3")?.innerText ||
      "Tài khoản game " + id[0];

    const amount = Number(
      price[1].replace(/[.,]/g, "")
    );

    if (cart.some(item => item.id === id[0])) {
      alert("Acc này đã có trong giỏ hàng!");
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    cart.push({
      id: id[0],
      name,
      price: amount
    });

    save();
    alert("Đã thêm " + id[0] + " vào giỏ hàng!");
  }, true);

  renderCart();
})();
