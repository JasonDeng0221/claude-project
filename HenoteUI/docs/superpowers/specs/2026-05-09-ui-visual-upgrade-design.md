# UI Visual Upgrade Design

**Date**: 2026-05-09  
**Scope**: All 7 pages + global styles + components  
**Direction**: Deepen iOS liquid glass aesthetic

## Design Tokens

Rebuild the CSS variable system in `app.wxss`. Many variables referenced by pages (`--text`, `--card-bg`, `--divider`, `--danger`, `--success`) are undefined, causing fallback rendering.

- **Colors**: `--color-bg` (#F5F5FA, slightly warmer than iOS system gray), `--color-surface`, `--color-primary`, `--color-danger`, `--color-success`, `--color-text` (#1C1C1E), `--color-text-secondary`, `--color-text-tertiary`, `--color-separator`
- **Radius scale**: sm(8) / md(14) / lg(20) / xl(28) rpx
- **Spacing scale**: xs(4) / sm(8) / md(16) / lg(24) / xl(32) / 2xl(48) rpx
- **Shadows**: sm / md / lg for glass surfaces
- **Type scale**: caption(20) / body(24) / base(28) / subtitle(32) / title(36) / hero(44) rpx
- **Dark mode**: Pre-wire `.dark` class with dark token values, toggle later

## Glass Activation

Four classes already exist in `app.wxss` but are unused in templates. Apply them:

| Class | Usage |
|-------|-------|
| `.glass-emphasized` | Sidebar — highest blur, strongest depth |
| `.glass` | Cards, list rows, folder tiles |
| `.glass-active` | Selected/active state with blue glow |
| `.glass-dark` | Behind-modal background |

## Icon System

Extend `components/icon/` to support 20+ SVG icons via `name` prop. Replace all functional emoji in templates.

## Shared Components

- **topbar** — Unify 7 pages' duplicate topbar CSS into one component (`title`, `showBack`, `showAction` props)
- **empty-state** — Unified empty state (`icon`, `text` props)
- **bottom-sheet** — Unified slide-up panel for menus/modals

## Page-Level Polish

| Page | Key Changes |
|------|-------------|
| index | Sidebar `.glass-emphasized`; list rows with highlight; selected tab glow; AI panel stronger blur |
| editor | Title area more whitespace; toolbar semi-transparent; focus ring on editor |
| note-detail | Mistake/correct cards with `.glass` + colored left border; increased paragraph spacing |
| resources | Search bar in glass; category chip with glow on select; card cover shadow |
| folder | Folder grid cards with hover shadow; improved empty state |
| profile | Avatar glow ring; gradient stat numbers; menu items with icons |
| settings | Unified toggle colors; increased card spacing; logout button gray instead of red |

## Motion

- List ↔ detail: `slide-left` 300ms
- Bottom sheet: `slide-up` + fade 250ms
- Tab switch: content `fade` 150ms
- Button tap: `scale(0.97)` (existing, keep)
