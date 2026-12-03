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

```bash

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
