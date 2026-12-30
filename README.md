# Brasa* — Inspiração Diária em Markdown & RSS

![React](https://img.shields.io/badge/React-18%20%2B%20Vite-141311?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-141311?style=flat-square)
![Markdown](https://img.shields.io/badge/Content-Markdown-141311?style=flat-square)
![RSS](https://img.shields.io/badge/Feed-RSS%202.0-c2410c?style=flat-square)

O **Brasa** (*a daily spark from Brazil*) é uma experiência web minimalista e 100% estática que entrega uma **dose diária de clareza, disciplina e inspiração**. Sem backend, sem banco de dados e sem rastreadores: todas as frases vivem em um único arquivo **Markdown** (`content/frases.md`) que alimenta automaticamente a interface, a parede interativa de palavras na home e o **feed RSS (`/rss.xml`)**.

---

## O que tem no projeto

- **Parede de palavras interativa na Home** — palavras extraídas automaticamente do acervo flutuam ao fundo; ao clicar em qualquer uma, ela revela uma frase correspondente com a palavra destacada.
- **Alimentado por Markdown (`content/frases.md`)** — adicione, edite ou destaque frases em segundos, com autor, categoria, data e pergunta de reflexão.
- **Feed RSS 2.0 automático (`/rss.xml`)** — gerado automaticamente no `dev` e no `build` para leitores RSS (Feedly, Inoreader, NetNewsWire), Slack, Discord ou automações.
- **Envio de frases por e-mail** — página dedicada com prévia ao vivo e gerador de mensagem pronta para **`brasa@opencaramelo.dev`**.
- **6 telas minimalistas**:
  - **Início** — Parede de palavras interativa, Frase do Dia editorial, resumo de estatísticas, índice de temas, destaques da curadoria e canais de RSS/envio.
  - **Explorar** — busca instantânea por texto/autor/tema, filtros por categoria, só destaques e embaralhamento.
  - **Salvas** — coleção local no navegador com exportação em `.md`.
  - **RSS** — URL do feed, prévia dos últimos itens e lembrete opcional via notificação do navegador salva em cookies.
  - **Enviar** — compositor de e-mail para `brasa@opencaramelo.dev`.
  - **Sobre** — detalhes do projeto, arquitetura sem backend e guia do formato Markdown.
- **Tema Claro & Escuro** — papel editorial claro e carvão escuro, sem degradês.

---

## Como adicionar novas frases manualmente

Abra [`content/frases.md`](./content/frases.md) e adicione um novo bloco no final:

```markdown
## Sua nova frase inspiradora aqui.
- **Autor:** Nome do Autor
- **Categoria:** Disciplina
- **Data:** 2026-05-01
- **Destaque:** sim
- **Reflexão:** Uma pergunta curta para acompanhar a leitura.
```

Ao rodar `npm run dev` ou `npm run build`, a nova frase entra imediatamente no site, na parede de palavras e em `public/rss.xml`.

---

## Como iniciar

### Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse **`http://localhost:5173`** (e o feed RSS em **`http://localhost:5173/rss.xml`**).

### Build de produção

```bash
SITE_URL=https://seudominio.com npm run build
```

Os arquivos estáticos prontos para deploy ficam em `dist/`.

### Docker Compose

```bash
docker compose up -d --build
```

Acesse **`http://localhost:18472`** (ou defina `PORT`).

---

## Contato & Curadoria

Envie sugestões de frases para **`brasa@opencaramelo.dev`**.
