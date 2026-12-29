// Catálogo estruturado no padrão oficial AliExpress Affiliates API (10 produtos reais curados)
const PRODUCTS = [
  {
    id: "AE-1005001",
    title: "Headphone ANC Pro 48dB Bluetooth 5.4 Hi-Res",
    category: "Áudio & Tech",
    price: 249.0,
    oldPrice: 429.0,
    rating: 4.9,
    sold: "4.8 mil+",
    delivery: "7–10 dias · Choice",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
    variants: ["Preto Fosco", "Titânio Prata", "Azul Meia-Noite"],
    specs: ["Cancelamento ativo híbrido de 48dB", "Bateria de até 70h com carga rápida USB-C", "Conexão multiponto (Notebook + Celular)"],
    tags: ["fone", "anc", "bluetooth", "audio", "musica"]
  },
  {
    id: "AE-1005002",
    title: "Smartwatch Ultra AMOLED 1.43\" GPS + Chamadas",
    category: "Wearables",
    price: 189.9,
    oldPrice: 349.0,
    rating: 4.8,
    sold: "11 mil+",
    delivery: "8–12 dias · Choice",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
    variants: ["Grafite", "Laranja Alpine", "Prata"],
    specs: ["Tela AMOLED 60Hz com Always-On Display", "Resistência 5ATM + 120 modos esportivos", "Bateria para até 12 dias de uso real"],
    tags: ["relogio", "smartwatch", "wearable", "gps", "presente"]
  },
  {
    id: "AE-1005003",
    title: "Teclado Mecânico 75% Gasket Wireless Hot-Swap",
    category: "Setup & PC",
    price: 279.0,
    oldPrice: 459.0,
    rating: 4.9,
    sold: "3.2 mil+",
    delivery: "8–11 dias · Choice",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85",
    variants: ["Switch Linear Cream", "Switch Tactile Brown"],
    specs: ["Tri-mode: Bluetooth 5.3, 2.4GHz e Cabo USB-C", "Estrutura Gasket com espuma acústica (som cremoso)", "Keycaps PBT Double-Shot + RGB configurável"],
    tags: ["teclado", "setup", "gamer", "pc", "mecanico"]
  },
  {
    id: "AE-1005004",
    title: "Mouse Ultraleve 49g Sensor PAW3395 26K DPI",
    category: "Setup & PC",
    price: 164.0,
    oldPrice: 289.0,
    rating: 4.9,
    sold: "6.4 mil+",
    delivery: "7–10 dias · Choice",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=85",
    variants: ["Branco Polar", "Preto Obsidian", "Coral Wincy"],
    specs: ["Sensor topo de linha PAW3395 sem delay", "Peso pena de 49g + skates 100% PTFE", "Bateria 65h com dongle 2.4GHz incluso"],
    tags: ["mouse", "setup", "gamer", "pc", "barato"]
  },
  {
    id: "AE-1005005",
    title: "Fone TWS Studio Pro com Estojo Smart & LDAC",
    category: "Áudio & Tech",
    price: 139.0,
    oldPrice: 239.0,
    rating: 4.8,
    sold: "9.1 mil+",
    delivery: "7–11 dias · Choice",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=85",
    variants: ["Branco Pérola", "Preto Carbono"],
    specs: ["Áudio Hi-Res LDAC + Modo Transparência", "4 microfones com redução de ruído em chamadas", "IPX5 resistente a suor e chuva leve"],
    tags: ["fone", "tws", "barato", "audio", "presente"]
  },
  {
    id: "AE-1005006",
    title: "Caixa de Som Bluetooth 30W 360° IPX7 Bass+",
    category: "Áudio & Tech",
    price: 179.0,
    oldPrice: 299.0,
    rating: 4.8,
    sold: "5.5 mil+",
    delivery: "8–12 dias · Choice",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85",
    variants: ["Preto", "Azul Marinho", "Cinza Urbano"],
    specs: ["30W RMS com radiadores passivos duplos", "À prova d'água IPX7 — perfeita para piscina", "Até 24h de reprodução contínua"],
    tags: ["caixa", "som", "bluetooth", "audio", "barato"]
  },
  {
    id: "AE-1005007",
    title: "SSD Portátil NVMe 1TB USB 3.2 1050MB/s Alumínio",
    category: "Setup & PC",
    price: 329.0,
    oldPrice: 499.0,
    rating: 4.9,
    sold: "2.9 mil+",
    delivery: "7–10 dias · Choice",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=85",
    variants: ["512GB", "1TB (Mais vendido)", "2TB"],
    specs: ["Transferência real até 1050MB/s para vídeos 4K", "Corpo em alumínio dissipador + cabo USB-C/A", "Compatível com Windows, Mac, Android e PS5"],
    tags: ["ssd", "setup", "pc", "armazenamento"]
  },
  {
    id: "AE-1005008",
    title: "Mini Drone 4K Dobrável com Estabilização & 2 Baterias",
    category: "Casa & Criadores",
    price: 369.0,
    oldPrice: 599.0,
    rating: 4.7,
    sold: "2.1 mil+",
    delivery: "9–13 dias · Choice",
    image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=800&q=85",
    variants: ["Kit 2 Baterias + Case", "Kit 3 Baterias"],
    specs: ["Câmera 4K estabilizada + transmissão ao vivo Wi-Fi", "Abaixo de 249g, dobrável e fácil de pilotar", "Retorno automático com 1 clique"],
    tags: ["drone", "video", "criadores", "camera"]
  },
  {
    id: "AE-1005009",
    title: "Câmera de Ação 4K 60fps Tela Dupla + Kit Acessórios",
    category: "Casa & Criadores",
    price: 289.0,
    oldPrice: 479.0,
    rating: 4.8,
    sold: "3.7 mil+",
    delivery: "8–12 dias · Choice",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=85",
    variants: ["Kit Completo 18 peças", "Câmera + Case Estanque"],
    specs: ["Estabilização eletrônica EIS 6 eixos", "Tela frontal para vlog/Reels + traseira touch", "Case à prova d'água até 30 metros incluso"],
    tags: ["camera", "video", "criadores", "reels"]
  },
  {
    id: "AE-1005010",
    title: "Luminária LED Bar de Monitor c/ Controle Sem Fio",
    category: "Casa & Criadores",
    price: 119.0,
    oldPrice: 199.0,
    rating: 4.9,
    sold: "7.8 mil+",
    delivery: "7–10 dias · Choice",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=85",
    variants: ["Preto Alumínio", "Preto + RGB Traseiro"],
    specs: ["Iluminação assimétrica sem reflexo na tela", "Controle giratório sem fio para brilho e temperatura", "Índice CRI Ra>95 para conforto visual à noite"],
    tags: ["luminaria", "setup", "casa", "barato", "presente"]
  }
];

