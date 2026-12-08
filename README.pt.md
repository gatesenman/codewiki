# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Acerca do AI Code Knowledge Base — wiki baseada em ontologia, grafo de conhecimento, pesquisa semântica, conversação RAG e um agente de código consciente do impacto (Electron, multiplataforma)

Acerca do AI Code Knowledge Base — wiki baseada em ontologia, grafo de conhecimento, pesquisa semântica, conversação RAG e um agente de código consciente do impacto (Electron, multiplataforma)

## Capturas de ecrã

![Ecrã de boas-vindas](docs/images/welcome-zh.png)

*Ecrã de boas-vindas*

![Grafo de conhecimento](docs/images/graph.png)

*Grafo de conhecimento*

![Wiki gerado](docs/images/wiki-generated.png)

*Wiki gerado*

![Diagrama de arquitetura gerado](docs/images/wiki-diagram.png)

*Diagrama de arquitetura gerado*

![Pesquisa semântica](docs/images/search.png)

*Pesquisa semântica*

![Definições](docs/images/settings.png)

*Definições*

## Requisitos

- **Ambiente de trabalho**: Electron + React 18 + TypeScript + Vite
- **Estilo**: TailwindCSS (tema escuro, adaptável)
- **LLM**: OpenAI / Anthropic / DeepSeek / Ollama (local)
- **Ontologia**: Modelo próprio de entidade-relação ao estilo RDF
- **Armazém vetorial**: Armazém vetorial local TF-IDF com reordenação ontológica
- **Diagramas**: Mermaid.js + exportação PlantUML
- **Grafo**: D3-force (2D) + three.js / 3d-force-graph (3D)
- **Estado**: Zustand (6 fatias de domínio)
- **Testes**: Vitest (126 testes)
- **CI**: GitHub Actions
- **Lint**: ESLint 9 (configuração plana) + Prettier
- **MCP**: `@modelcontextprotocol/sdk`
- **VSCode**: VSCode Extension API

## Instalação

É necessário Node.js 18+ e git. Clona, compila e empacota para a sua plataforma automaticamente. Ver [INSTALL.md](INSTALL.md) para pormenores e transferências pré-compiladas.


## Configuração

1. Abra a aplicação → clique em **Definições** (ícone de engrenagem)
2. Selecione o seu fornecedor de LLM (OpenAI, Anthropic, DeepSeek, Ollama)
3. Indique a sua chave de API (não é necessária no Ollama)
4. Selecione um modelo

## Stack tecnológica

- Ambiente de trabalho: Electron + React 18 + TypeScript + Vite
- Estilo: TailwindCSS (tema escuro, adaptável)
- LLM: OpenAI / Anthropic / DeepSeek / Ollama (local)
- Ontologia: modelo próprio de entidade-relação ao estilo RDF
- Armazém vetorial: armazém vetorial local TF-IDF com reordenação ontológica
- Diagramas: Mermaid.js + exportação PlantUML
- Grafo: D3-force (2D) + three.js / 3d-force-graph (3D)
- Estado: Zustand (6 fatias de domínio)
- Testes: Vitest (126 testes)
- CI: GitHub Actions
- Lint: ESLint 9 (configuração plana) + Prettier
- MCP: @modelcontextprotocol/sdk
- VSCode: API de extensões do VSCode

## Documentação

- [Registo de alterações](CHANGELOG.md)
- [Ficheiro de licença](LICENSE)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este projeto é licenciado sob a licença MIT. Consulte o ficheiro [LICENSE](LICENSE) para mais pormenores.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/codewiki/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/codewiki/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

