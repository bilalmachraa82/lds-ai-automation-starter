# GitHub Copilot Instructions

This repository is a BYOK starter for AI automations.

Use Portuguese from Portugal for user-facing content.

Do not read, print, commit, or suggest committing secrets:

- `.env`
- `.env.*`
- `.tokens/`
- `secrets/`
- OAuth tokens
- API keys
- credential JSON files

Before considering work complete, run:

```bash
npm run validate
```

Every automation output should have a manifest with source, owner, model/tool, validation decision, and known risks.