const FREE_SHIP_TARGET = 199;
let state = {
  category: "Todos",
  search: "",
  sort: "featured",
  onlyFavs: false,
  favs: JSON.parse(localStorage.getItem("wincy_favs") || "[]"),
  cart: JSON.parse(localStorage.getItem("wincy_cart") || "[]"),
  coupon: localStorage.getItem("wincy_coupon") || ""
};

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const pctOff = (p) => Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

function saveState() {
  localStorage.setItem("wincy_favs", JSON.stringify(state.favs));
  localStorage.setItem("wincy_cart", JSON.stringify(state.cart));
  localStorage.setItem("wincy_coupon", state.coupon);
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.onlyFavs && !state.favs.includes(p.id)) return false;
    if (state.category !== "Todos" && p.category !== state.category) return false;
    if (q) {
      const hay = `${p.title} ${p.category} ${p.tags.join(" ")} ${p.specs.join(" ")}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });
  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sort === "discount-desc") list.sort((a, b) => pctOff(b) - pctOff(a));
  if (state.sort === "rating-desc") list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");
  const items = getFilteredProducts();

  if (!items.length) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = items.map((p) => {
    const isFav = state.favs.includes(p.id);
    const parcela = brl(p.price / 6);
    return `
      <article class="p-card">
        <div class="p-media" onclick="openModal('${p.id}')">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <div class="p-badges">
            <span class="p-discount">-${pctOff(p)}%</span>
            <span class="p-choice">Choice</span>
          </div>
          <button class="p-fav ${isFav ? "active" : ""}" onclick="event.stopPropagation(); toggleFav('${p.id}')" title="Favoritar">
            ${isFav ? "❤️" : "🤍"}
          </button>
        </div>
        <div class="p-body">
          <span class="p-cat">${p.category}</span>
          <h3 class="p-title" onclick="openModal('${p.id}')">${p.title}</h3>
          <div class="p-rating"><b>★ ${p.rating.toFixed(1)}</b> · ${p.sold} vendidos · ${p.delivery}</div>
          <div class="p-price-block">
            <div class="p-old">${brl(p.oldPrice)}</div>
            <div class="p-price-row">
              <span class="p-price">${brl(p.price)}</span>
              <span class="p-ship">Frete Grátis</span>
            </div>
            <div class="p-inst">ou 6x de ${parcela} sem juros</div>
          </div>
          <div class="p-actions">
            <button class="btn-add" onclick="addToCart('${p.id}')">+ Sacola</button>
            <button class="btn-view" onclick="openModal('${p.id}')">Ver</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function toggleFav(id) {
  if (state.favs.includes(id)) {
    state.favs = state.favs.filter((x) => x !== id);
    showToast("Removido dos favoritos");
  } else {
    state.favs.push(id);
    showToast("❤️ Salvo nos seus favoritos Wincy!");
  }
  saveState();
  updateCounters();
  renderProducts();
}

function addToCart(id, variant) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const v = variant || p.variants[0];
  const existing = state.cart.find((c) => c.id === id && c.variant === v);
  if (existing) existing.qty += 1;
  else state.cart.push({ id, variant: v, qty: 1 });
  saveState();
  updateCounters();
  renderCart();
  showToast(`🛍️ ${p.title.slice(0, 28)}... adicionado à sacola!`);
}

