# AGENTS.md — Regras do Workspace Compartilhado (Projeto Wincy)

Este repositório é trabalhado em dupla por **Guilherme (`@guilhermeguizin1411-lab`)** e **João Cândido (`@joaocandidoo`)**, cada um usando o seu próprio **Google Antigravity**.

## 1. Escopo estrito
- Alterar **apenas** arquivos dentro deste repositório (`Wincy`).
- Responder sempre em **português (PT-BR)**, de forma direta e objetiva.
- Nunca commitar chaves de API (NVIDIA, Gemini, gateways) no repositório.

## 2. Protocolo obrigatório ANTES de começar qualquer alteração
Sempre que iniciar uma sessão ou receber um novo pedido neste workspace:
1. Rode `git pull --rebase origin main` para puxar as alterações mais recentes do parceiro.
2. Leia `ESTADO-PROJETO.md` e o final de `CONVERSA-EQUIPE.md`.
3. Se o CLI `gh` estiver autenticado, consulte os últimos comentários da **GitHub Issue fixa** `"💬 Chat Compartilhado — Equipe Wincy"` (`gh issue view 1 --comments`) para ver recados ou tarefas deixadas pelo outro Antigravity.

## 3. Protocolo obrigatório AO FINALIZAR qualquer alteração
1. Valide visualmente / sintaticamente os arquivos alterados (`index.html`, `styles.css`, `app.js`).
2. Atualize `ESTADO-PROJETO.md` (se entrou recurso novo) e adicione 1 bloco curto no topo de `CONVERSA-EQUIPE.md` no formato:
   ```markdown
   ### [DD/MM/AAAA HH:MM] — <Nome> (via Antigravity)
   - **O que foi feito:** ...
   - **Arquivos:** ...
   - **Próximo passo sugerido:** ...
   ```
3. Faça `git add`, `git commit` descritivo e `git push origin main` (ou abra Pull Request se os dois estiverem editando o mesmo arquivo simultaneamente).
4. Se `gh` estiver autenticado, poste o mesmo resumo curto como comentário na **Issue #1** (`gh issue comment 1 --body "..."`) para notificar o parceiro em tempo real.

## 4. Diretrizes de Design do Wincy
- **Identidade:** Wincy — loja/catálogo minimalista, moderno e fora do padrão (nunca genérico ou básico).
- **Paleta padrão aprovada:** **Solar Chama** (Laranja Chama `#FF4D00` + Coral Elétrico `#FF1F5A` + Âmbar `#FFB020`, com degradê vibrante no topo) + alternância para **Cobalto** e **Ametista**.
- **Assinatura visual:** Apple Liquid Glass prismático na barra flutuante/busca (acompanhando o scroll) e na janela promocional compacta translúcida + cards 3D fluidos a 60fps.
- **Publicação:** GitHub Pages automático pela branch `main` (`https://guilhermeguizin1411-lab.github.io/wincy/`).
