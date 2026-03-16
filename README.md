# OpenSpec Demo - 规范驱动开发示例

基于 [OpenSpec](https://github.com/Fission-AI/OpenSpec) 的规范驱动开发演示项目。

## 项目概述

本项目演示了 OpenSpec 的完整工作流，通过规范文档驱动代码实现：

```
opsx:propose → proposal.md → specs/ → design.md → tasks.md → opsx:apply → opsx:archive
```

## 示例功能

### 示例1: 用户认证系统 (已完成)
- JWT Token 认证
- bcrypt 密码加密
- 数据隔离（每个用户只能访问自己的数据）

### 示例2: 暗黑模式 (已完成)
- CSS 变量主题系统
- localStorage 持久化
- 系统偏好检测
- 平滑过渡动画

## 目录结构

```
openspec-demo2/
├── openspec/                          # OpenSpec 目录
│   ├── changes/                       # 进行中的变更
│   └── archive/                       # 已归档的变更
│       ├── 2026-03-16-add-user-auth/  # 示例1: 用户认证
│       │   ├── proposal.md
│       │   ├── specs/
│       │   ├── design.md
│       │   └── tasks.md
│       └── 2026-03-16-add-dark-mode/  # 示例2: 暗黑模式
│           ├── proposal.md
│           ├── specs/
│           ├── design.md
│           └── tasks.md
├── frontend/                          # 前端代码
│   ├── index.html
│   ├── styles/
│   ├── components/
│   └── context/
└── server/                            # 后端代码（示例1）
    └── ...
```

## 快速开始

### 查看暗黑模式演示

```bash
cd frontend
# 用浏览器打开 index.html
# 或使用 Python 简易服务器
python3 -m http.server 3000
# 访问 http://localhost:3000
```

### 暗黑模式特性

- ✅ 点击右上角 🌙/☀️ 切换主题
- ✅ 主题偏好自动保存到 localStorage
- ✅ 监听系统主题偏好变化
- ✅ 平滑的颜色过渡动画
- ✅ 无 FOUC (Flash of Unstyled Content)

## OpenSpec 工作流演示

### 1. 创建提案 (opsx:propose)

```bash
openspec new change "add-dark-mode"
```

创建 `openspec/changes/add-dark-mode/proposal.md`，说明为什么要做、做什么变更。

### 2. 定义规范 (specs/)

在 `specs/theme-system/spec.md` 和 `specs/dark-mode-ui/spec.md` 中定义具体的功能规范，使用 WHEN/THEN 格式描述场景。

### 3. 技术设计 (design.md)

记录技术决策：
- CSS Variables vs CSS-in-JS
- 如何防止 FOUC
- 文件组织结构

### 4. 任务清单 (tasks.md)

将开发分解为可执行的任务：
- Phase 1: CSS Variable System
- Phase 2: Theme Context
- Phase 3: Theme Toggle Component
- Phase 4: Component Theme Adaptation
- Phase 5: Testing & Polish

### 5. 实施 (opsx:apply)

根据任务清单逐步实现代码。

### 6. 归档 (opsx:archive)

功能完成后归档变更：
```bash
mv changes/add-dark-mode changes/archive/2026-03-16-add-dark-mode
```

## 技术栈

- **前端**: 原生 HTML/CSS/JavaScript
- **后端**: Go + Gin (示例1)
- **工具**: OpenSpec CLI

## 核心代码

### 主题管理器 (ThemeManager.js)

```javascript
// 获取系统偏好
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// 应用主题
document.documentElement.setAttribute('data-theme', theme);

// 持久化
localStorage.setItem('theme', theme);
```

### CSS 变量

```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #212529;
  --accent-primary: #0d6efd;
}

:root[data-theme="dark"] {
  --bg-primary: #1a1a2e;
  --text-primary: #e9ecef;
  --accent-primary: #4dabf7;
}
```

### FOUC 防止

在 `<head>` 中添加内联脚本，确保在页面渲染前应用主题：

```html
<script>
  (function() {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  })();
</script>
```

## 许可证

MIT
