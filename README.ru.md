# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

О AI Code Knowledge Base — вики на основе онтологии, граф знаний, семантический поиск, RAG-чат и агент кода, учитывающий влияние (Electron, кроссплатформенно)

О AI Code Knowledge Base — вики на основе онтологии, граф знаний, семантический поиск, RAG-чат и агент кода, учитывающий влияние (Electron, кроссплатформенно)

## Снимки экрана

![Экран приветствия](docs/images/welcome-zh.png)

*Экран приветствия*

![Граф знаний](docs/images/graph.png)

*Граф знаний*

![Сгенерированная вики](docs/images/wiki-generated.png)

*Сгенерированная вики*

![Сгенерированная архитектурная диаграмма](docs/images/wiki-diagram.png)

*Сгенерированная архитектурная диаграмма*

![Семантический поиск](docs/images/search.png)

*Семантический поиск*

![Настройки](docs/images/settings.png)

*Настройки*

## Требования

- **Рабочий стол**: Electron + React 18 + TypeScript + Vite
- **Оформление**: TailwindCSS (тёмная тема, адаптивность)
- **LLM**: OpenAI / Anthropic / DeepSeek / Ollama (локально)
- **Онтология**: Собственная модель сущность–отношение в духе RDF
- **Векторное хранилище**: Локальное векторное хранилище TF-IDF с онтологической переранжировкой
- **Диаграммы**: Mermaid.js + экспорт PlantUML
- **Граф**: D3-force (2D) + three.js / 3d-force-graph (3D)
- **Состояние**: Zustand (6 срезов предметной области)
- **Тесты**: Vitest (126 тестов)
- **CI**: GitHub Actions
- **Lint**: ESLint 9 (плоская конфигурация) + Prettier
- **MCP**: `@modelcontextprotocol/sdk`
- **VSCode**: VSCode Extension API

## Установка

Нужны Node.js 18+ и git. Клонирование, сборка и упаковка под вашу платформу выполняются автоматически. Подробности и готовые загрузки — в [INSTALL.md](INSTALL.md).


## Конфигурация

1. Откройте приложение → нажмите **Настройки** (значок шестерёнки)
2. Выберите поставщика LLM (OpenAI, Anthropic, DeepSeek, Ollama)
3. Введите ключ API (для Ollama не нужен)
4. Выберите модель

## Технологии

- Рабочий стол: Electron + React 18 + TypeScript + Vite
- Оформление: TailwindCSS (тёмная тема, адаптивность)
- LLM: OpenAI / Anthropic / DeepSeek / Ollama (локально)
- Онтология: собственная модель сущность–отношение в духе RDF
- Векторное хранилище: локальное векторное хранилище TF-IDF с онтологической переранжировкой
- Диаграммы: Mermaid.js + экспорт PlantUML
- Граф: D3-force (2D) + three.js / 3d-force-graph (3D)
- Состояние: Zustand (6 срезов предметной области)
- Тесты: Vitest (126 тестов)
- CI: GitHub Actions
- Lint: ESLint 9 (плоская конфигурация) + Prettier
- MCP: @modelcontextprotocol/sdk
- VSCode: API расширений VSCode

## Документация

- [Журнал изменений](CHANGELOG.md)
- [Файл лицензии](LICENSE)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

Этот проект распространяется по лицензии MIT. Подробности см. в файле [LICENSE](LICENSE).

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

