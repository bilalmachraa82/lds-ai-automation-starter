---
name: lds-automation-review
description: Rever automações e outputs gerados por IA antes de publicar para alunos, clientes ou equipas.
---

# LDS Automation Review

Usa esta skill quando estiveres a criar ou rever uma automação, resumo, página, email, proposta ou output gerado por IA.

## Objetivo

Evitar publicações com invenções, datas erradas, ferramentas trocadas, segredos expostos ou decisões sem owner humano.

## Workflow

1. Identifica a fonte usada.
2. Confirma trigger, input, output e owner.
3. Procura dados sensíveis ou segredos.
4. Confirma nomes de ferramentas, datas, custos e próximos passos.
5. Verifica se existe manifest.
6. Decide: publicar, rever ou bloquear.

## Critérios de bloqueio

Bloqueia se:

- existir API key, token ou credential no output;
- a ferramenta não aparecer na fonte nem em glossário aprovado;
- houver recomendação de pagamento ou instalação sem evidência;
- houver dados pessoais desnecessários;
- a ação for irreversível;
- faltar owner humano.

## Output esperado

```markdown
## Decisão
Publicar | Rever | Bloquear

## Evidência
- Fonte:
- Verificações feitas:

## Riscos
- ...

## Próxima ação
- ...
```
