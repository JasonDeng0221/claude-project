# UI Visual Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deepen the iOS liquid glass aesthetic across all 7 pages by fixing design tokens, activating glass classes, replacing emoji icons with SVG, extracting shared components, and polishing visual details.

**Architecture:** Bottom-up: rebuild design tokens in `app.wxss` first, then extend the icon component, then create shared components, then polish pages one by one. Each page gets the same treatment — replace emoji, apply glass classes, use new token variables.

**Tech Stack:** WeChat Mini Program (glass-easel framework), WXML/WXSS/JS, no build step, no npm dependencies.

---

### Task 1: Rebuild Design Tokens in app.wxss

**Files:**
- Modify: `app.wxss` (complete rewrite)

- [ ] **Step 1: Replace the entire app.wxss with rebuilt token system**

Replace `app.wxss` with:

```css
/**app.wxss - HEnote 全局样式 - iOS 液态玻璃设计系统**/

/* ========================================
   Design Tokens
   ======================================== */

page {
  /* ---- 色彩 ---- */
  --color-bg:              #F5F5FA;
  --color-surface:         rgba(255, 255, 255, 0.72);
  --color-surface-elevated: rgba(255, 255, 255, 0.88);
  --color-primary:         #007AFF;
  --color-danger:          #FF3B30;
  --color-success:         #34C759;
  --color-warning:         #FF9500;
  --color-text:            #1C1C1E;
  --color-text-secondary:  #8E8E93;
  --color-text-tertiary:   #C7C7CC;
  --color-separator:       rgba(60, 60, 67, 0.08);

  /* ---- 圆角层级 ---- */
  --radius-sm:  8rpx;
  --radius-md:  14rpx;
  --radius-lg:  20rpx;
  --radius-xl:  28rpx;
  --radius-full: 9999rpx;

  /* ---- 间距层级 ---- */
  --space-xs:  4rpx;
  --space-sm:  8rpx;
  --space-md:  16rpx;
  --space-lg:  24rpx;
  --space-xl:  32rpx;
  --space-2xl: 48rpx;

  /* ---- 阴影 ---- */
  --shadow-sm:  0 2px 8px rgba(0, 0, 0, 0.04);
  --shadow-md:  0 8px 32px rgba(0, 0, 0, 0.08);
  --shadow-lg:  0 16px 48px rgba(0, 0, 0, 0.10);

  /* ---- 字体层级 ---- */
  --text-caption:  20rpx;
  --text-body:     24rpx;
  --text-base:     28rpx;
  --text-subtitle: 32rpx;
  --text-title:    36rpx;
  --text-hero:     44rpx;

  /* ---- 动效 ---- */
  --ease-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  /* ---- 兼容别名（旧页面渐进迁移）---- */
  --bg: var(--color-bg);
  --text: var(--color-text);
  --text-main: var(--color-text);
  --text-secondary: var(--color-text-secondary);
  --text-tertiary: var(--color-text-tertiary);
  --primary: var(--color-primary);
  --primary-color: var(--color-primary);
  --danger: var(--color-danger);
  --success: var(--color-success);
  --border-color: var(--color-separator);
  --divider: var(--color-separator);
  --separator: var(--color-separator);
  --card-bg: var(--color-surface);
  --card-border: rgba(255, 255, 255, 0.55);
  --card-gap: var(--space-xl);
  --line-height-base: 1.6;

  /* 基础样式 */
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif;
  font-size: var(--text-base);
  color: var(--color-text);
  background-color: var(--color-bg);
  line-height: var(--line-height-base);
}

/* ========================================
   暗色模式（预埋，后续启用）
   ======================================== */
page.dark {
  --color-bg:              #000000;
  --color-surface:         rgba(30, 30, 32, 0.72);
  --color-surface-elevated: rgba(30, 30, 32, 0.88);
  --color-text:            #F5F5F7;
  --color-text-secondary:  #98989D;
  --color-text-tertiary:   #636366;
  --color-separator:       rgba(84, 84, 88, 0.28);
  --shadow-sm:  0 2px 8px rgba(0, 0, 0, 0.3);
  --shadow-md:  0 8px 32px rgba(0, 0, 0, 0.4);
  --shadow-lg:  0 16px 48px rgba(0, 0, 0, 0.5);
}

/* ========================================
   玻璃态体系
   ======================================== */

.glass {
  background: rgba(255, 255, 255, 0.45);
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  border: 0.5px solid rgba(255, 255, 255, 0.65);
  box-shadow: var(--shadow-sm), inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

.glass-emphasized {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(60px) saturate(200%);
  -webkit-backdrop-filter: blur(60px) saturate(200%);
  border: 0.5px solid rgba(255, 255, 255, 0.8);
  box-shadow: var(--shadow-md), inset 0 1px 0 rgba(255, 255, 255, 0.7);
}

.glass-active {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.58) 100%);
  backdrop-filter: blur(60px) saturate(220%);
  -webkit-backdrop-filter: blur(60px) saturate(220%);
  border: 0.5px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 4px 20px rgba(0, 122, 255, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.7);
}

.glass-dark {
  background: rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(30px) saturate(150%);
  -webkit-backdrop-filter: blur(30px) saturate(150%);
  border: 0.5px solid rgba(255, 255, 255, 0.4);
}

/* ========================================
   通用工具类
   ======================================== */

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.text-ellipsis-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
}

.text-ellipsis-3 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  text-overflow: ellipsis;
}

.flex-row { display: flex; flex-direction: row; }
.flex-col { display: flex; flex-direction: column; }
.flex-center { display: flex; align-items: center; justify-content: center; }
.flex-between { display: flex; align-items: center; justify-content: space-between; }
.flex-1 { flex: 1; }

.safe-area-bottom {
  height: env(safe-area-inset-bottom);
  min-height: 20rpx;
}

/* ========================================
   交互
   ======================================== */

.hover-scale {
  transition: transform 0.25s var(--ease-out);
}

.hover-scale:active {
  transform: scale(0.97);
}

/* 按钮最小触控区域 */
button, .nav-btn, .menu-item, .tab-item, .action-btn, .download-btn {
  min-width: 88rpx;
  min-height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ========================================
   iOS 风格按钮
   ======================================== */

.btn-ios {
  padding: var(--space-sm) var(--space-xl);
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: #fff;
  font-size: var(--text-base);
  font-weight: 500;
  text-align: center;
  transition: all 0.2s var(--ease-out);
}

.btn-ios:active {
  opacity: 0.85;
  transform: scale(0.98);
}

.btn-ios-secondary {
  background: rgba(0, 122, 255, 0.12);
  color: var(--color-primary);
}

.input-ios {
  padding: 20rpx var(--space-lg);
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.6);
  font-size: var(--text-base);
  color: var(--color-text);
}

.input-ios::placeholder {
  color: var(--color-text-tertiary);
}

/* ========================================
   全局文本
   ======================================== */
text, view, input, button, textarea {
  font-size: var(--text-base);
  line-height: var(--line-height-base);
}

/* ========================================
   公共空状态
   ======================================== */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-2xl) var(--space-xl);
}

.empty-state-icon {
  width: 96rpx;
  height: 96rpx;
  margin-bottom: var(--space-lg);
  opacity: 0.3;
}

.empty-state-text {
  font-size: var(--text-body);
  color: var(--color-text-tertiary);
}

/* ========================================
   公共分隔线
   ======================================== */
.separator {
  height: 0.5px;
  background: var(--color-separator);
}
```

