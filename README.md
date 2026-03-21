# design-system

TJSTKM個人開発プロジェクト共通デザインシステム。

## 概要

| 項目 | 値 |
|------|----|
| パレット | Fog |
| フォント | Geist + Noto Sans JP |
| モード | Light優先 |
| 対象 | Palmux, Fileshelf, その他個人開発全般 |

## ファイル構成

```
├── DESIGN_SYSTEM.md          # 主定義（トークン・規約・禁止事項）← まずここを読む
├── CLAUDE_UI_RULES.md        # CLAUDE.mdへの追記スニペット（Claude Code向け）
├── tokens/
│   ├── design-tokens.css     # CSS変数 + ユーティリティクラス
│   └── tailwind.config.js    # Tailwind用カスタムトークン
└── examples/
    ├── ui-components.jsx      # コンポーネントショーケース（React）
    └── charts-icons.jsx       # グラフ・アイコンショーケース（recharts + lucide-react）
```

## Claude Codeでの使い方

`CLAUDE_UI_RULES.md` の内容を各プロジェクトの `CLAUDE.md` に追記する。
Claude Codeは自動的に `DESIGN_SYSTEM.md` を参照してUIを実装する。

## 依存ライブラリ（examples用）

```json
{
  "recharts": "*",
  "lucide-react": "0.383.0"
}
```
