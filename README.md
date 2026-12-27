# Reforma Hub — Edição Estática (GitHub Pages)

Versão 100% client-side (HTML + CSS + JS puro, **sem backend, sem FastAPI, sem Render e sem Supabase**), pronta para rodar direto no **GitHub Pages** (`https://<seu-usuario>.github.io/<seu-repo>/`).

## Estrutura

```text
.
├── .nojekyll        # Desabilita processamento Jekyll no GitHub Pages
├── .gitignore
├── index.html       # Estrutura principal e modais nativos (<dialog>)
├── styles.css       # Tema claro/escuro responsivo (sem dependências externas)
├── app.js           # Lógica, estado local, filtros, Kanban, CSV e sync
└── data/
    └── seed.json    # Dados iniciais (Casa Pirapora e Casa BH)
```

## Publicar no GitHub Pages (2 minutos)

1. Crie um repositório no GitHub (ex.: `reforma-hub`).
2. Dentro desta pasta, rode:
   ```bash
   git init
   git add .
   git commit -m "feat: reforma-hub estatico para GitHub Pages"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
   git push -u origin main
   ```
3. No GitHub, abra **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Clique em **Save**.
4. Em ~1 minuto o site estará online em `https://SEU_USUARIO.github.io/SEU_REPO/`.

*(Também funciona abrindo `index.html` direto no navegador, sem precisar subir servidor.)*

## Como compartilhar alterações com outra pessoa (sem Supabase)

Como o GitHub Pages serve apenas arquivos estáticos, edições locais ficam salvas no `localStorage` do navegador de quem editou. O botão **Salvo local** no topo oferece **3 jeitos gratuitos** de sincronizar:

1. **Link com snapshot na URL (`#data=...`)** — compacta todo o estado com `CompressionStream` (`deflate-raw`) na própria URL. Quem abrir o link escolhe **Mesclar por versão** ou **Substituir tudo**.
2. **Backup / Importação JSON** — baixe o `.json`, envie para a outra pessoa e importe mesclando automaticamente pelo campo `version` e `updated_at`.
3. **Sync direto no repositório GitHub (opcional)** — configure `owner/repo`, `branch`, `data/seed.json` e um Fine-grained Personal Access Token (permissão **Contents: Read & Write** apenas neste repo). O token fica salvo exclusivamente no `localStorage` do seu navegador (nunca entra em exportações JSON ou links). O push valida o `sha` do arquivo no GitHub antes de gravar para evitar sobrescrever edições alheias.

## Recursos incluídos

- **Visão Geral:** KPIs físicos e financeiros, progresso por área (clicável), distribuição por status, gráfico orçado vs. realizado por categoria e lista de pontos de atenção.
- **Tarefas:** Tabela com edição inline de status/progresso + visão **Kanban** com drag-and-drop, busca textual (atalho `/`), filtros combinados, ordenação, duplicação, exclusão com *Desfazer* e exportação CSV (UTF-8 BOM, `;` para Excel PT-BR).
- **Orçamento & Fornecedores:** Edição inline de valores orçados, realizados e situação financeira (`em_aberto`, `cotado`, `aprovado`, `pago`), consolidado por fornecedor e exportação CSV.
- **Obras & Áreas:** CRUD completo de obras (com teto de orçamento) e áreas.

> **Nota de segurança:** sites no GitHub Pages de planos gratuitos ficam públicos por padrão. Não coloque dados pessoais sensíveis (CPF, telefones privados, senhas ou dados bancários) no `data/seed.json`.
