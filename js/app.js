const WHATSAPP = "5583987574183";
const products = [
  {id:1,name:"Bolo Piscininha de Limão",category:"especiais",categoryName:"Bolos especiais",description:"Bolo piscininha de limão, refrescante e cremoso.",price:25,image:"assets/produtos/bolo-piscininha-limao.jpg",art:"lemon"},
  {id:2,name:"Bolo Caramelizado de Abacaxi",category:"especiais",categoryName:"Bolos especiais",description:"Bolo caseiro caramelizado de abacaxi.",price:18,image:"assets/produtos/bolo-caramelizado-abacaxi.jpg",art:"pineapple"},
  {id:3,name:"Bolo Amanteigado",category:"caseiros",categoryName:"Bolos caseiros",description:"Bolo caseiro amanteigado, macio e saboroso.",price:14,image:"assets/produtos/bolo-amanteigado.jpg",art:""},
  {id:4,name:"Bolo Mesclado",category:"caseiros",categoryName:"Bolos caseiros",description:"A combinação clássica de massa branca e chocolate.",price:17,image:"assets/produtos/bolo-mesclado.jpg",art:"marble"}
];
const cart = {};
const money = n => n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const grid = document.getElementById("productGrid");
function renderProducts(filter="todos"){
  const list = filter==="todos" ? products : products.filter(p=>p.category===filter);
  grid.innerHTML = list.map(p=>`<article class="product-card">
    <div class="product-image"><div class="cake-art ${p.art}"></div><img class="product-photo" src="${p.image}" alt="${p.name}" onerror="this.remove()"></div>
    <div class="product-info"><span class="product-category">${p.categoryName}</span><h3>${p.name}</h3><p>${p.description}</p>
    <div class="product-bottom"><strong class="price">${money(p.price)}</strong><button class="add-btn" data-add="${p.id}" aria-label="Adicionar ${p.name}">+</button></div></div>
  </article>`).join("");
}
function renderCart(){
  const entries=Object.entries(cart).filter(([,q])=>q>0);
  const count=entries.reduce((s,[,q])=>s+q,0);
  const total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{
    const p=products.find(x=>x.id===Number(id));
    return `<div class="cart-line"><div><b>${p.name}</b><small>${money(p.price)} cada</small></div><div class="qty"><button data-minus="${id}" aria-label="Diminuir">−</button><b>${q}</b><button data-plus="${id}" aria-label="Aumentar">+</button></div></div>`;
  }).join(""):'<div class="empty-cart">Seu carrinho ainda está vazio.<br>Escolha um bolo delicioso! 🍰</div>';
}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();b.textContent="✓";setTimeout(()=>b.textContent="+",650)});
document.querySelector(".filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.filter)});
document.getElementById("cartItems").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){cart[plus.dataset.plus]=(cart[plus.dataset.plus]||0)+1}if(minus){const id=minus.dataset.minus;cart[id]=Math.max(0,(cart[id]||0)-1)}renderCart()});
const drawer=document.getElementById("cartDrawer"),backdrop=document.getElementById("cartBackdrop");
function openCart(){drawer.classList.add("open");backdrop.classList.add("open");drawer.setAttribute("aria-hidden","false")}
function closeCart(){drawer.classList.remove("open");backdrop.classList.remove("open");drawer.setAttribute("aria-hidden","true")}
document.getElementById("cartFab").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
backdrop.addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
document.getElementById("checkout").addEventListener("click",()=>{
  const entries=Object.entries(cart).filter(([,q])=>q>0);
  if(!entries.length){alert("Adicione pelo menos um produto ao seu pedido.");return}
  const lines=entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `• ${q}x ${p.name} — ${money(p.price*q)}`});
  const total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);
  const msg=`Olá, Taberna d'Bolo! Gostaria de fazer este pedido:\n\n${lines.join("\n")}\n\n*Total: ${money(total)}*\n\nPodem confirmar a disponibilidade, por favor?`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
});
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent = `© ${new Date().getFullYear()}`;
renderProducts();renderCart();
