const PRODUCTS = [
  { id: "AE-1005001", title: "Headphone ANC 48dB", category: "Áudio", price: 249.0, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85", variants: ["Preto", "Prata", "Azul"], specs: ["Cancelamento híbrido 48dB", "Bateria até 70h · USB-C", "Bluetooth 5.4 multiponto"] },
  { id: "AE-1005002", title: "Smartwatch AMOLED GPS", category: "Wearables", price: 189.9, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85", variants: ["Grafite", "Laranja", "Prata"], specs: ["Tela AMOLED 1.43\" 60Hz", "Resistência 5ATM + GPS", "Bateria de até 12 dias"] },
  { id: "AE-1005003", title: "Teclado Mecânico 75%", category: "Setup", price: 279.0, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85", variants: ["Linear", "Tactile"], specs: ["Tri-mode sem fio + USB-C", "Estrutura Gasket acústica", "Keycaps PBT Double-Shot"] },
  { id: "AE-1005004", title: "Mouse Ultraleve 49g", category: "Setup", price: 164.0, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=85", variants: ["Branco", "Preto", "Coral"], specs: ["Sensor PAW3395 26K DPI", "Peso pena 49g + PTFE", "Dongle 2.4GHz · 65h"] },
  { id: "AE-1005005", title: "Fone TWS Studio LDAC", category: "Áudio", price: 139.0, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=85", variants: ["Pérola", "Carbono"], specs: ["Áudio Hi-Res LDAC", "4 microfones ENC", "Resistente a suor IPX5"] },
  { id: "AE-1005006", title: "Caixa Bluetooth 30W", category: "Áudio", price: 179.0, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85", variants: ["Preto", "Marinho"], specs: ["30W RMS som 360°", "À prova d'água IPX7", "Até 24h de reprodução"] },
  { id: "AE-1005007", title: "SSD NVMe Portátil 1TB", category: "Setup", price: 329.0, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=85", variants: ["512GB", "1TB", "2TB"], specs: ["Velocidade até 1050MB/s", "Corpo em alumínio", "USB-C / Windows / Mac"] },
  { id: "AE-1005008", title: "Mini Drone 4K Dobrável", category: "Criadores", price: 369.0, image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=800&q=85", variants: ["2 Baterias", "3 Baterias"], specs: ["Câmera 4K estabilizada", "Abaixo de 249g dobrável", "Retorno automático"] },
  { id: "AE-1005009", title: "Câmera de Ação 4K", category: "Criadores", price: 289.0, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=85", variants: ["Kit 18 peças", "Padrão"], specs: ["4K 60fps + EIS 6 eixos", "Tela frontal para vlog", "Case estanque 30m"] },
  { id: "AE-1005010", title: "Luminária LED Monitor", category: "Criadores", price: 119.0, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=85", variants: ["Alumínio", "RGB Traseiro"], specs: ["Luz assimétrica sem reflexo", "Controle giratório sem fio", "Índice de cor CRI > 95"] }
];

// Tabela realista de frete e prazo por UF do Brasil (Frete Grátis acima de R$ 199)
const FRETE_POR_UF = {
  SP: [14.9, "4–6 dias úteis"], RJ: [16.9, "5–7 dias úteis"], MG: [16.9, "5–7 dias úteis"], ES: [17.9, "5–8 dias úteis"],
  DF: [18.9, "5–8 dias úteis"], GO: [18.9, "5–8 dias úteis"], MS: [19.9, "6–9 dias úteis"], MT: [21.9, "6–10 dias úteis"],
  PR: [17.9, "5–8 dias úteis"], SC: [18.9, "5–8 dias úteis"], RS: [19.9, "6–9 dias úteis"],
  BA: [22.9, "7–10 dias úteis"], PE: [23.9, "7–11 dias úteis"], CE: [24.9, "7–11 dias úteis"], RN: [24.9, "8–12 dias úteis"],
  PB: [24.9, "8–12 dias úteis"], AL: [24.9, "8–12 dias úteis"], SE: [23.9, "7–11 dias úteis"], MA: [26.9, "8–12 dias úteis"], PI: [26.9, "8–12 dias úteis"],
  AM: [29.9, "9–14 dias úteis"], PA: [27.9, "9–13 dias úteis"], RO: [28.9, "9–14 dias úteis"], AC: [31.9, "10–15 dias úteis"],
  RR: [31.9, "10–15 dias úteis"], AP: [29.9, "10–15 dias úteis"], TO: [23.9, "7–10 dias úteis"]
};

const THEMES = [
  { id: "marfim", label: "Marfim" },
  { id: "solar", label: "Solar" },
  { id: "pessego", label: "Pêssego" }
];

let state = {
  page: "home",
  category: "Todos",
  search: "",
  sort: "featured",
  onlyFavs: false,
  themeIdx: 0,
  selectedVar: {},
  shipping: null, // { cep, cidade, uf, rua, valor, prazo }
  favs: JSON.parse(localStorage.getItem("wincy_v3_favs") || "[]"),
  cart: JSON.parse(localStorage.getItem("wincy_v3_cart") || "[]"),
  coupon: localStorage.getItem("wincy_v3_coupon") || "",
  feedbacks: JSON.parse(localStorage.getItem("wincy_v3_fb") || "[]"),
  fbStars: 5,
  aiProvider: localStorage.getItem("wincy_ai_provider") || "local",
  aiKey: localStorage.getItem("wincy_ai_key") || ""
};

const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window.__t);
  window.__t = setTimeout(() => { el.hidden = true; }, 2400);
}

function persist() {
  localStorage.setItem("wincy_v3_favs", JSON.stringify(state.favs));
  localStorage.setItem("wincy_v3_cart", JSON.stringify(state.cart));
  localStorage.setItem("wincy_v3_coupon", state.coupon);
  localStorage.setItem("wincy_v3_fb", JSON.stringify(state.feedbacks));
}

function goPage(name) {
  state.page = name;
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.getElementById(`page-${name}`)?.classList.add("active");
  document.querySelectorAll(".dock-item").forEach((d) => d.classList.toggle("active", d.dataset.dock === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name === "checkout") renderCheckout();
  if (name === "help") renderFeedbacks();
}

// ==================== CATÁLOGO & FLIP 3D 60FPS ====================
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
          <div class="face face-front">
            <div class="thumb" onclick="openProduct('${p.id}')">
              <img src="${p.image}" alt="${p.title}" />
              <div class="card-top-btns">
                <button class="mini-circle ${isFav ? "fav-on" : ""}" onclick="event.stopPropagation(); toggleFav('${p.id}')" title="Salvar">${isFav ? "♥" : "♡"}</button>
                <button class="mini-circle" onclick="event.stopPropagation(); flipCard('${p.id}')" title="Virar 3D">↻</button>
              </div>
            </div>
            <div class="front-meta">
              <div>
                <div class="front-cat">${p.category}</div>
                <div class="front-title" onclick="openProduct('${p.id}')">${p.title}</div>
              </div>
              <div class="front-row">
                <span class="front-price">${brl(p.price)}</span>
                <button class="add-round" onclick="addToCart('${p.id}')" title="Adicionar">+</button>
              </div>
            </div>
          </div>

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
              <button class="btn-magnetic ghost sm" onclick="openProduct('${p.id}')">Detalhes</button>
              <button class="btn-magnetic primary sm" onclick="addToCart('${p.id}')">+ Sacola</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function flipCard(id) { document.getElementById(`card-${id}`)?.classList.toggle("is-flipped"); }
function pickVar(id, v, btn) {
  state.selectedVar[id] = v;
  btn.parentElement.querySelectorAll(".v-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

// ==================== PÁGINA DO PRODUTO + FRETE CEP ====================
function openProduct(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const activeVar = state.selectedVar[p.id] || p.variants[0];
  document.getElementById("productDetailBody").innerHTML = `
    <img src="${p.image}" alt="${p.title}" />
    <div class="prod-info">
      <span class="kicker">${p.category} · ${p.id}</span>
      <h2>${p.title}</h2>
      <div class="prod-price-big">${brl(p.price)}</div>
      <div style="font-size:13px;color:var(--ink-soft)">ou 6x de ${brl(p.price / 6)} sem juros · Frete Grátis acima de R$ 199</div>

      <div style="margin-top:16px;font-size:12.5px;font-weight:700;color:var(--ink-soft)">Variante:</div>
      <div class="var-pills" style="margin-top:8px">
        ${p.variants.map((v) => `<button class="f-btn ${v === activeVar ? "active" : ""}" onclick="state.selectedVar['${p.id}']='${v}'; openProduct('${p.id}')">${v}</button>`).join("")}
      </div>

      <ul class="prod-specs">
        ${p.specs.map((s) => `<li>${s}</li>`).join("")}
      </ul>

      <div class="cep-box">
        <strong style="font-size:13.5px">🚚 Calcular frete para sua localidade</strong>
        <div class="cep-row">
          <input id="prodCepInput" type="text" maxlength="9" placeholder="CEP (ex.: 72850-000)" value="${state.shipping?.cep || ""}" />
          <button class="btn-magnetic primary sm" onclick="calcularFreteCEP('prodCepInput','prodCepRes', ${p.price})">Calcular</button>
        </div>
        <div class="cep-result" id="prodCepRes" ${state.shipping ? "" : "hidden"}>
          ${state.shipping ? formatFreteMsg(state.shipping, p.price) : ""}
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn-magnetic primary" style="flex:1" onclick="addToCart('${p.id}'); goPage('checkout')">Comprar agora →</button>
        <button class="btn-magnetic ghost" onclick="addToCart('${p.id}')">+ Adicionar à sacola</button>
      </div>
    </div>
  `;
  goPage("product");
}

function formatFreteMsg(sh, baseSubtotal) {
  const gratis = baseSubtotal >= 199;
  return `<b>${sh.cidade} - ${sh.uf}</b>${sh.rua ? ` (${sh.rua})` : ""} · Prazo estimado: <b>${sh.prazo}</b> · Frete: <b>${gratis ? "GRÁTIS 🎉" : brl(sh.valor)}</b>`;
}

async function calcularFreteCEP(inputId, resultId, subtotalRef) {
  const raw = (document.getElementById(inputId)?.value || "").replace(/\D/g, "");
  const resBox = document.getElementById(resultId);
  if (raw.length !== 8) {
    toast("Digite um CEP válido com 8 números");
    return;
  }
  resBox.hidden = false;
  resBox.textContent = "Consultando localidade...";
  try {
    const r = await fetch(`https://viacep.com.br/ws/${raw}/json/`);
    const data = await r.json();
    if (data.erro) throw new Error("CEP não encontrado");
    const uf = data.uf || "DF";
    const [valor, prazo] = FRETE_POR_UF[uf] || [22.9, "7–10 dias úteis"];
    state.shipping = { cep: data.cep, cidade: data.localidade, uf, rua: data.logradouro || data.bairro || "", valor, prazo };
    const sub = subtotalRef ?? getCartSubtotal();
    resBox.innerHTML = formatFreteMsg(state.shipping, sub);
    if (document.getElementById("ckCidade")) {
      document.getElementById("ckCidade").value = `${data.localidade} - ${uf}`;
      if (data.logradouro) document.getElementById("ckRua").value = data.logradouro;
      document.getElementById("ckCep").value = data.cep;
    }
    if (state.page === "checkout") renderCheckout();
  } catch {
    resBox.innerHTML = "Não foi possível consultar esse CEP agora. Tente outro CEP brasileiro (8 dígitos).";
  }
}

// ==================== SACOLA & CHECKOUT ====================
function getCartSubtotal() {
  return state.cart.reduce((a, c) => a + (PRODUCTS.find((x) => x.id === c.id)?.price || 0) * c.qty, 0);
}

function toggleFav(id) {
  if (state.favs.includes(id)) { state.favs = state.favs.filter((x) => x !== id); toast("Removido dos salvos"); }
  else { state.favs.push(id); toast("♥ Salvo"); }
  persist(); syncBadges(); renderGrid();
}

function addToCart(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const v = state.selectedVar[id] || p.variants[0];
  const hit = state.cart.find((c) => c.id === id && c.variant === v);
  if (hit) hit.qty += 1;
  else state.cart.push({ id, variant: v, qty: 1 });
  persist(); syncBadges(); renderCart();
  toast(`+ ${p.title}`);
}

function changeQty(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  persist(); syncBadges(); renderCart();
  if (state.page === "checkout") renderCheckout();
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
          <div class="c-mid"><b>${p.title}</b><div style="font-size:11px;color:#78695F">${c.variant}</div><small>${brl(p.price * c.qty)}</small></div>
          <div class="qty"><button onclick="changeQty(${idx},-1)">−</button><span>${c.qty}</span><button onclick="changeQty(${idx},1)">+</button></div>
        </div>`;
    }).join("");
  }
  document.getElementById("cartTotal").textContent = brl(getCartSubtotal());
}

function renderCheckout() {
  const box = document.getElementById("checkoutItems");
  if (!state.cart.length) {
    box.innerHTML = `<p style="font-size:14px;color:var(--ink-soft)">Sua sacola está vazia. Volte ao catálogo para escolher produtos.</p>`;
  } else {
    box.innerHTML = state.cart.map((c, idx) => {
      const p = PRODUCTS.find((x) => x.id === c.id);
      return `
        <div class="c-row" style="margin-bottom:8px">
          <img src="${p.image}" alt="${p.title}" />
          <div class="c-mid"><b>${p.title}</b><div style="font-size:11.5px;color:#78695F">${c.variant}</div><small>${brl(p.price * c.qty)}</small></div>
          <div class="qty"><button onclick="changeQty(${idx},-1)">−</button><span>${c.qty}</span><button onclick="changeQty(${idx},1)">+</button></div>
        </div>`;
    }).join("");
  }
  const sub = getCartSubtotal();
  const disc = state.coupon === "WINCY15" ? sub * 0.15 : 0;
  const shipVal = !state.shipping ? 0 : (sub >= 199 ? 0 : state.shipping.valor);
  document.getElementById("ckSubtotal").textContent = brl(sub);
  document.getElementById("ckDiscRow").hidden = disc <= 0;
  document.getElementById("ckDiscount").textContent = `- ${brl(disc)}`;
  document.getElementById("ckShipping").textContent = !state.shipping
    ? "Informe o CEP"
    : (shipVal === 0 ? `GRÁTIS (${state.shipping.uf})` : `${brl(shipVal)} (${state.shipping.uf})`);
  document.getElementById("ckTotal").textContent = brl(Math.max(0, sub - disc) + shipVal);
}

// ==================== AJUDA & WINCY IA (NVIDIA NEMOTRON / GEMINI + LOCAL) ====================
const SITE_SYSTEM_PROMPT = `Você é a assistente de ajuda oficial do site Wincy (loja/catálogo minimalista).
Responda SEMPRE em português do Brasil, de forma curta, simpática e direta, focada APENAS em dúvidas do site, frete por região (frete grátis acima de R$ 199, prazo de 4 a 15 dias úteis dependendo do estado), cupom ativo (WINCY15 = 15% OFF), trocas/garantia (30 dias) e os 10 produtos do catálogo: ${PRODUCTS.map(p => `${p.title} (${brl(p.price)})`).join(", ")}.`;

async function replyHelpAI(userMsg) {
  const low = userMsg.toLowerCase();

  // Se o usuário configurou NVIDIA Nemotron ou Gemini API Key, chama ao vivo!
  if (state.aiProvider === "nvidia" && state.aiKey) {
    try {
      const r = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${state.aiKey}` },
        body: JSON.stringify({
          model: "nvidia/llama-3.1-nemotron-70b-instruct",
          messages: [{ role: "system", content: SITE_SYSTEM_PROMPT }, { role: "user", content: userMsg }],
          max_tokens: 240, temperature: 0.4
        })
      });
      if (r.ok) {
        const j = await r.json();
        const txt = j.choices?.[0]?.message?.content?.trim();
        if (txt) return `${txt}<br><small style="opacity:.6">⚡ via NVIDIA Nemotron</small>`;
      }
    } catch {}
  }

  if (state.aiProvider === "gemini" && state.aiKey) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(state.aiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: `${SITE_SYSTEM_PROMPT}\n\nCliente: ${userMsg}` }] }] })
      });
      if (r.ok) {
        const j = await r.json();
        const txt = j.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (txt) return `${txt}<br><small style="opacity:.6">✨ via Google Gemini</small>`;
      }
    } catch {}
  }

  // Motor local inteligente de ajuda do site (instantâneo, zero custo)
  if (low.includes("frete") || low.includes("cep") || low.includes("entrega") || low.includes("prazo")) {
    return "O frete é calculado na hora pelo seu <b>CEP</b> (Sudeste/Centro-Oeste: 4–8 dias úteis; Sul: 5–9 dias; Nordeste/Norte: 7–15 dias). Acima de <b>R$ 199</b> o frete sai <b>GRÁTIS</b>!";
  }
  if (low.includes("cupom") || low.includes("desconto")) {
    return "O cupom ativo na prévia é o <b>WINCY15</b> — ele dá <b>15% OFF</b> direto na página de finalização!";
  }
  if (low.includes("troca") || low.includes("garantia") || low.includes("devol")) {
    return "Todos os itens do catálogo contam com política de <b>30 dias para troca ou devolução</b> e acompanhamento do pedido por e-mail.";
  }
  if (low.includes("200") || low.includes("barato") || low.includes("indic")) {
    const cheap = PRODUCTS.filter((p) => p.price <= 200).map((p) => `• <b>${p.title}</b> (${brl(p.price)})`).join("<br>");
    return `Ótimas opções até R$ 200 no catálogo:<br>${cheap}`;
  }
  if (low.includes("pag") || low.includes("pix") || low.includes("cart")) {
    return "Na página de <b>Pedido</b> você já consegue testar o fluxo completo (sacola, CEP e resumo). A etapa final de pagamento real (Pix/Cartão) está em espera para integração.";
  }
  return "Posso te ajudar com <b>cálculo de frete por CEP</b>, <b>cupom WINCY15</b>, <b>garantia/trocas</b> ou <b>recomendar produtos</b> do catálogo Wincy. Se quiser respostas com IA generativa, clique em <b>⚙️ Chave IA</b> acima e conecte sua chave NVIDIA ou Gemini!";
}

