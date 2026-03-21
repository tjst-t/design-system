# CLAUDE.md — UI実装ルール

## デザインシステム参照

UIコンポーネントを実装する前に **必ず `DESIGN_SYSTEM.md` を読むこと**。

### 絶対に守るルール

1. **色はトークンのみ使用**
   - `#3b82f6` のような独自カラーコードを直接書かない
   - CSS変数: `var(--color-accent)` / Tailwind: `text-accent` / JSX: トークン定数参照
   - 使って良い色は `DESIGN_SYSTEM.md` の「カラートークン」セクションに記載された値のみ

2. **フォント指定を変えない**
   ```css
   font-family: 'Geist', 'Noto Sans JP', system-ui, sans-serif;
   ```
   Inter、Roboto、Arial などを独自に追加しない。

3. **border-radius は規約値のみ**
   - sm=4px / md=6px / lg=8px / xl=12px
   - それ以外の値（16px、20px など）を使わない

4. **shadow は規約値のみ**
   - shadow-sm / shadow-md / shadow-lg のみ
   - 独自の box-shadow をハードコードしない

5. **font-weight は 400 / 500 / 600 のみ**
   - 700 以上を使わない

### コンポーネント実装時のチェックリスト

- [ ] Button: variant は primary / secondary / ghost / danger のいずれか
- [ ] Badge: variant は default / success / warning / danger / accent のいずれか
- [ ] Input: focus時に `--color-accent` のボーダー + `--color-accent-subtle` のリングを付ける
- [ ] Card: `--shadow-md` を適用する
- [ ] テーブルヘッダー: `font-size: 11px`, `font-weight: 500`, `color: var(--color-text-tertiary)`, `letter-spacing: 0.03em`

### Tailwind使用時

`tailwind.config.js` の `extend` にデザイントークンが定義されている。
- `bg-accent` / `text-accent` / `border-accent-border` など
- `rounded-md`(6px) / `rounded-lg`(8px) を使う（`rounded-2xl` などは使わない）
- `shadow-md` / `shadow-lg` を使う

### やってはいけないこと（具体例）

```jsx
// ❌ NG
<button className="bg-blue-500 text-white rounded-xl shadow-xl font-bold">

// ✅ OK
<button className="btn btn-primary">
// または
<button style={{ background: 'var(--color-accent)', color: '#fff', borderRadius: 'var(--radius-md)' }}>
```

```jsx
// ❌ NG — 独自カラー
color: '#2563eb'

// ✅ OK
color: tokens.accent  // トークン定数から参照
```
