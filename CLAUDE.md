# CLAUDE.md — incidencias_entrega

## Projeto

Visualizador de incidências de entrega. Arquivo principal: `incidencias.html`.
Dados de origem em `datos/incidencias-grande.json`.

## Regras obrigatórias

### datos/ — SOMENTE LEITURA

**Nunca modifique, apague nem renomeie nenhum arquivo dentro de `datos/`.**

- `datos/incidencias-grande.json` é a fonte de dados; trate-a como imutável.
- Se precisar transformar dados, faça isso em memória ou em arquivos fora de `datos/`.
- Qualquer alteração nessa pasta requer aprovação explícita do usuário.

### Código

- Edite apenas `incidencias.html` (ou novos arquivos fora de `datos/`).
- Não introduza dependências externas sem aprovação.
- Não adicione comentários óbvios; comente apenas decisões não evidentes.

### Commits

- Mensagens em português, imperativo, curtas (≤ 72 chars).
- Inclua `Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>` no rodapé.
