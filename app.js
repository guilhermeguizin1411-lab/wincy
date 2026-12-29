const PRODUCTS = [
  {
    id: "AE-1005001",
    title: "Headphone ANC 48dB",
    category: "Áudio",
    price: 249.0,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
    variants: ["Preto", "Prata", "Azul"],
    specs: ["Cancelamento híbrido 48dB", "Bateria até 70h · USB-C", "Bluetooth 5.4 multiponto"]
  },
  {
    id: "AE-1005002",
    title: "Smartwatch AMOLED GPS",
    category: "Wearables",
    price: 189.9,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85",
    variants: ["Grafite", "Laranja", "Prata"],
    specs: ["Tela AMOLED 1.43\" 60Hz", "Resistência 5ATM + GPS", "Bateria de até 12 dias"]
  },
  {
    id: "AE-1005003",
    title: "Teclado Mecânico 75%",
    category: "Setup",
    price: 279.0,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85",
    variants: ["Linear", "Tactile"],
    specs: ["Tri-mode sem fio + USB-C", "Estrutura Gasket acústica", "Keycaps PBT Double-Shot"]
  },
  {
    id: "AE-1005004",
    title: "Mouse Ultraleve 49g",
    category: "Setup",
    price: 164.0,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=85",
    variants: ["Branco", "Preto", "Coral"],
    specs: ["Sensor PAW3395 26K DPI", "Peso pena 49g + PTFE", "Dongle 2.4GHz · 65h"]
  },
  {
    id: "AE-1005005",
    title: "Fone TWS Studio LDAC",
    category: "Áudio",
    price: 139.0,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=85",
    variants: ["Pérola", "Carbono"],
    specs: ["Áudio Hi-Res LDAC", "4 microfones ENC", "Resistente a suor IPX5"]
  },
  {
    id: "AE-1005006",
    title: "Caixa Bluetooth 30W",
    category: "Áudio",
    price: 179.0,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85",
    variants: ["Preto", "Marinho"],
    specs: ["30W RMS som 360°", "À prova d'água IPX7", "Até 24h de reprodução"]
  },
  {
    id: "AE-1005007",
    title: "SSD NVMe Portátil 1TB",
    category: "Setup",
    price: 329.0,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=85",
    variants: ["512GB", "1TB", "2TB"],
    specs: ["Velocidade até 1050MB/s", "Corpo em alumínio", "USB-C / Windows / Mac"]
  },
  {
    id: "AE-1005008",
    title: "Mini Drone 4K Dobrável",
    category: "Criadores",
    price: 369.0,
    image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=800&q=85",
    variants: ["2 Baterias", "3 Baterias"],
    specs: ["Câmera 4K estabilizada", "Abaixo de 249g dobrável", "Retorno automático"]
  },
  {
    id: "AE-1005009",
    title: "Câmera de Ação 4K",
    category: "Criadores",
    price: 289.0,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=85",
    variants: ["Kit 18 peças", "Padrão"],
    specs: ["4K 60fps + EIS 6 eixos", "Tela frontal para vlog", "Case estanque 30m"]
  },
  {
    id: "AE-1005010",
    title: "Luminária LED Monitor",
    category: "Criadores",
    price: 119.0,
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=85",
    variants: ["Alumínio", "RGB Traseiro"],
    specs: ["Luz assimétrica sem reflexo", "Controle giratório sem fio", "Índice de cor CRI > 95"]
  }
];

const THEMES = [
  { id: "peach", label: "Solar" },
  { id: "terracotta", label: "Pele" },
  { id: "sunset", label: "Coral" }
];

let state = {
  category: "Todos",
  search: "",
  sort: "featured",
  onlyFavs: false,
  themeIdx: 0,
  selectedVar: {},
  favs: JSON.parse(localStorage.getItem("wincy_v2_favs") || "[]"),
  cart: JSON.parse(localStorage.getItem("wincy_v2_cart") || "[]"),
  coupon: localStorage.getItem("wincy_v2_coupon") || ""
};

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window.__t);
  window.__t = setTimeout(() => { el.hidden = true; }, 2200);
}

function persist() {
  localStorage.setItem("wincy_v2_favs", JSON.stringify(state.favs));
  localStorage.setItem("wincy_v2_cart", JSON.stringify(state.cart));
  localStorage.setItem("wincy_v2_coupon", state.coupon);
}

function filtered() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.onlyFavs && !state.favs.includes(p.id)) return false;
    if (state.category !== "Todos" && p.category !== state.category) return false;
    if (q) return `${p.title} ${p.category} ${p.specs.join(" ")}`.toLowerCase().includes(q);
    return true;
  });
  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  return list;
}

