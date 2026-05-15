# Segurança para Automações com IA

## Contas e custos

Cada aluno deve usar a sua própria conta ou chave.

Recomendado para começar:

- Claude Code: login local com conta Claude.
- Codex / ChatGPT: login local ou conta ChatGPT/Codex.
- Gemini CLI: login Google/OAuth.
- GitHub Copilot: conta Copilot individual, estudante ou empresa.
- Antigravity: login Google e permissões conservadoras.

Usa API keys apenas quando precisares de execução automática sem pessoa ao teclado.

## Nunca partilhar

- `.env`
- tokens OAuth
- service account JSON
- API keys
- cookies
- dumps de base de dados
- dados pessoais reais sem base legal e aprovação

## Antes de aceitar comandos de agente

Confirma:

1. O comando só mexe na pasta do projeto.
2. Não apaga ficheiros fora do repo.
3. Não envia dados para serviços externos sem necessidade.
4. Não lê `.env` nem credenciais.
5. Não publica em produção sem revisão.

## Se uma chave for exposta

1. Revoga ou roda a chave no fornecedor.
2. Remove do histórico se foi commitada.
3. Cria nova chave.
4. Atualiza o `.env` local.
5. Regista o incidente no manifest do projeto.
