# Design System

> **Claude Codeへの指示**: UIを実装する際は必ずこのファイルを参照し、独自の色・フォント・スペーシングを使わないこと。

---

## 対象プロジェクト

- Palmux
- Fileshelf
- およびその他の個人開発プロジェクト全般

---

## フォント

| 用途 | フォント |
|------|---------|
| 英数字 | Geist |
| 日本語 | Noto Sans JP |
| フォールバック | system-ui, sans-serif |

```css
font-family: 'Geist', 'Noto Sans JP', system-ui, sans-serif;
```

**Google Fonts読み込み（HTML）:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**フォントウェイト:**
- 400 — 本文・補足テキスト
- 500 — ラベル・強調
- 600 — 見出し・ボタン
- 700 — 使用しない（過剰）

---

## カラートークン

### ベースカラー（変更しない）

| トークン | 値 | 用途 |
|---------|-----|------|
| `--color-bg` | `#ffffff` | 主背景・カード |
| `--color-bg-subtle` | `#f5f6f7` | サイドバー・ヘッダー |
| `--color-bg-muted` | `#ebedf0` | ページ背景 |
| `--color-border` | `#dddfe2` | 標準ボーダー |
| `--color-border-strong` | `#bec3c9` | 強調ボーダー |
| `--color-text` | `#1c1e21` | 主テキスト |
| `--color-text-secondary` | `#606770` | 補助テキスト |
| `--color-text-tertiary` | `#8a8d91` | プレースホルダー・ラベル |

### アクセントカラー（Meta Blue パレット）

| トークン | 値 | 用途 |
|---------|-----|------|
| `--color-accent` | `#1877f2` | ボタン・リンク・フォーカス |
| `--color-accent-hover` | `#1466d4` | ホバー状態 |
| `--color-accent-subtle` | `#e7f3ff` | アクセント背景・フォーカスリング |
| `--color-accent-border` | `#a3d0fb` | アクセントボーダー |

### セマンティックカラー

| 状態 | メイン | Subtle背景 | ボーダー |
|------|--------|-----------|----------|
| success | `#31a24c` | `#e9f7ed` | `#a8dbb5` |
| warning | `#f0960a` | `#fef4dc` | `#fad980` |
| danger  | `#e4363a` | `#fdebeb` | `#f5aaac` |

---

## スペーシング

4pxベースグリッド。

| 名前 | 値 | 用途 |
|------|-----|------|
| `--space-1` | `4px` | アイコン内余白 |
| `--space-2` | `8px` | 要素間・バッジ |
| `--space-3` | `12px` | コンポーネント内パディング |
| `--space-4` | `16px` | カード・セクション |
| `--space-5` | `24px` | ページ余白 |
| `--space-6` | `32px` | セクション間 |

---

## 角丸（Border Radius）

| 名前 | 値 | 用途 |
|------|-----|------|
| `--radius-sm` | `2px` | バッジ・タグ・小要素 |
| `--radius-md` | `4px` | ボタン・インプット |
| `--radius-lg` | `6px` | カード・モーダル |
| `--radius-xl` | `8px` | ドロップダウン・ポップオーバー |
| `--radius-full` | `9999px` | アバター・ピル型バッジ |

- `border-radius` を8px超にしない（カード・モーダル）

---

## シャドウ

ごく薄い影。カードなどの浮き要素にのみ使用。

| 名前 | 値 | 用途 |
|------|-----|------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | インプット・ボタン（ホバー時） |
| `--shadow-md` | `0 1px 4px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)` | カード・パネル |
| `--shadow-lg` | `0 4px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)` | モーダル・ドロップダウン |

---

## タイポグラフィスケール

| 名前 | サイズ | ウェイト | Letter-spacing | 用途 |
|------|--------|---------|----------------|------|
| `heading-l` | 20px | 600 | -0.03em | ページタイトル |
| `heading-m` | 16px | 600 | -0.02em | セクション見出し |
| `heading-s` | 13px | 600 | -0.01em | カードタイトル・ラベル見出し |
| `body` | 13px | 400 | 0 | 本文・テーブルセル |
| `body-small` | 12px | 400 | 0 | 補足テキスト |
| `label` | 11px | 500 | +0.03em | UPPERCASE ラベル・カラム名 |
| `mono` | 12px | 400 | 0 | コード・パス・ID |

