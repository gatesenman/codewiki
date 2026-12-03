# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

About AI Code Knowledge Base — ontology-based wiki, knowledge graph, semantic search, RAG chat & impact-aware code agent (Electron, cross-platform)

About AI Code Knowledge Base — ontology-based wiki, knowledge graph, semantic search, RAG chat & impact-aware code agent (Electron, cross-platform)

## 介面截圖

![歡迎頁](docs/images/welcome-zh.png)

*歡迎頁*

![知識圖譜](docs/images/graph.png)

*知識圖譜*

![生成的 Wiki](docs/images/wiki-generated.png)

*生成的 Wiki*

![生成的架構圖](docs/images/wiki-diagram.png)

*生成的架構圖*

![語義搜索](docs/images/search.png)

*語義搜索*

![設置](docs/images/settings.png)

*設置*

## 執行環境

- **桌面端**：Electron + React 18 + TypeScript + Vite
- **樣式**：TailwindCSS（深色主題，響應式）
- **LLM**：OpenAI / Anthropic / DeepSeek / Ollama（本地）
- **本體**：自研類 RDF 的實體-關係模型
- **向量庫**：本地 TF‑IDF 向量庫 + 本體重排序器
- **圖表**：Mermaid.js + PlantUML 匯出
- **圖譜**：D3-force（2D）+ three.js / 3d-force-graph（3D）
- **狀態管理**：Zustand（6 個領域 slice）
- **測試**：Vitest（126 個測試）
- **CI**：GitHub Actions
- **程式碼規範**：ESLint 9（flat config）+ Prettier
- **MCP**：`@modelcontextprotocol/sdk`
- **VSCode**：VSCode Extension API

## 安裝

需要 Node.js 18+ 與 git。腳本會自動 clone、構建並打包成你當前平臺的安裝包。
詳見 [INSTALL.md](INSTALL.md)（含預編譯安裝包下載）。

```bash

## 設定

1. 打開應用 → 點擊 **設置**（齒輪圖標）
2. 選擇 LLM Provider（OpenAI、Anthropic、DeepSeek、Ollama）
3. 填入 API Key（使用 Ollama 時無需填寫）
4. 選擇模型

## 技術棧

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

## 相關文件

- [更新日誌](CHANGELOG.md)
- [許可證文件](LICENSE)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/codewiki/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。
