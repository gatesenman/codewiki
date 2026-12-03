# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Über AI Code Knowledge Base — ontologiebasiertes Wiki, Wissensgraph, semantische Suche, RAG-Chat und ein wirkungsbewusster Code-Agent (Electron, plattformübergreifend)

Über AI Code Knowledge Base — ontologiebasiertes Wiki, Wissensgraph, semantische Suche, RAG-Chat und ein wirkungsbewusster Code-Agent (Electron, plattformübergreifend)

## Screenshots

![Willkommensbildschirm](docs/images/welcome-zh.png)

*Willkommensbildschirm*

![Wissensgraph](docs/images/graph.png)

*Wissensgraph*

![Erzeugtes Wiki](docs/images/wiki-generated.png)

*Erzeugtes Wiki*

![Erzeugtes Architekturschaubild](docs/images/wiki-diagram.png)

*Erzeugtes Architekturschaubild*

![Semantische Suche](docs/images/search.png)

*Semantische Suche*

![Einstellungen](docs/images/settings.png)

*Einstellungen*

## Voraussetzungen

- **Desktop**: Electron + React 18 + TypeScript + Vite
- **Gestaltung**: TailwindCSS (dunkles Thema, anpassungsfähig)
- **LLM**: OpenAI / Anthropic / DeepSeek / Ollama (lokal)
- **Ontologie**: Eigenes RDF-ähnliches Entitäts-Beziehungsmodell
- **Vektorspeicher**: Lokaler TF-IDF-Vektorspeicher mit Ontologie-Neubewertung
- **Diagramme**: Mermaid.js + PlantUML-Export
- **Graph**: D3-force (2D) + three.js / 3d-force-graph (3D)
- **Zustand**: Zustand (6 Bereichsscheiben)
- **Tests**: Vitest (126 Tests)
- **CI**: GitHub Actions
- **Lint**: ESLint 9 (flache Konfiguration) + Prettier
- **MCP**: `@modelcontextprotocol/sdk`
- **VSCode**: VSCode Extension API

## Installation

Es werden Node.js 18+ und git benötigt. Klonen, Bauen und Paketieren für Ihre Plattform erfolgen automatisch. Siehe [INSTALL.md](INSTALL.md) für Einzelheiten und vorbereitete Downloads.

```bash

## Konfiguration

1. Öffnen Sie die App → klicken Sie auf **Einstellungen** (Zahnrad)
2. Wählen Sie Ihren LLM-Anbieter (OpenAI, Anthropic, DeepSeek, Ollama)
3. Geben Sie Ihren API-Schlüssel ein (bei Ollama nicht nötig)
4. Wählen Sie ein Modell

## Technik

- Desktop: Electron + React 18 + TypeScript + Vite
- Gestaltung: TailwindCSS (dunkles Thema, anpassungsfähig)
- LLM: OpenAI / Anthropic / DeepSeek / Ollama (lokal)
- Ontologie: eigenes RDF-ähnliches Entitäts-Beziehungsmodell
- Vektorspeicher: lokaler TF-IDF-Vektorspeicher mit Ontologie-Neubewertung
- Diagramme: Mermaid.js + PlantUML-Export
- Graph: D3-force (2D) + three.js / 3d-force-graph (3D)
- Zustand: Zustand (6 Bereichsscheiben)
- Tests: Vitest (126 Tests)
- CI: GitHub Actions
- Lint: ESLint 9 (flache Konfiguration) + Prettier
- MCP: @modelcontextprotocol/sdk
- VSCode: VSCode Extension API

## Dokumentation

- [Änderungsprotokoll](CHANGELOG.md)
- [Lizenzdatei](LICENSE)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Details stehen in der Datei [LICENSE](LICENSE).
