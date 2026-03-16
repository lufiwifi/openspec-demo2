## Context

当前 Todo 前端应用使用静态 CSS 样式，所有颜色值都是硬编码的。需要引入一套主题系统来支持暗黑模式，同时保持代码的可维护性和扩展性。

## Goals / Non-Goals

**Goals:**
- 实现完整的暗黑模式切换功能
- 使用 CSS 变量确保主题切换的流畅性
- 尊重系统主题偏好
- 持久化用户选择
- 确保良好的可访问性（对比度、焦点状态）

**Non-Goals:**
- 支持超过两种主题（只有 light/dark）
- 允许用户自定义颜色
- 后端主题同步
- 按时间自动切换（如日出日落）

## Decisions

### 1. CSS Variables vs CSS-in-JS
**Decision**: 使用原生 CSS 变量（Custom Properties）
**Rationale**: 
- 更好的性能（无运行时开销）
- 可以在 DevTools 中实时调试
- 与框架无关（React/Vue/纯 HTML 都可用）
- 支持媒体查询和 JavaScript 操作

**Alternative**: CSS-in-JS (styled-components, emotion)
- 需要额外的库依赖
- 运行时开销较大
- 放弃，因为当前项目使用纯 CSS

### 2. 主题切换时机
**Decision**: 在 document.documentElement 上设置 data-theme 属性
**Rationale**:
- 可以通过 CSS 选择器 `:root[data-theme="dark"]` 覆盖变量
- 避免动态生成和注入样式表
- 与 localStorage 配合简单

### 3. 防止 FOUC (Flash of Unstyled Content)
**Decision**: 在 `<head>` 中添加内联脚本立即应用主题
**Rationale**:
- 确保在 React/Vue 挂载前主题已应用
- 避免暗黑模式下先闪一下白色背景
- 脚本优先于 CSS 加载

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

### 4. 文件组织
```
src/
├── styles/
│   ├── variables.css      # CSS 变量定义
│   ├── themes/
│   │   ├── light.css      # 亮色主题值
│   │   └── dark.css       # 暗色主题值
│   └── components/        # 组件样式（使用变量）
├── context/
│   └── ThemeContext.jsx   # React 主题上下文
└── components/
    └── ThemeToggle.jsx    # 主题切换按钮
```

## CSS Variable Design

### 颜色层级
```css
/* 背景 */
--bg-primary:      /* 页面主背景 */
--bg-secondary:    /* 卡片、输入框背景 */
--bg-tertiary:     /* 悬停状态、分隔线 */

/* 文字 */
--text-primary:    /* 标题、正文 */
--text-secondary:  /* 描述、次要信息 */
--text-muted:      /* 占位符、禁用状态 */

/* 强调色 */
--accent-primary:  /* 主按钮、链接 */
--accent-hover:    /* 悬停状态 */

/* 边框 */
--border-color:    /* 输入框、分隔线 */
--border-focus:    /* 焦点状态 */
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 旧浏览器不支持 CSS 变量 | 添加 fallback 或忽略（现代浏览器覆盖率 > 97%）|
| 第三方组件无法适配 | 使用 CSS 覆盖或寻找替代品 |
| 对比度不足 | 使用对比度检查工具验证 WCAG 2.1 AA 标准 |
| 图片在暗色模式下突兀 | 考虑添加 brightness filter 或使用透明背景图 |

## Migration Plan

1. **Phase 1**: 创建 CSS 变量文件和主题定义
2. **Phase 2**: 创建 ThemeContext 和 ThemeToggle 组件
3. **Phase 3**: 将所有硬编码颜色替换为 CSS 变量
4. **Phase 4**: 添加 FOUC 防止脚本
5. **Phase 5**: 测试和验证

## Open Questions

- 是否需要添加过渡动画的开关选项？
- 是否支持跟随系统偏好自动切换（当用户未手动设置时）？