async function sendHelpMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  const chat = document.getElementById("helpChatMsgs");
  chat.innerHTML += `<div class="chat-bubble user">${clean}</div>`;
  const thinking = document.createElement("div");
  thinking.className = "chat-bubble bot";
  thinking.textContent = "Pensando...";
  chat.appendChild(thinking);
  chat.scrollTop = chat.scrollHeight;
  const ans = await replyHelpAI(clean);
  thinking.innerHTML = ans;
  chat.scrollTop = chat.scrollHeight;
}

function renderFeedbacks() {
  const list = document.getElementById("fbList");
  if (!state.feedbacks.length) { list.innerHTML = ""; return; }
  list.innerHTML = state.feedbacks.slice(0, 4).map((f) => `
    <div class="fb-item"><b>${f.name || "Visitante"}</b> · ${"★".repeat(f.stars)}<div style="margin-top:3px;color:var(--ink-soft)">${f.text}</div></div>
  `).join("");
}

// ==================== EVENTOS & INTERAÇÕES ====================
function cycleTheme() {
  state.themeIdx = (state.themeIdx + 1) % THEMES.length;
  const t = THEMES[state.themeIdx];
  document.body.dataset.theme = t.id;
  document.getElementById("themeLabel").textContent = t.label;
  toast(`Cor: ${t.label}`);
}