- [ ] **Step 2: Verify no syntax errors**

Run: Open project in WeChat DevTools, confirm no compilation errors.

- [ ] **Step 3: Commit**

```bash
git add app.wxss
git commit -m "refactor: rebuild design token system with full variable coverage
- Add complete color/radius/spacing/shadow/type scale tokens
- Add backward-compatible aliases for existing variable names
- Add dark mode preset tokens
- Normalize glass class definitions
- Add empty-state utility class"
```

---

### Task 2: Extend Icon Component with SVG Icons

**Files:**
- Modify: `components/icon/icon.js`
- Modify: `components/icon/icon.wxml`
- Modify: `components/icon/icon.wxss`

- [ ] **Step 1: Rewrite icon.js with SVG path map**

```js
// components/icon/icon.js
const ICONS = {
  back: 'M15 18l-6-6 6-6',
  close: 'M18 6L6 18M6 6l12 12',
  search: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
  folder: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z',
  'folder-add': 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z M12 11v6m-3-3h6',
  trash: 'M4 6h16M6 6v12a2 2 0 002 2h8a2 2 0 002-2V6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2M10 11v6M14 11v6',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z',
  plus: 'M12 5v14m-7-7h14',
  more: 'M12 5v.01M12 12v.01M12 19v.01',
  ai: 'M9.663 17h4.674M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  document: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M4 8h16 M8 2v4 M16 2v4',
  mistake: 'M18.36 5.64a9 9 0 11-12.72 0M12 8v4m0 4h.01',
  note: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  download: 'M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2 M7 11l5 5 5-5 M12 4v12',
  'arrow-right': 'M9 18l6-6-6-6',
  check: 'M5 13l4 4L19 7',
  restore: 'M3 10h7M3 10V3M3 10l3.54-3.54A9 9 0 1121 12',
  resources: 'M4 19.5A2.5 2.5 0 016.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z',
}

Component({
  properties: {
    name: { type: String, value: 'document' },
    size: { type: Number, value: 24 },
    color: { type: String, value: 'currentColor' },
    className: { type: String, value: '' },
  },
  data: { path: '' },
  observers: {
    'name': function (name) {
      this.setData({ path: ICONS[name] || ICONS['document'] })
    }
  },
  attached() {
    this.setData({ path: ICONS[this.data.name] || ICONS['document'] })
  }
})
```

- [ ] **Step 2: Rewrite icon.wxml with dynamic path**

```xml
<view class="icon-wrap {{className}}" style="width: {{size}}rpx; height: {{size}}rpx;">
  <svg viewBox="0 0 24 24" fill="none" stroke="{{color}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="{{path}}"/>
  </svg>
</view>
```

- [ ] **Step 3: Update icon.wxss**

```css
.icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-wrap svg {
  width: 100%;
  height: 100%;
}
```

- [ ] **Step 4: Commit**

```bash
git add components/icon/
git commit -m "feat: extend icon component with 20+ SVG icons and name-based selection"
```

---

### Task 3: Create Topbar Component

**Files:**
- Create: `components/topbar/topbar.js`
- Create: `components/topbar/topbar.json`
- Create: `components/topbar/topbar.wxml`
- Create: `components/topbar/topbar.wxss`

- [ ] **Step 1: Create topbar.js**

```js
Component({
  properties: {
    title: { type: String, value: '' },
    showBack: { type: Boolean, value: true },
    backIcon: { type: String, value: 'back' },
    showAction: { type: Boolean, value: false },
    actionIcon: { type: String, value: 'plus' },
  },
  methods: {
    onBack() { this.triggerEvent('back') },
    onAction() { this.triggerEvent('action') }
  }
})
```

- [ ] **Step 2: Create topbar.json**

```json
{
  "component": true,
  "usingComponents": {
    "icon": "/components/icon/icon"
  }
}
```

- [ ] **Step 3: Create topbar.wxml**

```xml
<view class="topbar glass">
  <view class="tb-left">
    <view class="tb-btn" wx:if="{{showBack}}" bindtap="onBack">
      <icon name="{{backIcon}}" size="44" color="var(--color-primary)"/>
    </view>
  </view>
  <text class="tb-title">{{title}}</text>
  <view class="tb-right">
    <view class="tb-btn" wx:if="{{showAction}}" bindtap="onAction">
      <icon name="{{actionIcon}}" size="44" color="var(--color-primary)"/>
    </view>
  </view>
</view>
```

- [ ] **Step 4: Create topbar.wxss**

```css
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  padding: 0 var(--space-sm);
  border-bottom: 0.5px solid var(--color-separator);
  flex-shrink: 0;
}

.tb-left, .tb-right {
  width: 88rpx;
  display: flex;
  align-items: center;
}

.tb-right {
  justify-content: flex-end;
}

.tb-title {
  flex: 1;
  text-align: center;
  font-size: var(--text-subtitle);
  font-weight: 600;
  color: var(--color-text);
}

.tb-btn {
  width: 60rpx;
  height: 60rpx;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.tb-btn:active {
  background: rgba(0, 0, 0, 0.04);
}
```

- [ ] **Step 5: Commit**

```bash
git add components/topbar/
git commit -m "feat: add reusable topbar component with glass styling"
```

---

### Task 4: Create BottomSheet Component