function changeQty(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveState();
  updateCounters();
  renderCart();
}

function updateCounters() {
  document.getElementById("favCount").textContent = state.favs.length;
  const totalQty = state.cart.reduce((acc, c) => acc + c.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
}

function renderCart() {
  const box = document.getElementById("cartItems");
  if (!state.cart.length) {
    box.innerHTML = `<div class="empty-state"><p>Sua sacola está vazia.</p><small>Escolha um dos 10 achados verificados!</small></div>`;
  } else {
    box.innerHTML = state.cart.map((c, idx) => {
      const p = PRODUCTS.find((x) => x.id === c.id);
      return `
        <div class="c-item">
          <img src="${p.image}" alt="${p.title}" />
          <div class="c-info">
            <b>${p.title}</b>
            <div style="font-size:11.5px;color:#64748B">${c.variant}</div>
            <small>${brl(p.price * c.qty)}</small>
          </div>
          <div class="qty-ctrl">
            <button onclick="changeQty(${idx}, -1)">−</button>
            <span>${c.qty}</span>
            <button onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
      `;
    }).join("");
  }

  const subtotal = state.cart.reduce((acc, c) => {
    const p = PRODUCTS.find((x) => x.id === c.id);
    return acc + (p ? p.price * c.qty : 0);
  }, 0);
  const discount = state.coupon === "WINCY15" ? subtotal * 0.15 : 0;
  const total = Math.max(0, subtotal - discount);

  document.getElementById("cartSubtotal").textContent = brl(subtotal);
  document.getElementById("discountRow").hidden = discount <= 0;
  document.getElementById("cartDiscount").textContent = `- ${brl(discount)}`;
  document.getElementById("cartTotal").textContent = brl(total);

  const pct = Math.min(100, (subtotal / FREE_SHIP_TARGET) * 100);
  document.getElementById("freeShipFill").style.width = `${pct}%`;
  document.getElementById("freeShipText").innerHTML = subtotal >= FREE_SHIP_TARGET
    ? `🎉 <b>Parabéns!</b> Você ganhou <b>Frete Grátis Choice</b>!`
    : `Faltam <b>${brl(FREE_SHIP_TARGET - subtotal)}</b> para Frete Grátis Choice`;
}

let selectedVariant = "";
function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  selectedVariant = p.variants[0];
  const modal = document.getElementById("productModal");
  document.getElementById("modalBody").innerHTML = `
    <img src="${p.image}" alt="${p.title}" />
    <div>
      <span class="p-cat">${p.category} · ${p.delivery}</span>
      <h2 style="font-size:24px;font-weight:900;margin:6px 0 8px;line-height:1.18">${p.title}</h2>
      <div class="p-rating"><b>★ ${p.rating.toFixed(1)}</b> · ${p.sold} pedidos verificados · ID ${p.id}</div>
      <div style="margin:14px 0">
        <span class="p-old">${brl(p.oldPrice)}</span>
        <div class="p-price-row">
          <span class="p-price" style="font-size:30px">${brl(p.price)}</span>
          <span class="p-discount">-${pctOff(p)}%</span>
        </div>
        <div class="p-inst">6x de ${brl(p.price / 6)} sem juros · Remessa Conforme inclusa</div>
      </div>
      <div style="font-size:12.5px;font-weight:700;color:#475569">Escolha a variante:</div>
      <div class="variant-row">
        ${p.variants.map((v, i) => `<button class="var-btn ${i === 0 ? "active" : ""}" onclick="pickVariant(this, '${v}')">${v}</button>`).join("")}
      </div>
      <ul class="spec-list">
        ${p.specs.map((s) => `<li>✓ ${s}</li>`).join("")}
      </ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn-primary" style="flex:1" onclick="addToCart('${p.id}', selectedVariant); closeModal();">Adicionar à Sacola</button>
        <button class="btn-glass" onclick="showToast('🔗 Link oficial AliExpress Affiliates pronto para conectar!')">Ver no AliExpress ↗</button>
      </div>
    </div>
  `;
  modal.hidden = false;
}
function pickVariant(btn, val) {
  selectedVariant = val;
  btn.parentElement.querySelectorAll(".var-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}
function closeModal() { document.getElementById("productModal").hidden = true; }

// Eventos de UI
document.getElementById("closeModalBtn").onclick = closeModal;
document.getElementById("productModal").onclick = (e) => { if (e.target.id === "productModal") closeModal(); };
document.getElementById("openCartBtn").onclick = () => { renderCart(); document.getElementById("cartDrawer").hidden = false; };
document.getElementById("closeCartBtn").onclick = () => { document.getElementById("cartDrawer").hidden = true; };
document.getElementById("cartDrawer").onclick = (e) => { if (e.target.id === "cartDrawer") e.target.hidden = true; };

document.getElementById("searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
    e.preventDefault();
    document.getElementById("searchInput").focus();
  }
  if (e.key === "Escape") {
    closeModal();
    document.getElementById("cartDrawer").hidden = true;
    document.getElementById("aiBox").hidden = true;
  }
});