---

## コンポーネント規約

### Button

```
Primary   : bg=accent, text=white, radius=6px
Secondary : bg=bg-subtle, text=text, border=border, radius=6px
Ghost     : bg=transparent, text=text-secondary, radius=6px
Danger    : bg=danger, text=white, radius=6px

Size sm   : padding 5px 10px, font 12px
Size md   : padding 7px 14px, font 13px  ← デフォルト
Size lg   : padding 9px 18px, font 14px
```

### Badge / Status

```
Default : bg=bg-muted,         text=text-secondary, border=border
Success : bg=success-subtle,   text=success,        border=success-border
Warning : bg=warning-subtle,   text=warning,        border=warning-border
Danger  : bg=danger-subtle,    text=danger,         border=danger-border
Accent  : bg=accent-subtle,    text=accent,         border=accent-border

radius: 4px, font: 11px/500
```

### Input / Form

```
border: 1px solid var(--color-border)
border-radius: 6px
padding: 7px 10px
font-size: 13px

focus:
  border-color: var(--color-accent)
  box-shadow: 0 0 0 3px var(--color-accent-subtle)

error:
  border-color: var(--color-danger)
```

### Card / Panel

```
background: var(--color-bg)
border: 1px solid var(--color-border)
border-radius: 8px
box-shadow: var(--shadow-md)

header: padding 12px 16px, border-bottom, font heading-s
body:   padding 16px
```

### Table

```
header row : bg=bg-subtle, font=label(11px/500/tertiary)
data row   : font=body(13px), border-bottom=border
hover row  : bg=bg-subtle
cell padding: 9px 16px
```

---

## 禁止事項

- `blue`, `green`, `red` などのCSSキーワードカラーを直接使わない
- `font-weight: 700` 以上を使わない（600まで）
- `border-radius` を8px超にしない（カード・モーダル）
- 独自カラーコード（`#3b82f6` 等）をハードコードしない → 必ずトークン参照
- `box-shadow` を複数層重ねない（上記 shadow-* の値のみ使用）
- Tailwindで実装する場合も、カスタムカラーはtailwind.config.jsのトークンを参照すること

---

## Tailwind使用時のカスタム設定

詳細は `tokens/tailwind.config.js` を参照。

---

## チャートカラー（recharts用）

グラフ専用カラー。セマンティックトークンと連動した系列色。

| 名前 | 値 | 対応トークン | 用途例 |
|------|-----|------------|--------|
| `chart-blue`   | `#1877f2` | accent  | CPU・主系列 |
| `chart-green`  | `#31a24c` | success | メモリ・成功系 |
| `chart-amber`  | `#f0960a` | warning | ストレージ・警告系 |
| `chart-red`    | `#e4363a` | danger  | エラー率・危険系 |
| `chart-purple` | `#a033ff` | —       | ネットワーク・第5系列 |
| `chart-cyan`   | `#00a3e0` | —       | 第6系列 |

### recharts共通設定

```jsx
// Grid
<CartesianGrid strokeDasharray="3 3" stroke="#dddfe2" vertical={false} />

// Axis
<XAxis tick={{ fontSize: 10, fill: "#8a8d91" }} axisLine={false} tickLine={false} />
<YAxis tick={{ fontSize: 10, fill: "#8a8d91" }} axisLine={false} tickLine={false} />

// Tooltip: background=#fff / border=1px solid #dddfe2 / borderRadius=6px / boxShadow=shadow-md

// Line / Area
strokeWidth={1.8}
dot={false}
activeDot={{ r: 4, strokeWidth: 0 }}

// Bar
radius={[3, 3, 0, 0]}  // 上角丸のみ
barSize={10}
```

### アイコン（lucide-react）

```
バージョン: lucide-react@0.383.0
基準 strokeWidth: 1.8
サイズ: インライン=14px / ボタン=14-16px / ヘッダー=18px / ランドマーク=24px
```

コンテナ付きアイコンの色はバッジと同じセマンティック変数を使うこと。
