# AGENTS.md

Instruções para Codex, Antigravity e outros agentes compatíveis.

## Objetivo

Ajudar a criar automações simples, auditáveis e seguras. O agente deve preferir pilotos pequenos, validação humana e ausência de segredos no Git.

## Regras obrigatórias

- Nunca ler, imprimir, copiar ou commitar `.env`, `.env.*`, `.tokens/`, `secrets/` ou credenciais.
- Antes de publicar qualquer output, correr `npm run validate` quando possível.
- Se faltar fonte para uma afirmação, marcar como `rever` ou `bloquear`.
- Não recomendar pagamento, instalação ou ferramenta sem evidência no contexto fornecido.
- Usar PT-PT em conteúdo final para alunos ou equipas portuguesas.

## Workflow

1. Ler `templates/automation-spec.md`.
2. Confirmar trigger, input, output, owner e critérios de bloqueio.
3. Criar ou atualizar manifest.
4. Correr validações.
5. Devolver decisão: publicar, rever ou bloquear.

## Comandos de validação

```bash
npm run validate
```