document.querySelectorAll(".cat-pill").forEach((btn) => {
  btn.onclick = () => {
    state.onlyFavs = false;
    document.getElementById("favFilterBtn").classList.remove("active");
    state.category = btn.dataset.cat;
    document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  };
});
document.querySelectorAll(".strip-card").forEach((btn) => {
  btn.onclick = () => {
    const cat = btn.dataset.quickCat;
    const pill = [...document.querySelectorAll(".cat-pill")].find((p) => p.dataset.cat === cat);
    if (pill) pill.click();
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  };
});
document.getElementById("sortSelect").onchange = (e) => { state.sort = e.target.value; renderProducts(); };
document.getElementById("favFilterBtn").onclick = (e) => {
  state.onlyFavs = !state.onlyFavs;
  e.currentTarget.classList.toggle("active", state.onlyFavs);
  renderProducts();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
};
document.getElementById("resetFiltersBtn").onclick = () => {
  state.category = "Todos";
  state.search = "";
  state.onlyFavs = false;
  document.getElementById("searchInput").value = "";
  document.getElementById("favFilterBtn").classList.remove("active");
  document.querySelectorAll(".cat-pill").forEach((b, i) => b.classList.toggle("active", i === 0));
  renderProducts();
};
document.getElementById("copyCouponBtn").onclick = () => {
  state.coupon = "WINCY15";
  saveState();
  document.getElementById("couponInput").value = "WINCY15";
  showToast("🎟️ Cupom WINCY15 (15% OFF) aplicado automaticamente!");
};
document.getElementById("applyCouponBtn").onclick = () => {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  if (code === "WINCY15") {
    state.coupon = code;
    saveState();
    renderCart();
    showToast("🎉 Cupom WINCY15 aplicado: 15% OFF!");
  } else {
    showToast("Use o cupom WINCY15 para 15% OFF.");
  }
};
document.getElementById("checkoutBtn").onclick = () => {
  if (!state.cart.length) return showToast("Adicione pelo menos 1 produto primeiro!");
  showToast("✅ Pedido curado simulado! Na versão live, redireciona para checkout afiliado.");
};

