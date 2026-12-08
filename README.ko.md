# CodeWiki

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 코드 지식 베이스 소개 — 온톨로지 기반 위키, 지식 그래프, 의미 검색, RAG 채팅과 영향을 인식하는 코드 에이전트(Electron, 크로스 플랫폼)

AI 코드 지식 베이스 소개 — 온톨로지 기반 위키, 지식 그래프, 의미 검색, RAG 채팅과 영향을 인식하는 코드 에이전트(Electron, 크로스 플랫폼)

## 스크린샷

![환영 화면](docs/images/welcome-zh.png)

*환영 화면*

![지식 그래프](docs/images/graph.png)

*지식 그래프*

![생성된 위키](docs/images/wiki-generated.png)

*생성된 위키*

![생성된 아키텍처 다이어그램](docs/images/wiki-diagram.png)

*생성된 아키텍처 다이어그램*

![의미 검색](docs/images/search.png)

*의미 검색*

![설정](docs/images/settings.png)

*설정*

## 요구 사항

- **데스크톱**: Electron + React 18 + TypeScript + Vite
- **스타일**: TailwindCSS(어두운 테마, 반응형)
- **LLM**: OpenAI / Anthropic / DeepSeek / Ollama(로컬)
- **온톨로지**: 자체 RDF 풍 개체–관계 모델
- **벡터 저장소**: 온톨로지 재순위가 있는 TF-IDF 로컬 벡터 저장소
- **다이어그램**: Mermaid.js + PlantUML 내보내기
- **그래프**: D3-force(2D) + three.js / 3d-force-graph(3D)
- **상태**: Zustand(영역 슬라이스 6개)
- **테스트**: Vitest(테스트 126개)
- **CI**: GitHub Actions
- **린트**: ESLint 9(flat config) + Prettier
- **MCP**: `@modelcontextprotocol/sdk`
- **VSCode**: VSCode Extension API

## 설치

Node.js 18+와 git이 필요합니다. 클론, 빌드, 사용 중인 플랫폼용 패키징을 자동으로 합니다. 자세한 내용과 미리 빌드된 내려받기는 [INSTALL.md](INSTALL.md)를 보세요.


## 구성

1. 앱을 열고 **설정**(톱니바퀴)을 클릭
2. LLM 공급자를 고름(OpenAI, Anthropic, DeepSeek, Ollama)
3. API 키를 입력(Ollama는 불필요)
4. 모델을 고름

## 기술 스택

- 데스크톱: Electron + React 18 + TypeScript + Vite
- 스타일: TailwindCSS(어두운 테마, 반응형)
- LLM: OpenAI / Anthropic / DeepSeek / Ollama(로컬)
- 온톨로지: 자체 RDF 풍 개체–관계 모델
- 벡터 저장소: 온톨로지 재순위가 있는 TF-IDF 로컬 벡터 저장소
- 다이어그램: Mermaid.js + PlantUML 내보내기
- 그래프: D3-force(2D) + three.js / 3d-force-graph(3D)
- 상태: Zustand(영역 슬라이스 6개)
- 테스트: Vitest(테스트 126개)
- CI: GitHub Actions
- 린트: ESLint 9(flat config) + Prettier
- MCP: @modelcontextprotocol/sdk
- VSCode: VSCode Extension API

## 관련 문서

- [변경 기록](CHANGELOG.md)
- [라이선스 파일](LICENSE)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 프로젝트는 MIT 라이선스입니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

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