**Files:**
- Create: `components/bottom-sheet/bottom-sheet.js`
- Create: `components/bottom-sheet/bottom-sheet.json`
- Create: `components/bottom-sheet/bottom-sheet.wxml`
- Create: `components/bottom-sheet/bottom-sheet.wxss`

- [ ] **Step 1: Create bottom-sheet.js**

```js
Component({
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: '' },
    showCancel: { type: Boolean, value: true },
  },
  methods: {
    onMaskTap() { this.triggerEvent('close') },
    onCancel() { this.triggerEvent('close') },
    stopPropagation() {},
  }
})
```

- [ ] **Step 2: Create bottom-sheet.json**

```json
{
  "component": true,
  "usingComponents": {}
}
```

- [ ] **Step 3: Create bottom-sheet.wxml**

```xml
<view class="bs-mask {{visible ? 'show' : ''}}" bindtap="onMaskTap">
  <view class="bs-panel glass-emphasized {{visible ? 'show' : ''}}" catchtap="stopPropagation">
    <view class="bs-handle"></view>
    <text class="bs-title" wx:if="{{title}}">{{title}}</text>
    <slot></slot>
    <view class="bs-cancel" wx:if="{{showCancel}}" bindtap="onCancel">取消</view>
  </view>
</view>
```

- [ ] **Step 4: Create bottom-sheet.wxss**

```css
.bs-mask {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 300;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s var(--ease-out);
}

.bs-mask.show {
  opacity: 1;
  visibility: visible;
}

.bs-panel {
  width: 100%;
  max-width: 640rpx;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: var(--space-lg) var(--space-xl);
  transform: translateY(100%);
  transition: transform 0.3s var(--ease-out);
}

.bs-panel.show {
  transform: translateY(0);
}

.bs-handle {
  width: 64rpx;
  height: 6rpx;
  background: var(--color-text-tertiary);
  border-radius: 3rpx;
  margin: 0 auto var(--space-md);
  opacity: 0.4;
}

.bs-title {
  font-size: var(--text-subtitle);
  font-weight: 700;
  color: var(--color-text);
  display: block;
  text-align: center;
  margin-bottom: var(--space-lg);
}

.bs-cancel {
  padding: var(--space-lg) 0;
  text-align: center;
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  margin-top: var(--space-sm);
  border-top: 0.5px solid var(--color-separator);
}

.bs-cancel:active {
  opacity: 0.6;
}
```

- [ ] **Step 5: Commit**

```bash
git add components/bottom-sheet/
git commit -m "feat: add bottom-sheet component with slide-up animation"
```

---

### Task 5: Polish Index Page — Sidebar

**Files:**
- Modify: `pages/index/index.wxml` (sidebar section)
- Modify: `pages/index/index.wxss` (sidebar styles)

- [ ] **Step 1: Replace sidebar styles with glass-emphasized tokens**

Replace the `.sidebar` rule and all `.sb-*` rules in `pages/index/index.wxss`:

```css
/* ==================== 侧边栏 ==================== */
.sidebar {
  width: 280rpx;
  height: calc(100vh - 24rpx);
  position: fixed;
  left: 12rpx;
  top: 12rpx;
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-xl);
  padding: calc(env(safe-area-inset-top) + 40rpx) 20rpx var(--space-xl);
  z-index: 100;
  transition: box-shadow 0.3s var(--ease-out);
}

/* 用户区域 */
.sb-user {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28rpx 0 28rpx;
}

.sb-avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.04);
  margin-bottom: 10rpx;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.sb-name {
  font-size: var(--text-caption);
  font-weight: 600;
  color: var(--color-text);
}

/* 菜单 */
.sb-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.sb-item {
  display: flex;
  align-items: center;
  padding: var(--space-md) 12rpx;
  border-radius: var(--radius-sm);
  gap: 10rpx;
  transition: background 0.2s var(--ease-out);
}

.sb-item.active {
  background: rgba(0, 122, 255, 0.08);
}

.sb-item:active {
  background: rgba(0, 0, 0, 0.04);
}

.sb-icon {
  width: 32rpx;
  height: 32rpx;
  flex-shrink: 0;
}

.sb-text {
  flex: 1;
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--color-text);
}

.sb-item.active .sb-text {
  color: var(--color-primary);
}

.sb-badge {
  font-size: 18rpx;
  font-weight: 600;
  color: #fff;
  background: var(--color-primary);
  min-width: 28rpx;
  height: 28rpx;
  line-height: 28rpx;
  text-align: center;
  border-radius: 14rpx;
  padding: 0 6rpx;
}

.sb-badge.trash {
  background: var(--color-text-tertiary);
}

.sb-arrow {
  font-size: var(--text-caption);
  color: var(--color-text-tertiary);
  transition: transform 0.2s var(--ease-out);
}

.sb-arrow.on {
  transform: rotate(90deg);
}

/* 子菜单 */
.sb-group {
  display: flex;
  flex-direction: column;
}

.sb-sub {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.25s var(--ease-out);
  margin-left: 8rpx;
}

.sb-sub.open {
  max-height: 400rpx;
}

.sb-sub-item {
  display: flex;
  align-items: center;
  padding: 12rpx 10rpx;
  gap: var(--space-sm);
  border-radius: var(--radius-sm);
}

.sb-sub-item:active {
  background: rgba(0, 0, 0, 0.03);
}

.sb-sub-item.add .sb-sub-text {
  color: var(--color-primary);
  font-weight: 500;
}

.sb-sub-icon {
  width: 24rpx;
  height: 24rpx;
}

.sb-sub-text {
  font-size: var(--text-caption);
  color: var(--color-text-secondary);
}

/* 底部 */
.sb-footer {
  display: flex;
  justify-content: center;
  gap: var(--space-md);
  padding-top: var(--space-2xl);
  border-top: 0.5px solid var(--color-separator);
}

.sb-f-item {
  width: 80rpx;
  height: 80rpx;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sb-f-item:active {
  background: rgba(0, 122, 255, 0.06);
}

.sb-f-icon {
  width: 48rpx;
  height: 48rpx;
}
```

- [ ] **Step 2: Add glass-emphasized class to sidebar in index.wxml**

Change line 4 from:
```xml
<view class="sidebar">
```
to:
```xml
<view class="sidebar glass-emphasized">
```

- [ ] **Step 3: Commit**

```bash
git add pages/index/index.wxss pages/index/index.wxml
git commit -m "refactor: polish index sidebar with glass-emphasized and token variables"
```

---

