# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI コード知識ベースについて — オントロジーに基づく Wiki、知識グラフ、意味検索、RAG チャットと影響を意識したコードエージェント（Electron、クロスプラットフォーム）

AI コード知識ベースについて — オントロジーに基づく Wiki、知識グラフ、意味検索、RAG チャットと影響を意識したコードエージェント（Electron、クロスプラットフォーム）

## スクリーンショット

![ウェルカム画面](docs/images/welcome-zh.png)

*ウェルカム画面*

![知識グラフ](docs/images/graph.png)

*知識グラフ*

![生成された Wiki](docs/images/wiki-generated.png)

*生成された Wiki*

![生成されたアーキテクチャ図](docs/images/wiki-diagram.png)

*生成されたアーキテクチャ図*

![意味検索](docs/images/search.png)

*意味検索*

![設定](docs/images/settings.png)

*設定*

## 動作環境

- **デスクトップ**：Electron + React 18 + TypeScript + Vite
- **スタイル**：TailwindCSS（ダークテーマ、応答型）
- **LLM**：OpenAI / Anthropic / DeepSeek / Ollama（ローカル）
- **オントロジー**：独自の RDF 風 実体–関係モデル
- **ベクトルストア**：オントロジー再順位付け付きの TF-IDF ローカルベクトルストア
- **図**：Mermaid.js + PlantUML 書き出し
- **グラフ**：D3-force（2D）+ three.js / 3d-force-graph（3D）
- **状態**：Zustand（6 つの領域スライス）
- **試験**：Vitest（126 試験）
- **CI**：GitHub Actions
- **Lint**：ESLint 9（flat config）+ Prettier
- **MCP**：`@modelcontextprotocol/sdk`
- **VSCode**：VSCode Extension API

## インストール

Node.js 18 以降と git が必要です。クローン、構築、お使いのプラットフォーム向けのパッケージを自動で行います。詳細と既製ダウンロードは [INSTALL.md](INSTALL.md) を参照。


## 設定

1. アプリを開き、**設定**（歯車）をクリック
2. LLM プロバイダを選ぶ（OpenAI、Anthropic、DeepSeek、Ollama）
3. API キーを入力（Ollama は不要）
4. モデルを選ぶ

## 技術スタック

- デスクトップ：Electron + React 18 + TypeScript + Vite
- スタイル：TailwindCSS（ダークテーマ、応答型）
- LLM：OpenAI / Anthropic / DeepSeek / Ollama（ローカル）
- オントロジー：独自の RDF 風 実体–関係モデル
- ベクトルストア：オントロジー再順位付け付きの TF-IDF ローカルベクトルストア
- 図：Mermaid.js + PlantUML 書き出し
- グラフ：D3-force（2D）+ three.js / 3d-force-graph（3D）
- 状態：Zustand（6 つの領域スライス）
- 試験：Vitest（126 試験）
- CI：GitHub Actions
- Lint：ESLint 9（flat config）+ Prettier
- MCP：@modelcontextprotocol/sdk
- VSCode：VSCode Extension API

## 関連ドキュメント

- [変更履歴](CHANGELOG.md)
- [ライセンスファイル](LICENSE)

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このプロジェクトは MIT ライセンスです。詳細は [LICENSE](LICENSE) を参照してください。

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

