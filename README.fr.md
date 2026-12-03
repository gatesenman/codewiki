# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

À propos d'AI Code Knowledge Base — wiki fondée sur une ontologie, graphe de connaissances, recherche sémantique, discussion RAG et un agent de code conscient de l'impact (Electron, multiplateforme)

À propos d'AI Code Knowledge Base — wiki fondée sur une ontologie, graphe de connaissances, recherche sémantique, discussion RAG et un agent de code conscient de l'impact (Electron, multiplateforme)

## Captures d'écran

![Écran d'accueil](docs/images/welcome-zh.png)

*Écran d'accueil*

![Graphe de connaissances](docs/images/graph.png)

*Graphe de connaissances*

![Wiki généré](docs/images/wiki-generated.png)

*Wiki généré*

![Diagramme d'architecture généré](docs/images/wiki-diagram.png)

*Diagramme d'architecture généré*

![Recherche sémantique](docs/images/search.png)

*Recherche sémantique*

![Paramètres](docs/images/settings.png)

*Paramètres*

## Prérequis

- **Bureau** : Electron + React 18 + TypeScript + Vite
- **Style** : TailwindCSS (thème sombre, adaptatif)
- **LLM** : OpenAI / Anthropic / DeepSeek / Ollama (local)
- **Ontologie** : Modèle entité-relation de type RDF personnalisé
- **Magasin vectoriel** : Magasin vectoriel local TF-IDF avec rerankeur d'ontologie
- **Diagrammes** : Mermaid.js + export PlantUML
- **Graphe** : D3-force (2D) + three.js / 3d-force-graph (3D)
- **État** : Zustand (6 tranches de domaine)
- **Tests** : Vitest (126 tests)
- **CI** : GitHub Actions
- **Lint** : ESLint 9 (configuration plate) + Prettier
- **MCP** : `@modelcontextprotocol/sdk`
- **VSCode** : VSCode Extension API

## Installation

Il faut Node.js 18+ et git. Clone, construit et empaquete pour votre plateforme automatiquement. Voir [INSTALL.md](INSTALL.md) pour les détails et les téléchargements préconstruits.

```bash

## Configuration

1. Ouvrez l'application → cliquez **Paramètres** (icône d'engrenage)
2. Sélectionnez votre fournisseur LLM (OpenAI, Anthropic, DeepSeek, Ollama)
3. Saisissez votre clé API (inutile pour Ollama)
4. Sélectionnez un modèle

## Pile technique

- Bureau : Electron + React 18 + TypeScript + Vite
- Style : TailwindCSS (thème sombre, adaptatif)
- LLM : OpenAI / Anthropic / DeepSeek / Ollama (local)
- Ontologie : modèle entité-relation de type RDF personnalisé
- Magasin vectoriel : magasin vectoriel local TF-IDF avec rerankeur d'ontologie
- Diagrammes : Mermaid.js + export PlantUML
- Graphe : D3-force (2D) + three.js / 3d-force-graph (3D)
- État : Zustand (6 tranches de domaine)
- Tests : Vitest (126 tests)
- CI : GitHub Actions
- Lint : ESLint 9 (configuration plate) + Prettier
- MCP : @modelcontextprotocol/sdk
- VSCode : API d'extensions VSCode

## Documentation

- [Journal des modifications](CHANGELOG.md)
- [Fichier de licence](LICENSE)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce projet est placé sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour les détails.