// Mouse 3D Tilt no Showcase Flutuante estilo Apple
const stage = document.getElementById("heroStage");
const card = document.getElementById("showcaseCard");
stage.addEventListener("mousemove", (e) => {
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
});
stage.addEventListener("mouseleave", () => { card.style.transform = "rotateY(0deg) rotateX(0deg)"; });

// Cronômetro Oferta Relâmpago
let flashSec = 4 * 3600 + 59 * 60 + 12;
setInterval(() => {
  flashSec = Math.max(0, flashSec - 1);
  const h = String(Math.floor(flashSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((flashSec % 3600) / 60)).padStart(2, "0");
  const s = String(flashSec % 60).padStart(2, "0");
  document.getElementById("flashTimer").textContent = `Termina em ${h}:${m}:${s}`;
}, 1000);

// Assistente Wincy IA
const aiBox = document.getElementById("aiBox");
const aiMsgs = document.getElementById("aiMsgs");
const toggleAi = () => { aiBox.hidden = !aiBox.hidden; if (!aiBox.hidden) document.getElementById("aiInput").focus(); };
document.getElementById("aiFab").onclick = toggleAi;
document.getElementById("openAiFromHero").onclick = () => { aiBox.hidden = false; document.getElementById("aiInput").focus(); };
document.getElementById("closeAiBtn").onclick = () => { aiBox.hidden = true; };

function askWincyAi(q) {
  const text = q.trim();
  if (!text) return;
  aiMsgs.innerHTML += `<div class="ai-msg user">${text}</div>`;
  const low = text.toLowerCase();
  let matches = PRODUCTS.filter((p) => {
    if (low.includes("barato") || low.includes("200")) return p.price <= 200;
    return `${p.title} ${p.category} ${p.tags.join(" ")}`.toLowerCase().split(" ").some((w) => low.includes(w) && w.length > 2);
  });
  if (!matches.length) matches = PRODUCTS.slice(0, 3);
  const reply = matches.slice(0, 3).map((p) => `• <b>${p.title}</b> (${brl(p.price)})`).join("<br>");
  aiMsgs.innerHTML += `<div class="ai-msg bot">Separei os melhores achados Choice pra você:<br><br>${reply}<br><br>Já filtrei na tela! Use <b>WINCY15</b> para 15% OFF.</div>`;
  aiMsgs.scrollTop = aiMsgs.scrollHeight;
  if (low.includes("fone")) { state.search = "fone"; renderProducts(); }
  else if (low.includes("setup") || low.includes("gamer")) { state.category = "Setup & PC"; renderProducts(); }
  else if (low.includes("barato") || low.includes("200")) { state.sort = "price-asc"; renderProducts(); }
}

document.getElementById("aiForm").onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById("aiInput");
  askWincyAi(inp.value);
  inp.value = "";
};
document.querySelectorAll(".ai-chips button").forEach((b) => { b.onclick = () => askWincyAi(b.dataset.ai); });

// Init
updateCounters();
renderProducts();
renderCart();
