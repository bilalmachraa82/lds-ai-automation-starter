# LDS AI Automation Starter

Starter BYOK para alunos LDS criarem automações e skills com IA sem publicar chaves, tokens ou dados sensíveis.

BYOK significa "bring your own key": este repo traz estrutura, templates, instruções e validações. Cada pessoa usa a sua própria conta Claude, Codex, Gemini, Copilot, ChatGPT ou Antigravity.

## O resultado esperado

No fim deste starter deves ter:

- uma automação pequena descrita em `templates/automation-spec.md`;
- um manifest com fonte, owner, ferramenta, riscos e decisão;
- validação contra segredos;
- um prompt ou skill reutilizável;
- decisão humana: publicar, rever ou bloquear.

## Opção A: clonar o repo

Usa esta opção se já tens Git instalado.

```bash
git clone https://github.com/bilalmachraa82/lds-ai-automation-starter.git
cd lds-ai-automation-starter
npm run validate
```

## Opção B: descarregar ZIP

Usa esta opção se ainda não queres mexer em Git.

```bash
unzip lds-ai-automation-starter.zip
cd lds-ai-automation-starter
npm run validate
```

Se `npm` não estiver disponível, podes correr diretamente:

```bash
node scripts/validate-no-secrets.mjs
node scripts/validate-manifest.mjs templates/manifest-template.json
```

## Pré-requisitos simples

- Node.js instalado para correr os scripts de validação.
- Uma conta ou ferramenta de IA à escolha.
- Git apenas se quiseres clonar ou publicar alterações.
- Um exemplo real de baixo risco para testar.

Não precisas de API key para começar com Claude Code, Gemini CLI, Codex, Copilot ou Antigravity em modo local/login. API keys só fazem sentido quando a automação precisa correr sozinha em servidor, cron ou produto.

## Escolhe o teu assistente

| Ferramenta | Como começar barato | Como o starter ajuda |
| --- | --- | --- |
| Claude Code | Login local com conta Claude | Lê `CLAUDE.md` e comandos em `.claude/commands/*`. |
| Codex / ChatGPT | Ambiente Codex/ChatGPT | Usa `AGENTS.md` como instruções de repo. |
| Gemini CLI | OAuth Google ou `npx @google/gemini-cli` | Lê `GEMINI.md` e `.gemini/settings.json`. |
| GitHub Copilot | Conta Copilot no VS Code | Usa `.github/copilot-instructions.md`. |
| Antigravity | Login local com permissões controladas | Usa `.agents/rules/safety.md` e `.agents/skills/*`. |

## Primeiro exercício guiado

1. Abre `templates/automation-spec.md`.
2. Escolhe uma tarefa simples, por exemplo: resumir emails longos em próximos passos.
3. Preenche trigger, input, output, owner e critérios de bloqueio.
4. Copia `templates/manifest-template.json` para `manifest.local.json`.
5. Preenche owner, fonte, ferramenta e decisão.
6. Corre:

```bash
node scripts/validate-manifest.mjs manifest.local.json
npm run validate
```

7. Abre o assistente escolhido e pede:

```text
Lê o README, a especificação em templates/automation-spec.md e a skill em skills/lds-automation/SKILL.md.
Ajuda-me a transformar esta tarefa numa automação pequena, segura e testável.
No fim, devolve decisão: publicar, rever ou bloquear.
```

8. Testa com três exemplos:

- um caso simples;
- um caso ambíguo;
- um caso que deve bloquear.

## Comandos por ferramenta

Claude Code:

```bash
claude
/criar-automacao
/criar-skill
/auditar-output
```

Gemini CLI:

```bash
npx @google/gemini-cli
```

Codex:

```bash
codex
```

GitHub Copilot:

- abre a pasta no VS Code;
- confirma que `.github/copilot-instructions.md` existe;
- usa Copilot Chat em modo agent.

Antigravity:

- abre esta pasta como workspace;
- confirma que `.agents/rules/safety.md` e `.agents/skills/lds-automation/SKILL.md` existem;
- dá permissão só ao que precisares para o piloto.

## Regra principal

Se não consegues apontar a fonte, não publiques.

Se a automação encontrar uma credencial, dado pessoal indevido, ferramenta inventada, data duvidosa ou ação irreversível, a decisão deve ser `block` ou `review`.

## Nunca coloques no Git

- `.env`
- tokens OAuth
- API keys
- credenciais Google, OpenAI, Anthropic, Deepgram, Vercel ou similares
- ficheiros `credentials.json`, `oauth-client.json` ou tokens locais
- dados pessoais reais usados em exemplos

Lê também `docs/ai/SECURITY.md` antes de ligar contas reais.

## Estrutura do repo

```text
lds-ai-automation-starter/
  README.md
  .env.example
  .gitignore
  AGENTS.md
  CLAUDE.md
  GEMINI.md
  .claude/commands/criar-automacao.md
  .claude/commands/criar-skill.md
  .claude/commands/auditar-output.md
  .github/copilot-instructions.md
  .agents/rules/safety.md
  .agents/skills/lds-automation/SKILL.md
  skills/lds-automation/SKILL.md
  docs/ai/SECURITY.md
  docs/ai/SETUP.md
  templates/automation-spec.md
  templates/skill-template.md
  templates/manifest-template.json
  examples/email-summary/
  scripts/validate-no-secrets.mjs
  scripts/validate-manifest.mjs
```

## Quando passar para API

Mantém login local enquanto estás a aprender, prototipar ou rever outputs. Passa para API key só quando precisares de:

- execução automática sem pessoa no computador;
- integração num produto;
- medição de custo por chamada;
- logs e controlo de produção;
- cron, webhook ou servidor.

Mesmo nesses casos, usa `.env` local ou secrets do fornecedor. Nunca publiques a chave.
