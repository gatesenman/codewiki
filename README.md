# CodeWiki

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

About AI Code Knowledge Base — ontology-based wiki, knowledge graph, semantic search, RAG chat & impact-aware code agent (Electron, cross-platform)

About AI Code Knowledge Base — ontology-based wiki, knowledge graph, semantic search, RAG chat & impact-aware code agent (Electron, cross-platform)

## Screenshots

![Welcome screen](docs/images/welcome-zh.png)

*Welcome screen*

![Knowledge graph](docs/images/graph.png)

*Knowledge graph*

![Generated wiki](docs/images/wiki-generated.png)

*Generated wiki*

![Generated architecture diagram](docs/images/wiki-diagram.png)

*Generated architecture diagram*

![Semantic search](docs/images/search.png)

*Semantic search*

![Settings](docs/images/settings.png)

*Settings*

## Requirements

- **Desktop**: Electron + React 18 + TypeScript + Vite
- **Styling**: TailwindCSS (dark theme, responsive)
- **LLM**: OpenAI / Anthropic / DeepSeek / Ollama (local)
- **Ontology**: Custom RDF-like entity-relation model
- **Vector Store**: TF-IDF local vector store with ontology reranker
- **Diagrams**: Mermaid.js + PlantUML export
- **Graph**: D3-force (2D) + three.js / 3d-force-graph (3D)
- **State**: Zustand (6 domain slices)
- **Testing**: Vitest (126 tests)
- **CI**: GitHub Actions
- **Linting**: ESLint 9 (flat config) + Prettier
- **MCP**: `@modelcontextprotocol/sdk`
- **VSCode**: VSCode Extension API

## Installation

Requires Node.js 18+ and git. Clones, builds, and packages for your platform automatically. See [INSTALL.md](INSTALL.md) for details and prebuilt downloads.

```bash

## Configuration

1. Open the app → click **Settings** (gear icon)
2. Select your LLM provider (OpenAI, Anthropic, DeepSeek, Ollama)
3. Enter your API key (not needed for Ollama)
4. Select a model

## Tech stack

- Desktop: Electron + React 18 + TypeScript + Vite
- Styling: TailwindCSS (dark theme, responsive)
- LLM: OpenAI / Anthropic / DeepSeek / Ollama (local)
- Ontology: Custom RDF-like entity-relation model
- Vector Store: TF-IDF local vector store with ontology reranker
- Diagrams: Mermaid.js + PlantUML export
- Graph: D3-force (2D) + three.js / 3d-force-graph (3D)
- State: Zustand (6 domain slices)
- Testing: Vitest (126 tests)
- CI: GitHub Actions
- Linting: ESLint 9 (flat config) + Prettier
- MCP: @modelcontextprotocol/sdk
- VSCode: VSCode Extension API

## Documentation

- [Changelog](CHANGELOG.md)
- [License file](LICENSE)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/codewiki/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