### Task 6: Polish Index Page — Main Area & Lists

**Files:**
- Modify: `pages/index/index.wxss` (main area, list, toolbar styles)
- Modify: `pages/index/index.wxml` (list rows, cards)

- [ ] **Step 1: Replace main area, toolbar, and list styles with tokens**

Replace remaining styles in `pages/index/index.wxss` (from `.main-area` to end, excluding sidebar section already done):

```css
/* ==================== 主内容区 ==================== */
.main-area {
  flex: 1;
  margin-left: 308rpx;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--color-bg);
  transition: margin-right 0.3s var(--ease-out);
  padding-top: env(safe-area-inset-top);
}

.main-area.ai-open {
  margin-right: 360rpx;
}

/* ==================== 文档工具栏 ==================== */
.doc-toolbar {
  display: flex;
  align-items: center;
  height: 76rpx;
  padding: 0 var(--space-lg);
  gap: 6rpx;
  border-bottom: 0.5px solid var(--color-separator);
  flex-shrink: 0;
}

.dt-left, .dt-right {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  flex-shrink: 0;
}

.dt-btn {
  width: 52rpx;
  height: 52rpx;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.dt-btn:active {
  background: rgba(0, 0, 0, 0.04);
}

.dt-icon {
  font-size: var(--text-body);
  color: var(--color-text);
  font-weight: 500;
}

.dt-icon-img {
  width: 28rpx;
  height: 28rpx;
}

.dt-div {
  width: 1rpx;
  height: 28rpx;
  background: var(--color-separator);
  margin: 0 6rpx;
}

.dt-tabs {
  flex: 1;
  height: 56rpx;
  min-width: 0;
}

.dt-tabs-inner {
  display: flex;
  height: 56rpx;
  align-items: center;
  gap: var(--space-xs);
}

.dt-tab {
  display: flex;
  align-items: center;
  padding: 0 12rpx;
  height: 44rpx;
  border-radius: var(--radius-sm);
  gap: var(--space-xs);
  background: rgba(0, 0, 0, 0.02);
  flex-shrink: 0;
}

.dt-tab.on {
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.dt-tab-text {
  font-size: 21rpx;
  color: var(--color-text);
  max-width: 100rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dt-tab.on .dt-tab-text {
  color: var(--color-primary);
  font-weight: 500;
}

.dt-tab-close {
  width: 24rpx;
  height: 24rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16rpx;
  color: var(--color-text-tertiary);
}

.dt-tab-close:active {
  color: var(--color-danger);
}

/* ==================== 文档内容 ==================== */
.doc-body {
  flex: 1;
  position: relative;
}

.doc-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 10;
  pointer-events: auto;
}

.doc-content {
  padding: var(--space-2xl) 56rpx 80rpx;
  max-width: 900rpx;
}

.doc-date-row {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: 40rpx;
}

.doc-date {
  font-size: var(--text-caption);
  color: var(--color-text-tertiary);
}

.doc-type-tag {
  font-size: var(--text-caption);
  padding: var(--space-xs) 12rpx;
  border-radius: 6rpx;
  background: rgba(0, 122, 255, 0.08);
  color: var(--color-primary);
}

.doc-type-tag.mistakes {
  background: rgba(255, 59, 48, 0.08);
  color: var(--color-danger);
}

.doc-section {
  margin-bottom: var(--space-2xl);
}

.doc-section-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-md);
  padding: var(--space-sm) 0;
  border-bottom: 1rpx solid rgba(0, 0, 0, 0.04);
}

.doc-section-body {
  font-size: var(--text-base);
  color: var(--color-text);
  line-height: 1.85;
}

.doc-mistake, .doc-correct {
  margin-top: var(--space-lg);
  padding: var(--space-lg) 28rpx;
  border-radius: var(--radius-md);
  background: rgba(255, 59, 48, 0.04);
  border-left: 3rpx solid var(--color-danger);
}

.doc-correct {
  background: rgba(52, 199, 89, 0.04);
  border-left: 3rpx solid var(--color-success);
}

.doc-box-label {
  font-size: var(--text-caption);
  font-weight: 600;
  margin-bottom: 10rpx;
}

.doc-box-label.danger { color: var(--color-danger); }
.doc-box-label.success { color: var(--color-success); }

.doc-box-text {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
  line-height: 1.7;
}

/* ==================== 列表模式通用 ==================== */
.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 88rpx;
  padding: 20rpx var(--space-2xl);
  flex-shrink: 0;
  border-bottom: 0.5px solid var(--color-separator);
}

.list-title {
  font-size: var(--text-subtitle);
  font-weight: 700;
  color: var(--color-text);
}

.list-new-btn {
  display: flex;
  align-items: center;
  gap: 6rpx;
  padding: 12rpx 20rpx;
  border-radius: var(--radius-md);
  background: rgba(0, 122, 255, 0.08);
}

.list-new-btn:active {
  background: rgba(0, 122, 255, 0.12);
}

.list-new-icon {
  font-size: var(--text-base);
  color: var(--color-primary);
  font-weight: 400;
}

.list-new-text {
  font-size: var(--text-body);
  color: var(--color-primary);
  font-weight: 500;
}

.list-body {
  flex: 1;
}

/* 列表行 */
.list-rows {
  padding: var(--space-md) var(--space-2xl) 0;
}

.list-row {
  display: flex;
  align-items: center;
  padding: 28rpx 0;
  gap: var(--space-md);
  border-bottom: 0.5px solid var(--color-separator);
}

.list-row:active {
  background: rgba(0, 0, 0, 0.015);
  margin: 0 calc(-1 * var(--space-2xl));
  padding-left: var(--space-2xl);
  padding-right: var(--space-2xl);
}

.list-row-icon {
  width: 36rpx;
  height: 36rpx;
  opacity: 0.6;
  flex-shrink: 0;
}

.list-row-info {
  flex: 1;
  min-width: 0;
}

.list-row-title {
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--color-text);
  display: block;
  margin-bottom: var(--space-xs);
}

.list-row-desc {
  font-size: var(--text-caption);
  color: var(--color-text-tertiary);
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.list-row-date {
  font-size: var(--text-caption);
  color: var(--color-text-tertiary);
  flex-shrink: 0;
}

.list-row-arrow {
  font-size: var(--text-body);
  color: var(--color-text-tertiary);
  flex-shrink: 0;
}

.list-act {
  font-size: 23rpx;
  font-weight: 500;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-sm);
}

.list-act.restore {
  color: var(--color-primary);
  background: rgba(0, 122, 255, 0.08);
}

.list-act.delete {
  color: var(--color-danger);
  background: rgba(255, 59, 48, 0.08);
}

.list-act:active {
  opacity: 0.7;
}

/* ==================== 资料中心 ==================== */
.res-cats {
  width: 100%;
  white-space: nowrap;
  padding: var(--space-lg) var(--space-2xl);
}

.res-cat {
  display: inline-block;
  padding: 12rpx var(--space-lg);
  border-radius: var(--radius-lg);
  font-size: 23rpx;
  color: var(--color-text-secondary);
  margin-right: 10rpx;
  flex-shrink: 0;
}

.res-cat.on {
  background: var(--color-primary);
  color: #fff;
}

.res-items {
  padding: 0 var(--space-2xl);
}

.res-year {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-text);
  display: block;
  padding: 20rpx 0 var(--space-sm);
}

.res-action {
  flex-shrink: 0;
  padding: 10rpx 20rpx;
  border-radius: var(--radius-md);
  font-size: var(--text-caption);
  font-weight: 500;
  color: var(--color-primary);
  background: rgba(0, 122, 255, 0.08);
}

.res-action.done {
  color: var(--color-text-secondary);
  background: rgba(0, 0, 0, 0.03);
}

.res-action:active {
  opacity: 0.7;
}

/* ==================== 文件夹 ==================== */
.folder-area {
  padding: var(--space-xl) var(--space-2xl);
}

.folder-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
}

.folder-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-xl) var(--space-md) var(--space-lg);
  border-radius: var(--radius-lg);
  transition: transform 0.2s var(--ease-out);
}

.folder-tile:active {
  transform: scale(0.97);
}

.folder-tile-icon {
  width: 56rpx;
  height: 56rpx;
  margin-bottom: var(--radius-md);
}

.folder-tile-name {
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--color-text);
  margin-bottom: var(--space-xs);
  text-align: center;
}

.folder-tile-count {
  font-size: var(--text-caption);
  color: var(--color-text-tertiary);
}

.folder-breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) 0 20rpx;
}

.fb-crumb {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
}

.fb-crumb.on {
  color: var(--color-text);
  font-weight: 600;
}

.fb-sep {
  font-size: var(--text-body);
  color: var(--color-text-tertiary);
}

/* ==================== 废纸篓 ==================== */
.trash-clear-bar {
  padding: 20rpx var(--space-2xl);
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  border-top: 0.5px solid var(--color-separator);
}

.clear-all-btn {
  padding: 18rpx;
  border-radius: var(--radius-md);
  text-align: center;
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--color-danger);
  background: rgba(255, 59, 48, 0.06);
}

.clear-all-btn:active {
  background: rgba(255, 59, 48, 0.12);
}

/* ==================== AI 面板 ==================== */
.ai-panel {
  position: fixed;
  right: -370rpx;
  top: 0;
  width: 360rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(50px) saturate(200%);
  -webkit-backdrop-filter: blur(50px) saturate(200%);
  border-left: 0.5px solid var(--color-separator);
  z-index: 90;
  transition: right 0.3s var(--ease-out);
  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.08);
}

.ai-panel.open {
  right: 0;
}

.ai-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx var(--space-lg);
  border-bottom: 0.5px solid var(--color-separator);
  flex-shrink: 0;
}

.ai-title {
  font-size: var(--text-body);
  font-weight: 600;
  color: var(--color-text);
}

.ai-close {
  width: 44rpx;
  height: 44rpx;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-body);
  color: var(--color-text-secondary);
}

.ai-close:active {
  background: rgba(0, 0, 0, 0.04);
}

.ai-body {
  flex: 1;
  padding: 20rpx;
}

.ai-msg {
  margin-bottom: 20rpx;
}

.ai-msg-text {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.ai-quick {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.ai-quick-btn {
  padding: var(--space-md) 20rpx;
  border-radius: var(--radius-md);
  font-size: var(--text-body);
  color: var(--color-text);
  background: rgba(0, 0, 0, 0.02);
}

.ai-quick-btn:active {
  background: rgba(0, 122, 255, 0.08);
  color: var(--color-primary);
}

.ai-input-wrap {
  display: flex;
  align-items: center;
  padding: var(--space-md) 20rpx;
  gap: 10rpx;
  border-top: 0.5px solid var(--color-separator);
  background: var(--color-surface);
}

.ai-input {
  flex: 1;
  padding: var(--radius-md) var(--space-md);
  border-radius: var(--radius-md);
  font-size: var(--text-body);
  color: var(--color-text);
  background: rgba(0, 0, 0, 0.03);
}

.ai-send {
  padding: var(--radius-md) 20rpx;
  border-radius: var(--radius-md);
  font-size: var(--text-body);
  font-weight: 500;
  color: #fff;
  background: var(--color-primary);
}

.ai-send:active {
  opacity: 0.85;
}

/* ==================== 新建弹窗 ==================== */
.add-modal {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 300;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s var(--ease-out);
}

.add-modal.show {
  opacity: 1;
  visibility: visible;
}

.add-panel {
  width: 100%;
  max-width: 640rpx;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: 36rpx var(--space-xl);
  transform: translateY(100%);
  transition: transform 0.3s var(--ease-out);
}

.add-modal.show .add-panel {
  transform: translateY(0);
}

.add-panel-title {
  font-size: var(--text-subtitle);
  font-weight: 700;
  color: var(--color-text);
  display: block;
  text-align: center;
  margin-bottom: 28rpx;
}

.add-panel-subtitle {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
  display: block;
  text-align: center;
  margin-bottom: 20rpx;
}

.add-types {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.add-type {
  display: flex;
  align-items: center;
  padding: 22rpx var(--space-lg);
  border-radius: var(--radius-md);
  gap: var(--space-md);
}

.add-type:active {
  background: rgba(0, 122, 255, 0.06);
}

.add-type-icon {
  font-size: var(--text-subtitle);
}

.add-type-label {
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--color-text);
}

.add-folders {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.add-folder-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-radius: var(--radius-md);
  gap: var(--radius-md);
}

.add-folder-item:active {
  background: rgba(0, 122, 255, 0.06);
}

.add-folder-item.new {
  border-top: 0.5px solid var(--color-separator);
  margin-top: var(--space-xs);
  padding-top: var(--space-lg);
}

.add-folder-icon {
  width: var(--space-xl);
  height: var(--space-xl);
}

.add-folder-name {
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--color-text);
}

.add-folder-item.new .add-folder-name {
  color: var(--color-primary);
}

.add-cancel {
  padding: var(--space-lg);
  text-align: center;
  font-size: var(--text-body);
  color: var(--color-text-secondary);
  margin-top: 12rpx;
  border-top: 0.5px solid var(--color-separator);
}

.add-cancel:active {
  opacity: 0.6;
}

/* ==================== Inline Sidebar ==================== */
.sb-back {
  display: flex;
  align-items: center;
  padding: 0 8rpx 20rpx;
  gap: 6rpx;
}

.sb-back:active {
  opacity: 0.6;
}

.sb-back-icon {
  width: var(--space-xl);
  height: var(--space-xl);
}

.sb-back-text {
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--color-primary);
}

.sb-inline-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2rpx;
}

.sb-inline-title {
  font-size: var(--text-caption);
  font-weight: 600;
  color: var(--color-text-tertiary);
  padding: var(--space-sm) 8rpx 12rpx;
  text-transform: uppercase;
  letter-spacing: 1rpx;
}

.sb-inline-item {
  display: flex;
  align-items: center;
  padding: var(--radius-md) 10rpx;
  border-radius: var(--radius-sm);
  gap: var(--space-sm);
}

.sb-inline-item.on {
  background: rgba(0, 122, 255, 0.06);
}

.sb-inline-item:active {
  background: rgba(0, 0, 0, 0.03);
}

.sb-inline-text {
  flex: 1;
  font-size: 23rpx;
  color: var(--color-text);
}

.sb-inline-text.on {
  color: var(--color-primary);
  font-weight: 500;
}

.sb-inline-user {
  display: flex;
  align-items: center;
  padding: var(--space-md) 10rpx;
  gap: 12rpx;
}

.sb-inline-avatar {
  width: 52rpx;
  height: 52rpx;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.04);
}

.sb-inline-name {
  font-size: var(--text-body);
  font-weight: 600;
  color: var(--color-text);
}

/* ==================== 响应式 ==================== */
@media screen and (min-width: 768rpx) {
  .sidebar { width: 280rpx; left: 12rpx; top: 12rpx; border-radius: var(--radius-xl); }
  .main-area { margin-left: 308rpx; }
  .folder-grid { grid-template-columns: repeat(5, 1fr); }
  .doc-content { padding: 56rpx 80rpx 100rpx; }
  .list-header { padding: 20rpx 56rpx; }
  .list-rows { padding: var(--space-md) 56rpx 0; }
  .res-cats { padding: var(--space-lg) 56rpx; }
  .res-items { padding: 0 56rpx; }
  .folder-area { padding: 36rpx 56rpx; }
}

@media screen and (max-width: 500rpx) {
  .sidebar {
    width: 220rpx;
    left: 10rpx;
    top: 10rpx;
    height: calc(100vh - 20rpx);
    border-radius: var(--radius-lg);
    padding: calc(env(safe-area-inset-top) + 32rpx) 14rpx var(--space-lg);
  }
  .sb-user { padding: var(--space-md) 0; }
  .sb-avatar { width: 52rpx; height: 52rpx; }
  .sb-name { font-size: var(--text-caption); }
  .sb-icon { width: 28rpx; height: 28rpx; }
  .sb-text { font-size: var(--text-caption); }

  .main-area { margin-left: 242rpx; }
  .main-area.ai-open { margin-right: 280rpx; }
  .ai-panel { width: 280rpx; right: -290rpx; }

  .list-header { padding: var(--space-md) 28rpx; }
  .list-rows { padding: 12rpx 28rpx 0; }
  .list-row:active { margin: 0 -28rpx; padding-left: 28rpx; padding-right: 28rpx; }
  .doc-content { padding: var(--space-xl) 28rpx 60rpx; }
  .folder-grid { grid-template-columns: repeat(3, 1fr); gap: 12rpx; }
  .folder-area { padding: var(--space-lg) 28rpx; }
  .res-cats { padding: var(--space-md) 28rpx; }
  .res-items { padding: 0 28rpx; }
  .trash-clear-bar { padding: var(--space-md) 28rpx; padding-bottom: calc(16rpx + env(safe-area-inset-bottom)); }
}
```

