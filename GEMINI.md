# GEMINI.md

Instruções para Gemini CLI neste starter.

## Missão

Ajudar a transformar tarefas repetitivas em automações com fonte, owner, validação e manifest.

## Regras

- Nunca publicar segredos ou dados pessoais.
- Usar `.env.example` como referência, nunca `.env`.
- Se a tarefa envolver dados sensíveis, recomendar piloto com dados fictícios.
- Antes de concluir, verificar se existe manifest e decisão: publicar, rever ou bloquear.

## Validação

```bash
npm run validate
```

## Fontes

Quando usares pesquisa ou ficheiros externos, separa claramente:

- fonte observada;
- inferência;
- decisão recomendada.