const heroCard = document.getElementById("heroFlipCard");
heroCard.onclick = (e) => { if (!e.target.closest("button")) heroCard.classList.toggle("flipped"); };
document.getElementById("flipHeroBtn").onclick = () => heroCard.classList.toggle("flipped");

// Arrastar janela flutuante da sacola
const cartWin = document.getElementById("cartWindow");
const dragBar = document.getElementById("cartDragHandle");
let dragging = false, offX = 0, offY = 0;
dragBar.addEventListener("mousedown", (e) => {
  if (e.target.closest("button")) return;
  dragging = true;
  const r = cartWin.getBoundingClientRect();
  offX = e.clientX - r.left; offY = e.clientY - r.top;
  cartWin.style.right = "auto"; cartWin.style.bottom = "auto";
  cartWin.style.left = `${r.left}px`; cartWin.style.top = `${r.top}px`;
});
window.addEventListener("mousemove", (e) => {
  if (!dragging) return;
  cartWin.style.left = `${Math.max(8, Math.min(window.innerWidth - cartWin.offsetWidth - 8, e.clientX - offX))}px`;
  cartWin.style.top = `${Math.max(8, Math.min(window.innerHeight - 80, e.clientY - offY))}px`;
});
window.addEventListener("mouseup", () => { dragging = false; });

