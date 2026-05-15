# Setup do aluno

Este guia é a versão curta para testar o starter em menos de 20 minutos.

## 1. Obter o starter

Com Git:

```bash
git clone https://github.com/bilalmachraa82/lds-ai-automation-starter.git
cd lds-ai-automation-starter
```

Sem Git:

```bash
unzip lds-ai-automation-starter.zip
cd lds-ai-automation-starter
```

## 2. Validar que está limpo

```bash
npm run validate
```

Resultado esperado:

```text
OK: nenhum segredo óbvio encontrado.
OK: manifest tem estrutura mínima.
```

## 3. Escolher uma ferramenta

Escolhe uma, não todas:

- Claude Code: melhor para escrever, rever e criar skills.
- Codex: melhor para trabalhar em repo com testes e alterações de código.
- Gemini CLI: bom para contexto longo e conta Google.
- Copilot: bom se a tua empresa usa VS Code e GitHub.
- Antigravity: bom para workflows com editor, browser e terminal, sempre com permissões controladas.

## 4. Preencher a automação

Abre `templates/automation-spec.md` e preenche:

- nome da automação;
- trigger;
- input;
- output;
- owner humano;
- dados sensíveis;
- critérios de bloqueio;
- três exemplos de teste.

## 5. Criar manifest

```bash
cp templates/manifest-template.json manifest.local.json
```

Edita `manifest.local.json` com a tua fonte, ferramenta e decisão.

Valida:

```bash
node scripts/validate-manifest.mjs manifest.local.json
```

## 6. Pedir ajuda ao assistente

Prompt inicial recomendado:

```text
Lê o README, templates/automation-spec.md e skills/lds-automation/SKILL.md.
Quero criar uma automação pequena e segura.
Faz perguntas se faltar trigger, input, output, owner ou critérios de bloqueio.
No fim, gera uma proposta e uma decisão: publicar, rever ou bloquear.
```

## 7. Critério de sucesso

O exercício está pronto quando:

- `npm run validate` passa;
- há owner humano;
- há três exemplos testados;
- existe uma decisão `publish`, `review` ou `block`;
- nenhuma chave, token ou dado pessoal real entrou no repo.
