# Estado Atual do Projeto — Wincy

- **Repositório:** `https://github.com/guilhermeguizin1411-lab/wincy`
- **Site ao vivo (GitHub Pages):** `https://guilhermeguizin1411-lab.github.io/wincy/`
- **Download ZIP:** `https://github.com/guilhermeguizin1411-lab/wincy/archive/refs/heads/main.zip`
- **Stack atual:** HTML5 + CSS3 + JavaScript puro (SPA leve, sem build obrigatório, carregamento instantâneo).

## Arquivos principais
- `index.html` — Estrutura das 4 telas (Vitrine, Produto, Checkout, Ajuda/Feedback) + Topbar Liquid Glass + Dock inferior + Janela Promocional flutuante.
- `styles.css` — Paletas chamativas (`Solar Chama`, `Cobalto`, `Ametista`), aurora/degradê superior solar que evolui no scroll, filtro óptico SVG (`#liquid-refract`), Apple Liquid Glass prismático, cards 3D 60fps.
- `app.js` — Catálogo de 10 produtos reais, busca com debounce animado e atalho `/`, favoritos, sacola arrastável, cálculo de frete via ViaCEP (27 UFs, grátis acima de R$ 199), cupom `WINCY15`, checkout (pagamento em espera), assistente de ajuda (Modo Local / NVIDIA Nemotron / Gemini), feedback com estrelas.
- `assets/wincy-logo-icon.png` — Logo oficial W da Wincy.

## Próximas frentes sugeridas
- [ ] Revisão e refinamento fino no celular (mobile).
- [ ] Conectar catálogo dinâmico (API oficial/afiliados AliExpress ou JSON remoto).
- [ ] Integrar gateway de pagamento real (Pix / Cartão) no checkout.
- [ ] Se decidirem migrar para outro perfil/organização do GitHub, basta atualizar o `remote origin`.
