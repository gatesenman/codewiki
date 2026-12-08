# CodeWiki

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

About AI Code Knowledge Base — ontology-based wiki, knowledge graph, semantic search, RAG chat & impact-aware code agent (Electron, cross-platform)

About AI Code Knowledge Base — ontology-based wiki, knowledge graph, semantic search, RAG chat & impact-aware code agent (Electron, cross-platform)

## 界面截图

![欢迎页](docs/images/welcome-zh.png)

*欢迎页*

![知识图谱](docs/images/graph.png)

*知识图谱*

![生成的 Wiki](docs/images/wiki-generated.png)

*生成的 Wiki*

![生成的架构图](docs/images/wiki-diagram.png)

*生成的架构图*

![语义搜索](docs/images/search.png)

*语义搜索*

![设置](docs/images/settings.png)

*设置*

## 运行环境

- **桌面端**：Electron + React 18 + TypeScript + Vite
- **样式**：TailwindCSS（深色主题，响应式）
- **LLM**：OpenAI / Anthropic / DeepSeek / Ollama（本地）
- **本体**：自研类 RDF 的实体-关系模型
- **向量库**：本地 TF‑IDF 向量库 + 本体重排序器
- **图表**：Mermaid.js + PlantUML 导出
- **图谱**：D3-force（2D）+ three.js / 3d-force-graph（3D）
- **状态管理**：Zustand（6 个领域 slice）
- **测试**：Vitest（126 个测试）
- **CI**：GitHub Actions
- **代码规范**：ESLint 9（flat config）+ Prettier
- **MCP**：`@modelcontextprotocol/sdk`
- **VSCode**：VSCode Extension API

## 安装

需要 Node.js 18+ 与 git。脚本会自动 clone、构建并打包成你当前平台的安装包。
详见 [INSTALL.md](INSTALL.md)（含预编译安装包下载）。


## 配置

1. 打开应用 → 点击 **设置**（齿轮图标）
2. 选择 LLM Provider（OpenAI、Anthropic、DeepSeek、Ollama）
3. 填入 API Key（使用 Ollama 时无需填写）
4. 选择模型

## 技术栈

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

## 相关文档

- [更新日志](CHANGELOG.md)
- [许可证文件](LICENSE)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/codewiki/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

