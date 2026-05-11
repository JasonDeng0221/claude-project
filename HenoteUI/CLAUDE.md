# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HEnote is a WeChat Mini Program (微信小程序) — a smart learning notes app for students. It manages mistake notebooks (错题本), study notes, exam resources, and folders. Built with WeChat's glass-easel component framework, using custom navigation and an iOS 26 liquid-glass design aesthetic.

**App ID**: `wxaa51a8149b250fd0`

## Development

This project has no build step, bundler, or npm dependencies. Develop directly in WeChat DevTools by opening the project root. All paths follow standard WeChat Mini Program conventions: each page is a directory containing `.js`, `.wxml`, `.wxss`, and `.json` files.

- **Lint**: ESLint config exists at `.eslintrc.js` — WeChat DevTools uses it automatically if the ESLint extension is enabled.
- **No tests exist** for this project.

## Architecture

### Navigation & Shell

The **index page** (`pages/index/index`) serves as the application shell. It isn't just a landing page — it renders almost every view in the app via internal state switching:

- **`sidebarMode`**: `"nav"` (main sidebar navigation) or `"inline"` (compact sidebar shown when viewing a note detail). The inline mode keeps the sidebar present but shrunk, showing context-sensitive links (note list, resources, settings, profile).
- **`currentNav`**: Controls the main content area — `"mistakes"`, `"resources"`, `"files"`, `"trash"`, or `"note-detail"`.
- **`inlinePage`**: When in inline sidebar mode, controls which list appears in the sidebar — `"notes"`, `"resources"`, `"settings"`, `"profile"`.

The index page also implements tab-based note navigation (like browser tabs, max 10), the "new note" modal (two-step: choose type → choose folder), and the AI assistant panel.

Other pages (`editor`, `note-detail`, `resources`, `folder`, `profile`, `settings`) can be navigated to independently via `wx.navigateTo`, but the index page is the primary shell.

### Data Model

All data is currently **hardcoded mock data** in Page `data` objects. There is no API layer, no database, and no network requests beyond `wx.login` (which sends the code nowhere).

Key entities (all defined inline in `pages/index/index.js`):
- **Note**: `{ id, title, content, date, type, typeLabel }` — type is `"notes"` or `"mistakes"`. When displayed in detail view, enriched with `tags[]` and `sections[]`.
- **NoteSection**: `{ id, title, content, mistake?, correct? }` — sections with optional error/correction pairs for mistake-type notes.
- **Folder**: `{ id, name, count }` — simple folder grouping.
- **Resource**: `{ id, examName, year, title, isRealExam, isDownloaded }` — exam prep materials grouped by exam name and year.
- **TrashItem**: `{ id, title, type, deletedDate }` — soft-deleted notes.

Persistence uses `wx.getStorageSync` / `wx.setStorageSync` for: `logs`, `userInfo`, `settings`.

### Page Reference

| Page | Path | Purpose |
|------|------|---------|
| Index (shell) | `pages/index/index` | Main shell with sidebar, list views, note detail, AI panel |
| Editor | `pages/editor/editor` | Rich text editor using WeChat's native `<editor>` component |
| Note Detail | `pages/note-detail/note-detail` | Standalone note detail with outline sidebar (most views are rendered by index instead) |
| Resources | `pages/resources/resources` | Resource browsing with search and category filters |
| Folder | `pages/folder/folder` | Folder contents with sub-folders and notes |
| Profile | `pages/profile/profile` | User profile with avatar, stats |
| Settings | `pages/settings/settings` | App settings (dark mode, font size, cloud sync, etc.) |
| Logs | `pages/logs/logs` | Launch-time log viewer (WeChat template default) |

### Component Reference

- **icon** (`components/icon/`) — SVG-based icon component accepting `className`, `size` (rpx), `color`. Currently only one hardcoded SVG path (a monitor/document icon).

### Styling System

Defined in `app.wxss`. iOS 26 "liquid glass" aesthetic:

- **Units**: `rpx` (responsive pixels, 750rpx = screen width). Base font size is 32rpx.
- **CSS variables**: `--primary-color` (#007AFF), `--bg-color`, `--text-main`, `--text-secondary`, `--border-color`, `--card-gap`
- **Glass classes**: `.glass`, `.glass-emphasized`, `.glass-active`, `.glass-dark` — use `backdrop-filter: blur()` + translucent backgrounds + subtle borders.
- **Utility classes**: `.text-ellipsis`, `.text-ellipsis-2`, `.text-ellipsis-3`, `.flex-row`, `.flex-col`, `.flex-center`, `.flex-between`, `.flex-1`, `.btn-ios`, `.btn-ios-secondary`, `.input-ios`, `.safe-area-bottom`
- **Interaction**: `.hover-scale` applies `transform: scale(0.97)` on `:active`.

### WeChat-Specific Conventions

- Global APIs (`wx`, `App`, `Page`, `Component`, `getCurrentPages`, `getApp`) are declared as ESLint globals — no import needed.
- The app uses **custom navigation** (`navigationStyle: "custom"` in app.json), so every page must handle its own top bar and back button.
- `lazyCodeLoading: "requiredComponents"` is enabled — components load on demand.
- `pageOrientation: "auto"` allows both portrait and landscape.