function renderGrid() {
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");
  const list = filtered();
  if (!list.length) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = list.map((p) => {
    const isFav = state.favs.includes(p.id);
    const activeVar = state.selectedVar[p.id] || p.variants[0];
    return `
      <div class="flip-scene">
        <div class="flip-card" id="card-${p.id}">
          <!-- FRENTE MINIMALISTA -->
          <div class="face face-front">
            <div class="thumb">
              <img src="${p.image}" alt="${p.title}" />
              <div class="card-top-btns">
                <button class="mini-circle ${isFav ? "fav-on" : ""}" onclick="toggleFav('${p.id}')" title="Salvar">${isFav ? "♥" : "♡"}</button>
                <button class="mini-circle" onclick="flipCard('${p.id}')" title="Virar card 3D">↻</button>
              </div>
            </div>
            <div class="front-meta">
              <div>
                <div class="front-cat">${p.category}</div>
                <div class="front-title">${p.title}</div>
              </div>
              <div class="front-row">
                <span class="front-price">${brl(p.price)}</span>
                <button class="add-round" onclick="addToCart('${p.id}')" title="Adicionar à sacola">+</button>
              </div>
            </div>
          </div>

          <!-- VERSO 3D INTERATIVO -->
          <div class="face face-back">
            <div class="back-head">
              <h4>${p.title}</h4>
              <button class="mini-circle" onclick="flipCard('${p.id}')" title="Voltar">↺</button>
            </div>
            <ul class="back-specs">
              ${p.specs.map((s) => `<li>${s}</li>`).join("")}
            </ul>
            <div class="var-pills">
              ${p.variants.map((v) => `<button class="v-pill ${v === activeVar ? "active" : ""}" onclick="pickVar('${p.id}','${v}', this)">${v}</button>`).join("")}
            </div>
            <div class="back-actions">
              <strong style="font-family:'Space Grotesk',sans-serif;font-size:19px">${brl(p.price)}</strong>
              <button class="btn-magnetic primary sm" onclick="addToCart('${p.id}')">+ Sacola</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function flipCard(id) {
  document.getElementById(`card-${id}`)?.classList.toggle("is-flipped");
}

function pickVar(id, v, btn) {
  state.selectedVar[id] = v;
  btn.parentElement.querySelectorAll(".v-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

function toggleFav(id) {
  if (state.favs.includes(id)) {
    state.favs = state.favs.filter((x) => x !== id);
    toast("Removido dos salvos");
  } else {
    state.favs.push(id);
    toast("♥ Salvo na sua lista");
  }
  persist();
  syncBadges();
  renderGrid();
}

function addToCart(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const v = state.selectedVar[id] || p.variants[0];
  const hit = state.cart.find((c) => c.id === id && c.variant === v);
  if (hit) hit.qty += 1;
  else state.cart.push({ id, variant: v, qty: 1 });
  persist();
  syncBadges();
  renderCart();
  toast(`+ ${p.title}`);
}

function changeQty(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  persist();
  syncBadges();
  renderCart();
}

function syncBadges() {
  document.getElementById("dockFavCount").textContent = state.favs.length;
  document.getElementById("dockCartCount").textContent = state.cart.reduce((a, c) => a + c.qty, 0);
}

function renderCart() {
  const body = document.getElementById("cartItems");
  if (!state.cart.length) {
    body.innerHTML = `<div style="text-align:center;padding:24px 8px;color:#78695F;font-size:13.5px">Sua sacola está vazia.</div>`;
  } else {
    body.innerHTML = state.cart.map((c, idx) => {
      const p = PRODUCTS.find((x) => x.id === c.id);
      return `
        <div class="c-row">
          <img src="${p.image}" alt="${p.title}" />
          <div class="c-mid">
            <b>${p.title}</b>
            <div style="font-size:11px;color:#78695F">${c.variant}</div>
            <small>${brl(p.price * c.qty)}</small>
          </div>
          <div class="qty">
            <button onclick="changeQty(${idx}, -1)">−</button>
            <span>${c.qty}</span>
            <button onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
      `;
    }).join("");
  }
  const sub = state.cart.reduce((a, c) => a + (PRODUCTS.find((x) => x.id === c.id)?.price || 0) * c.qty, 0);
  const tot = state.coupon === "WINCY15" ? sub * 0.85 : sub;
  document.getElementById("cartTotal").textContent = brl(tot);
}

function cycleTheme() {
  state.themeIdx = (state.themeIdx + 1) % THEMES.length;
  const t = THEMES[state.themeIdx];
  document.body.dataset.theme = t.id;
  document.getElementById("themeLabel").textContent = t.label;
  toast(`Degradê: ${t.label}`);
}

// Hero 3D Tilt + Flip
const heroStage = document.getElementById("heroStage");
const heroCard = document.getElementById("heroFlipCard");
heroStage.addEventListener("mousemove", (e) => {
  if (heroCard.classList.contains("flipped")) return;
  const r = heroStage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  heroCard.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
});
heroStage.addEventListener("mouseleave", () => {
  if (!heroCard.classList.contains("flipped")) heroCard.style.transform = "rotateY(0) rotateX(0)";
});
heroCard.addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  heroCard.classList.toggle("flipped");
});
document.getElementById("flipHeroBtn").onclick = () => heroCard.classList.toggle("flipped");

// Botões magnéticos sutis
document.querySelectorAll("[data-magnetic]").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const r = btn.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
});

// Janela Flutuante Arrastável da Sacola
const cartWin = document.getElementById("cartWindow");
const dragBar = document.getElementById("cartDragHandle");
let dragging = false, offX = 0, offY = 0;
dragBar.addEventListener("mousedown", (e) => {
  if (e.target.closest("button")) return;
  dragging = true;
  const r = cartWin.getBoundingClientRect();
  offX = e.clientX - r.left;
  offY = e.clientY - r.top;
  cartWin.style.right = "auto";
  cartWin.style.bottom = "auto";
  cartWin.style.left = `${r.left}px`;
  cartWin.style.top = `${r.top}px`;
});
window.addEventListener("mousemove", (e) => {
  if (!dragging) return;
  cartWin.style.left = `${Math.max(8, Math.min(window.innerWidth - cartWin.offsetWidth - 8, e.clientX - offX))}px`;
  cartWin.style.top = `${Math.max(8, Math.min(window.innerHeight - 80, e.clientY - offY))}px`;
});
window.addEventListener("mouseup", () => { dragging = false; });

// Dock Inferior Interativo
document.querySelectorAll(".dock-item").forEach((item) => {
  item.onclick = () => {
    const action = item.dataset.dock;
    document.querySelectorAll(".dock-item").forEach((d) => d.classList.remove("active"));
    item.classList.add("active");
    if (action === "vitrine") window.scrollTo({ top: 0, behavior: "smooth" });
    if (action === "catalogo") {
      state.onlyFavs = false;
      renderGrid();
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    }
    if (action === "buscar") {
      const inp = document.getElementById("searchInput");
      inp.focus();
      inp.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (action === "salvos") {
      state.onlyFavs = !state.onlyFavs;
      renderGrid();
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
      toast(state.onlyFavs ? "Mostrando seus salvos" : "Mostrando tudo");
    }
    if (action === "sacola") {
      renderCart();
      cartWin.hidden = !cartWin.hidden;
    }
    if (action === "tema") cycleTheme();
  };
});

// Filtros, Busca, Tema, Cupom
document.getElementById("themeCycleBtn").onclick = cycleTheme;
document.getElementById("closeCartBtn").onclick = () => { cartWin.hidden = true; };
document.getElementById("searchInput").addEventListener("input", (e) => { state.search = e.target.value; renderGrid(); });
document.getElementById("sortSelect").onchange = (e) => { state.sort = e.target.value; renderGrid(); };
document.querySelectorAll(".f-btn").forEach((b) => {
  b.onclick = () => {
    state.onlyFavs = false;
    state.category = b.dataset.cat;
    document.querySelectorAll(".f-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    renderGrid();
  };
});
document.getElementById("resetBtn").onclick = () => {
  state.category = "Todos";
  state.search = "";
  state.onlyFavs = false;
  document.getElementById("searchInput").value = "";
  document.querySelectorAll(".f-btn").forEach((x, i) => x.classList.toggle("active", i === 0));
  renderGrid();
};
document.getElementById("applyCouponBtn").onclick = () => {
  const c = document.getElementById("couponInput").value.trim().toUpperCase();
  if (c === "WINCY15") {
    state.coupon = c;
    persist();
    renderCart();
    toast("WINCY15 aplicado (-15%)");
  } else {
    toast("Use WINCY15 para 15% OFF");
  }
};
document.getElementById("checkoutBtn").onclick = () => {
  if (!state.cart.length) return toast("Adicione um item primeiro");
  toast("Pedido pronto na prévia Wincy");
};

syncBadges();
renderGrid();
renderCart();