// Dock Inferior
document.querySelectorAll(".dock-item").forEach((item) => {
  item.onclick = () => {
    const a = item.dataset.dock;
    if (a === "home") { goPage("home"); }
    else if (a === "catalogo") { state.onlyFavs = false; renderGrid(); goPage("home"); setTimeout(() => document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" }), 60); }
    else if (a === "salvos") { state.onlyFavs = !state.onlyFavs; renderGrid(); goPage("home"); setTimeout(() => document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" }), 60); toast(state.onlyFavs ? "Mostrando salvos" : "Mostrando todos"); }
    else if (a === "sacola") { renderCart(); cartWin.hidden = !cartWin.hidden; }
    else if (a === "checkout") { cartWin.hidden = true; goPage("checkout"); }
    else if (a === "help") { cartWin.hidden = true; goPage("help"); }
    else if (a === "tema") { cycleTheme(); }
  };
});

document.getElementById("themeCycleBtn").onclick = cycleTheme;
document.getElementById("closeCartBtn").onclick = () => { cartWin.hidden = true; };
document.getElementById("goCheckoutFromDrawer").onclick = () => { cartWin.hidden = true; goPage("checkout"); };
document.getElementById("searchInput").addEventListener("input", (e) => { state.search = e.target.value; if (state.page !== "home") goPage("home"); renderGrid(); });
document.getElementById("sortSelect").onchange = (e) => { state.sort = e.target.value; renderGrid(); };
document.querySelectorAll(".f-btn").forEach((b) => {
  b.onclick = () => {
    state.onlyFavs = false; state.category = b.dataset.cat;
    document.querySelectorAll(".f-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); renderGrid();
  };
});
document.getElementById("resetBtn").onclick = () => {
  state.category = "Todos"; state.search = ""; state.onlyFavs = false;
  document.getElementById("searchInput").value = "";
  document.querySelectorAll(".f-btn").forEach((x, i) => x.classList.toggle("active", i === 0));
  renderGrid();
};

// Checkout eventos
document.getElementById("ckCalcCepBtn").onclick = () => calcularFreteCEP("ckCep", "ckCepResult");
document.getElementById("ckApplyCouponBtn").onclick = () => {
  const c = document.getElementById("ckCoupon").value.trim().toUpperCase();
  if (c === "WINCY15") { state.coupon = c; persist(); renderCheckout(); toast("WINCY15 aplicado (-15%)"); }
  else toast("Use WINCY15 para 15% OFF");
};
document.getElementById("ckFinishBtn").onclick = () => {
  if (!state.cart.length) return toast("Adicione pelo menos 1 produto primeiro");
  const num = `WCY-${Math.floor(100000 + Math.random() * 900000)}`;
  const box = document.getElementById("ckSuccessBox");
  box.hidden = false;
  box.innerHTML = `✅ <b>Pedido #${num} registrado na prévia!</b><br>A etapa de pagamento real (Pix/Cartão) está aguardando integração do gateway.`;
  toast(`Pedido #${num} criado na prévia!`);
};

// Ajuda, Chave IA & Feedback eventos
document.getElementById("toggleApiConfigBtn").onclick = () => {
  const b = document.getElementById("apiConfigBox");
  b.hidden = !b.hidden;
  document.getElementById("aiProvider").value = state.aiProvider;
  document.getElementById("aiApiKey").value = state.aiKey;
};
document.getElementById("saveApiKeyBtn").onclick = () => {
  state.aiProvider = document.getElementById("aiProvider").value;
  state.aiKey = document.getElementById("aiApiKey").value.trim();
  localStorage.setItem("wincy_ai_provider", state.aiProvider);
  localStorage.setItem("wincy_ai_key", state.aiKey);
  document.getElementById("apiConfigBox").hidden = true;
  toast(`Motor IA salvo: ${state.aiProvider.toUpperCase()}`);
};
document.getElementById("helpChatForm").onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById("helpChatInput");
  sendHelpMessage(inp.value);
  inp.value = "";
};
document.querySelectorAll(".help-chips button").forEach((b) => { b.onclick = () => sendHelpMessage(b.dataset.q); });

document.querySelectorAll("#starRating button").forEach((b) => {
  b.onclick = () => {
    state.fbStars = Number(b.dataset.star);
    document.querySelectorAll("#starRating button").forEach((s) => s.classList.toggle("on", Number(s.dataset.star) <= state.fbStars));
  };
});
document.getElementById("feedbackForm").onsubmit = (e) => {
  e.preventDefault();
  const text = document.getElementById("fbText").value.trim();
  if (!text) return;
  state.feedbacks.unshift({ name: document.getElementById("fbName").value.trim(), stars: state.fbStars, text });
  persist();
  document.getElementById("fbText").value = "";
  renderFeedbacks();
  toast("Obrigado pelo feedback! ✦");
};

syncBadges();
renderGrid();
renderCart();
renderFeedbacks();
