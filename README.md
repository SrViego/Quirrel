# Quirrel — companhia no terminal

Companheiro **local** (sem Discord): conversa no terminal, clima de Hallownest · Hallownest Bots  
Fala em **português do Brasil**. Também dá pra conversar pelo navegador, no **Painel Hallownest**.

```
HallownestBots/
  Morgana/   Hornet — Discord
  LiveBot/   Knight — Twitch
  Quirrel/   companhia no PC (este)
```

---

## Começar

```sh
cd ~/Documentos/HallownestBots/Quirrel
nix develop              # dev shell do flake.nix (Node 22) — ou use o Node >= 20 do sistema
npm ci                   # instala o ESLint (só desenvolvimento; o Quirrel não tem dependências de produção)
npm start
# ou: node src/index.js
```

O `flake.nix` usa `github:NixOS/nixpkgs/nixos-unstable` (o mesmo canal do sistema), então funciona em
qualquer máquina com flakes — não depende de um caminho do `/nix/store` local.

Opcional no PATH:

```sh
ln -sf ~/Documentos/HallownestBots/Quirrel/src/index.js ~/.local/bin/quirrel
chmod +x ~/Documentos/HallownestBots/Quirrel/src/index.js
```

---

## Comandos

### Memória
| | |
|--|--|
| `/lembra …` | guarda uma nota (várias) |
| `/notas` | lista |
| `/nota [n]` | mostra #n ou a última |
| `/esquece [n]` | apaga |
| `/nome Viego` | como te chamar |
| `/humor 1-5` | humor do dia |
| `/humor semana` | últimos 7 dias em barras + média |
| `/diario texto` | diário de hoje |
| `/diario ver [data]` | ler diário |

### Hallownest
| | |
|--|--|
| `/oi` | cumprimento (manhã/tarde/noite) |
| `/citacao [quem]` | lore |
| `/personagem [nome]` | quem é quem |
| `/mapa` | dica / reflexão do dia |

### Sessão
| | |
|--|--|
| `/historico [n]` | últimas falas |
| `/foco 25` | timer de foco (aviso ao acabar) |
| `/foco off` | cancela |
| `/lembrete 10m beber água` | avisa (com bipe) daqui a 10 min — `s`, `m`, `h` (`1,5h`) |
| `/lembretes` · `/lembrete off` | lista · cancela todos |
| `/reset` | esquece a conversa (nome, notas e diário ficam) |
| `/exporta` | `.md` em `data/exports/` |
| `/tema moss` | moss · void · pale · coral · dirt |
| `/status` | resumo |
| `/limpar` | limpa a tela |
| `/sair` | tchau + resumo da sessão |

Escreva sem `/` pra conversar (local ou Grok se tiver chave). A conversa **continua entre sessões**
(últimas 20 mensagens, em `data/memory.json`); `/reset` esquece. Mensagens mandadas rápido são respondidas
uma de cada vez. O "dia" do humor e do diário segue o horário **local**.

---

## Config

```sh
cp .env.example .env
# XAI_API_KEY=xai-...
# QUIRREL_THEME=moss
# USER_NAME=Viego
# BOT_NAME=Quirrel       (como ele se chama; com outro nome mantém a personalidade do Quirrel)
# XAI_TIMEOUT_MS=30000   (sem resposta nesse tempo → resposta local)
```

### Privacidade (modo xAI)

Com `XAI_API_KEY` definida, cada mensagem é enviada para a API da xAI junto com
o seu nome, as **últimas 5 notas** (`/lembra`), o **humor do dia** (`/humor`) e as
últimas mensagens da conversa. O diário **não** é enviado. Sem a chave, tudo fica
só no seu PC (`data/`).

---

## Desenvolvimento e CI

| Comando | O que faz |
|--|--|
| `npm start` / `npm run chat` | Abre a conversa |
| `npm run lint` | ESLint |
| `npm run check` | `node --check` em todos os arquivos de `src/` |

O **CI** (GitHub Actions, `.github/workflows/ci.yml`) roda em todo push na `main` e em pull requests:
`npm ci` → `npm run lint` → `npm run check`.

## Arquivos

| Path | |
|------|--|
| `src/index.js` | REPL + comandos |
| `src/personality.js` | voz, lore, mapa |
| `src/memory.js` | notas, diário, humor |
| `src/theme.js` | cores do terminal |
| `src/ai.js` | xAI opcional |
| `src/bot-name.js` | nome configurável (`BOT_NAME`) |
| `data/memory.json` | memória |
| `data/diario/` | diários por dia |
| `data/exports/` | exports |

---

🕯️ *“É fácil se perder nessas terras. Eu mesmo já me perdi mais de uma vez.”*
