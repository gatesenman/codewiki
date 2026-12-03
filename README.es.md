# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Acerca de AI Code Knowledge Base — wiki basada en ontología, grafo de conocimiento, búsqueda semántica, chat RAG y un agente de código consciente del impacto (Electron, multiplataforma)

Acerca de AI Code Knowledge Base — wiki basada en ontología, grafo de conocimiento, búsqueda semántica, chat RAG y un agente de código consciente del impacto (Electron, multiplataforma)

## Capturas de pantalla

![Pantalla de bienvenida](docs/images/welcome-zh.png)

*Pantalla de bienvenida*

![Grafo de conocimiento](docs/images/graph.png)

*Grafo de conocimiento*

![Wiki generado](docs/images/wiki-generated.png)

*Wiki generado*

![Diagrama de arquitectura generado](docs/images/wiki-diagram.png)

*Diagrama de arquitectura generado*

![Búsqueda semántica](docs/images/search.png)

*Búsqueda semántica*

![Ajustes](docs/images/settings.png)

*Ajustes*

## Requisitos

- **Escritorio**: Electron + React 18 + TypeScript + Vite
- **Estilo**: TailwindCSS (tema oscuro, adaptable)
- **LLM**: OpenAI / Anthropic / DeepSeek / Ollama (local)
- **Ontología**: Modelo propio de entidad-relación al estilo RDF
- **Almacén vectorial**: Almacén vectorial local TF-IDF con reordenación ontológica
- **Diagramas**: Mermaid.js + exportación PlantUML
- **Grafo**: D3-force (2D) + three.js / 3d-force-graph (3D)
- **Estado**: Zustand (6 trozos de dominio)
- **Pruebas**: Vitest (126 pruebas)
- **CI**: GitHub Actions
- **Lint**: ESLint 9 (configuración plana) + Prettier
- **MCP**: `@modelcontextprotocol/sdk`
- **VSCode**: VSCode Extension API

## Instalación

Se requiere Node.js 18+ y git. Clona, construye y empaqueta para su plataforma automáticamente. Véase [INSTALL.md](INSTALL.md) para los detalles y las descargas prediseñadas.

```bash

## Configuración

1. Abra la aplicación → pulse **Ajustes** (icono de engranaje)
2. Seleccione su proveedor de LLM (OpenAI, Anthropic, DeepSeek, Ollama)
3. Indique su clave de API (no hace falta en Ollama)
4. Seleccione un modelo

## Stack tecnológico

- Escritorio: Electron + React 18 + TypeScript + Vite
- Estilo: TailwindCSS (tema oscuro, adaptable)
- LLM: OpenAI / Anthropic / DeepSeek / Ollama (local)
- Ontología: modelo propio de entidad-relación al estilo RDF
- Almacén vectorial: almacén vectorial local TF-IDF con reordenación ontológica
- Diagramas: Mermaid.js + exportación PlantUML
- Grafo: D3-force (2D) + three.js / 3d-force-graph (3D)
- Estado: Zustand (6 trozos de dominio)
- Pruebas: Vitest (126 pruebas)
- CI: GitHub Actions
- Lint: ESLint 9 (configuración plana) + Prettier
- MCP: @modelcontextprotocol/sdk
- VSCode: API de extensiones de VSCode

## Documentación

- [Registro de cambios](CHANGELOG.md)
- [Archivo de licencia](LICENSE)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este proyecto se publica bajo la licencia MIT. Consulte el archivo [LICENSE](LICENSE) para más detalles.
