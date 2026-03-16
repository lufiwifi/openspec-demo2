## Why

为了提升用户体验和夜间使用舒适度，需要为前端应用添加暗黑模式（Dark Mode）支持。现代操作系统和浏览器普遍支持暗黑模式偏好，应用应该能够响应并提供一致的深色主题体验。

## What Changes

- 添加 CSS 变量系统（支持 light/dark 主题）
- 实现主题上下文（React Context / Vue Provide）
- 创建主题切换组件（Toggle Switch）
- 监听系统主题偏好（prefers-color-scheme）
- 将用户主题偏好持久化到 localStorage
- 所有 UI 组件适配暗黑模式样式

## Capabilities

### New Capabilities
- `theme-system`: 主题系统，包含 CSS 变量、主题上下文、切换逻辑
- `dark-mode-ui`: 暗黑模式 UI 适配，所有组件的深色样式

### Modified Capabilities
- 无（纯前端 UI 功能，不涉及 API 变更）

## Impact

- 新增主题相关组件和样式文件
- 修改现有组件样式以使用 CSS 变量
- 无后端 API 变更
- 无数据库变更