- [ ] **Step 2: Apply glass classes to folder tiles and list headers in index.wxml**

In `pages/index/index.wxml`:
- line 112: Change `<view class="list-header">` to `<view class="list-header glass">`
- line 239: Change `<view class="folder-tile" ...>` to `<view class="folder-tile glass" ...>`
- line 308: Change `<view class="add-panel" ...>` to `<view class="add-panel glass-emphasized" ...>`

- [ ] **Step 3: Replace emoji in toolbar with icon component in index.wxml**

In `pages/index/index.wxml`, lines 119-150, replace emoji-based toolbar buttons:

```xml
<view class="dt-btn" bindtap="onToggleAIPanel">
  <icon name="ai" size="40" color="var(--color-text)"/>
</view>
<view class="dt-div"></view>
<view class="dt-btn" bindtap="onBackToList">
  <icon name="back" size="40" color="var(--color-text)"/>
</view>
```

And replace the formatting button emojis (B/I/U/🖼/✍/↩/↪/⋯) with text-styled spans (keeping B/I/U as text since they're typographic, replacing image/handwrite/undo/redo/more with icons).

- [ ] **Step 4: Commit**

```bash
git add pages/index/
git commit -m "refactor: polish index main area with tokens, glass classes, and icon replacements"
```

---

### Task 7: Polish Editor, Profile, Settings, Resources, Folder Pages

**Files:**
- Modify: `pages/editor/editor.wxss`
- Modify: `pages/profile/profile.wxss`
- Modify: `pages/settings/settings.wxss`
- Modify: `pages/resources/resources.wxss`
- Modify: `pages/folder/folder.wxss`
- Modify: `pages/editor/editor.wxml` (topbar only)
- Modify: `pages/profile/profile.wxml` (topbar only)
- Modify: `pages/settings/settings.wxml` (topbar only)
- Modify: `pages/resources/resources.wxml` (topbar only)
- Modify: `pages/folder/folder.wxml` (topbar only)
- Modify: `pages/editor/editor.json`
- Modify: `pages/profile/profile.json`
- Modify: `pages/settings/settings.json`
- Modify: `pages/resources/resources.json`
- Modify: `pages/folder/folder.json`

- [ ] **Step 1: Register topbar and icon components in each page's .json**

For each of: `editor.json`, `profile.json`, `settings.json`, `resources.json`, `folder.json`, ensure:
```json
{
  "usingComponents": {
    "topbar": "/components/topbar/topbar",
    "icon": "/components/icon/icon"
  }
}
```

Check existing content and merge. For `editor.json` which may not have `usingComponents`, add it.

- [ ] **Step 2: Replace topbar markup in each page's .wxml**

**editor.wxml** — replace lines 4-12:
```xml
<topbar title="{{noteTitle || '新建'}}" showBack="{{true}}" showAction="{{true}}" actionIcon="check" bindback="onBack" bindaction="onSave"/>
```

**profile.wxml** — replace lines 3-9:
```xml
<topbar title="个人中心" showBack="{{true}}" showAction="{{false}}" bindback="onBack"/>
```

**settings.wxml** — replace lines 3-9:
```xml
<topbar title="设置" showBack="{{true}}" showAction="{{false}}" bindback="onBack"/>
```

**resources.wxml** — replace lines 3-10:
```xml
<topbar title="资料中心" showBack="{{true}}" showAction="{{false}}" bindback="onBack"/>
```

**folder.wxml** — replace lines 4-12:
```xml
<topbar title="{{folderName}}" showBack="{{true}}" showAction="{{true}}" actionIcon="plus" bindback="onBack" bindaction="onShowAddMenu"/>
```

- [ ] **Step 3: Rewrite each page's .wxss with token variables**

**editor.wxss** — rewrite all styles using token variables:

```css
.editor-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg);
}

.edit-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.title-area {
  padding: var(--space-xl) 40rpx var(--space-lg);
}

.title-input {
  font-size: var(--text-hero);
  font-weight: 700;
  color: var(--color-text);
  width: 100%;
}

.title-input::placeholder {
  color: var(--color-text-tertiary);
}

.title-footer {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-top: var(--space-md);
}

.type-tag {
  font-size: var(--text-caption);
  padding: 6rpx var(--space-md);
  border-radius: var(--radius-md);
  background: rgba(0, 122, 255, 0.08);
  color: var(--color-primary);
}

.type-tag.mistakes {
  background: rgba(255, 59, 48, 0.08);
  color: var(--color-danger);
}

.edit-date {
  font-size: var(--text-caption);
  color: var(--color-text-tertiary);
}

.edit-body {
  flex: 1;
  padding: 0 40rpx;
}

.rich-editor {
  min-height: 400rpx;
  font-size: var(--text-base);
  color: var(--color-text);
  line-height: 1.8;
  padding: 0;
}
```

**profile.wxss** — rewrite all styles using token variables:

```css
.prof-container {
  min-height: 100vh;
  background: var(--color-bg);
}

.prof-body {
  padding: var(--space-lg);
}

.prof-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-2xl);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-lg);
}

.prof-avatar {
  width: 132rpx;
  height: 132rpx;
  border-radius: 50%;
  margin-bottom: 20rpx;
  background: rgba(0, 0, 0, 0.04);
  box-shadow: 0 0 0 4rpx rgba(0, 122, 255, 0.12);
}

.prof-name {
  font-size: var(--text-subtitle);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-sm);
}

.prof-desc {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
}

.stats-row {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: var(--space-xl);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-lg);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-num {
  font-size: var(--text-hero);
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), #5856D6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label {
  font-size: var(--text-caption);
  color: var(--color-text-secondary);
  margin-top: 6rpx;
}

.stat-div {
  width: 1rpx;
  height: 50rpx;
  background: var(--color-separator);
}

.menu-card {
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-md);
  overflow: hidden;
}

.m-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) 20rpx;
  gap: var(--space-md);
}

.m-item:active { background: rgba(0, 0, 0, 0.02); }
.m-text { font-size: var(--text-base); color: var(--color-text); }
.m-arrow { font-size: var(--text-base); color: var(--color-text-tertiary); }
.m-div { height: 0.5px; background: var(--color-separator); margin-left: 20rpx; }
```

**settings.wxss** — rewrite all styles:

```css
.set-container {
  min-height: 100vh;
  background: var(--color-bg);
}

.set-body {
  padding: var(--space-lg);
}

.set-section-title {
  font-size: var(--text-caption);
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-left: var(--radius-sm);
  margin-bottom: 10rpx;
  display: block;
}

.set-card {
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: 20rpx;
}

.set-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) 20rpx;
}

.set-item:active { background: rgba(0, 0, 0, 0.02); }
.set-label { font-size: var(--text-base); color: var(--color-text); }
.set-value { font-size: var(--text-body); color: var(--color-text-tertiary); }
.set-value.sync { color: var(--color-success); }
.set-div { height: 0.5px; background: var(--color-separator); margin-left: 20rpx; }

.font-control {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.font-btn {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  background: rgba(0, 122, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-base);
  color: var(--color-primary);
}

.font-btn:active { background: rgba(0, 122, 255, 0.12); }
.font-text { font-size: var(--text-body); color: var(--color-text); min-width: 40rpx; text-align: center; }

.logout-area {
  margin-top: var(--space-xl);
}

.logout-btn {
  padding: var(--space-lg);
  border-radius: var(--radius-md);
  text-align: center;
  background: rgba(0, 0, 0, 0.04);
}

.logout-btn text {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.logout-btn:active { background: rgba(0, 0, 0, 0.08); }
```

**resources.wxss** — rewrite all styles:

```css
.res-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg);
}

.search-bar {
  margin: var(--space-md) var(--space-lg);
  padding: var(--space-md) 20rpx;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 12rpx;
  background: rgba(0, 0, 0, 0.03);
}

.search-input { flex: 1; font-size: var(--text-base); color: var(--color-text); }

.cat-scroll { white-space: nowrap; }
.cat-list {
  display: inline-flex;
  padding: 0 var(--space-lg) var(--space-md);
  gap: 12rpx;
}

.cat-item {
  padding: 12rpx var(--space-lg);
  border-radius: var(--radius-lg);
  font-size: var(--text-body);
  color: var(--color-text-secondary);
  flex-shrink: 0;
}

.cat-item.active {
  background: var(--color-primary);
  color: #fff;
}

.res-body {
  flex: 1;
  padding: 0 var(--space-lg);
}

.section-label {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
  display: block;
  padding: 20rpx 0 12rpx;
}

.res-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.res-card {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-radius: var(--radius-lg);
  gap: var(--space-md);
}

.res-card:active { transform: scale(0.98); }

.res-cover {
  width: 72rpx;
  height: 72rpx;
  border-radius: var(--radius-md);
  background: rgba(0, 122, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-subtitle);
}

.res-info { flex: 1; min-width: 0; }
.res-title { font-size: var(--text-body); font-weight: 500; color: var(--color-text); display: block; margin-bottom: var(--space-xs); }
.res-desc { font-size: var(--text-caption); color: var(--color-text-secondary); display: block; margin-bottom: var(--space-xs); }
.res-meta { font-size: var(--text-caption); color: var(--color-text-tertiary); }

.res-dl {
  padding: 12rpx var(--space-lg);
  border-radius: var(--radius-md);
  background: var(--color-primary);
  flex-shrink: 0;
}

.res-dl text { font-size: var(--text-caption); color: #fff; font-weight: 500; }
.res-dl:active { opacity: 0.8; }

.dl-modal {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 300;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s var(--ease-out);
}

.dl-modal.show { opacity: 1; visibility: visible; }

.dl-content {
  width: 480rpx;
  padding: var(--space-2xl);
  border-radius: var(--radius-lg);
  text-align: center;
}

.dl-title { font-size: var(--text-base); font-weight: 500; color: var(--color-text); display: block; margin-bottom: var(--space-lg); }
.dl-bar { height: 8rpx; background: rgba(0, 0, 0, 0.06); border-radius: 4rpx; overflow: hidden; margin-bottom: 12rpx; }
.dl-fill { height: 100%; background: var(--color-primary); border-radius: 4rpx; transition: width 0.3s ease; }
.dl-text { font-size: var(--text-body); color: var(--color-text-secondary); }
```

**folder.wxss** — rewrite all styles:

```css
.folder-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg);
}

.f-body {
  flex: 1;
  padding: var(--space-lg);
}

.section-label {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-md);
  display: block;
}

.f-section { margin-bottom: var(--space-xl); }

.folder-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
}

.folder-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28rpx var(--space-md);
  border-radius: var(--radius-lg);
}

.folder-card:active { transform: scale(0.97); }
.folder-img { width: 48rpx; height: 48rpx; margin-bottom: 12rpx; }
.folder-name { font-size: var(--text-body); font-weight: 500; color: var(--color-text); margin-bottom: var(--space-xs); }
.folder-count { font-size: var(--text-caption); color: var(--color-text-tertiary); }

.note-list { display: flex; flex-direction: column; gap: 2rpx; }

.note-row {
  display: flex;
  align-items: center;
  padding: var(--space-lg) 0;
  gap: var(--space-md);
  border-bottom: 0.5px solid var(--color-separator);
}

.note-row:last-child { border-bottom: none; }
.note-type-icon { width: 36rpx; height: 36rpx; }
.note-info { flex: 1; min-width: 0; }
.note-name { font-size: var(--text-body); color: var(--color-text); display: block; margin-bottom: var(--space-xs); }
.note-time { font-size: var(--text-caption); color: var(--color-text-tertiary); }
.note-arrow { font-size: var(--text-base); color: var(--color-text-tertiary); }

.add-modal {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 300;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s var(--ease-out);
}

.add-modal.show { opacity: 1; visibility: visible; }

.add-panel {
  width: 100%;
  max-width: 600rpx;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: var(--space-xl);
  transform: translateY(100%);
  transition: transform 0.3s var(--ease-out);
}

.add-modal.show .add-panel { transform: translateY(0); }

.panel-title { font-size: var(--text-subtitle); font-weight: 600; color: var(--color-text); display: block; text-align: center; margin-bottom: var(--space-lg); }
.panel-option {
  display: flex;
  align-items: center;
  padding: 20rpx var(--space-lg);
  border-radius: var(--radius-md);
  gap: var(--space-md);
}

.panel-option:active { background: rgba(0, 122, 255, 0.06); }
.po-icon { font-size: var(--text-subtitle); }
.po-text { font-size: var(--text-base); font-weight: 500; color: var(--color-text); }
.panel-cancel {
  padding: var(--space-lg);
  text-align: center;
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  margin-top: var(--space-sm);
  border-top: 0.5px solid var(--color-separator);
}

@media screen and (max-width: 500rpx) {
  .folder-grid { grid-template-columns: repeat(2, 1fr); }
}
```

- [ ] **Step 4: Apply glass classes in page wxmls**

In `profile.wxml`:
- line 13: change `<view class="prof-card">` → `<view class="prof-card glass">`
- line 20: change `<view class="stats-row">` → `<view class="stats-row glass">`
- line 38, 60: change `<view class="menu-card">` → `<view class="menu-card glass">`

In `settings.wxml`:
- line 15, 32, 47, 65, 79: change `<view class="set-card">` → `<view class="set-card glass">`

In `resources.wxml`:
- line 14: change `<view class="search-bar">` → `<view class="search-bar glass-dark">`
- line 32, 51: change `<view class="res-card" ...>` → `<view class="res-card glass" ...>`

In `folder.wxml`:
- line 19: change `<view class="folder-card" ...>` → `<view class="folder-card glass" ...>`
- line 52: change `<view class="add-panel" ...>` → `<view class="add-panel glass-emphasized" ...>`

- [ ] **Step 5: Commit**

```bash
git add pages/editor/ pages/profile/ pages/settings/ pages/resources/ pages/folder/
git commit -m "refactor: polish all pages with design tokens, glass classes, and topbar component"
```

---

### Task 8: Final Verification & Cleanup

**Files:**
- Check: All `.wxss` files use token variables
- Check: No duplicate topbar styles remain
- Check: Glass classes applied consistently

- [ ] **Step 1: Verify no legacy variable references**

Search for old variable names that should have been migrated:
```bash
git grep -n '--bg\b' -- '*.wxss'  # should find only alias definitions in app.wxss
git grep -n '--text\b' -- '*.wxss'  # same
```

- [ ] **Step 2: Open project in WeChat DevTools**

Open the project root in WeChat DevTools, navigate through all pages, verify no compilation errors and visual rendering is correct.

- [ ] **Step 3: Commit any remaining fixes**

```bash
git add -A
git commit -m "chore: final verification and cleanup for UI visual upgrade"
```
