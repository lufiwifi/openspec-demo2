# Tasks: Add Dark Mode

## Phase 1: CSS Variable System

### 1.1 Create CSS Variable Files
- [ ] Create `src/styles/variables.css`
  - [ ] Define color variable hierarchy (bg-, text-, accent-, border-)
  - [ ] Define spacing, typography variables
- [ ] Create `src/styles/themes/light.css`
  - [ ] Set light theme color values
  - [ ] Apply to `:root` and `:root[data-theme="light"]`
- [ ] Create `src/styles/themes/dark.css`
  - [ ] Set dark theme color values
  - [ ] Apply to `:root[data-theme="dark"]`
- [ ] Import theme files in main entry (index.js / main.js)

### 1.2 Prevent FOUC (Flash of Unstyled Content)
- [ ] Add inline script to `public/index.html` (before any styles)
  - [ ] Check localStorage for saved theme
  - [ ] Check prefers-color-scheme media query
  - [ ] Apply theme class/attribute immediately

## Phase 2: Theme Context

### 2.1 Create ThemeContext
- [ ] Create `src/context/ThemeContext.jsx`
  - [ ] Define context structure: `{ theme, toggleTheme, setTheme }`
  - [ ] Implement `ThemeProvider` component
  - [ ] Initialize state from localStorage or system preference
  - [ ] Sync state changes to localStorage
  - [ ] Listen for system preference changes (add/remove event listener)

### 2.2 Wrap Application
- [ ] Wrap app root with `ThemeProvider` in `src/index.js` or `src/App.jsx`

## Phase 3: Theme Toggle Component

### 3.1 Create ThemeToggle Component
- [ ] Create `src/components/ThemeToggle/`
  - [ ] `ThemeToggle.jsx` - Main component
  - [ ] `ThemeToggle.css` - Component styles
- [ ] Implement toggle logic using ThemeContext
- [ ] Add sun/moon icons (SVG or icon library)
- [ ] Add aria-label and keyboard accessibility
- [ ] Add smooth icon transition animation

### 3.2 Add Toggle to UI
- [ ] Add ThemeToggle to header/navbar
- [ ] Position appropriately (usually top-right)

## Phase 4: Component Theme Adaptation

### 4.1 Global Styles
- [ ] Update `src/styles/global.css` or `App.css`
  - [ ] Replace all hardcoded colors with CSS variables
  - [ ] Ensure smooth transitions: `transition: background-color 0.3s, color 0.3s`

### 4.2 Component Updates
Update all components to use CSS variables:
- [ ] `TodoList` component
  - [ ] Background colors
  - [ ] Text colors
  - [ ] Border colors
- [ ] `TodoItem` component
  - [ ] Checkbox styles
  - [ ] Hover states
  - [ ] Completed state styles
- [ ] `TodoForm` component
  - [ ] Input styles
  - [ ] Button styles
  - [ ] Focus states
- [ ] `Header` / `Navbar` component
  - [ ] Background
  - [ ] Logo/text colors

### 4.3 Special Elements
- [ ] Scrollbar styling for dark mode
- [ ] Selection/highlight colors
- [ ] Placeholder text colors

## Phase 5: Testing & Polish

### 5.1 Functionality Testing
- [ ] Test theme toggle works
- [ ] Test persistence (refresh page, theme persists)
- [ ] Test system preference detection
- [ ] Test manual override of system preference

### 5.2 Visual Testing
- [ ] Verify all components render correctly in light mode
- [ ] Verify all components render correctly in dark mode
- [ ] Check contrast ratios (WCAG 2.1 AA)
  - [ ] Normal text: 4.5:1 minimum
  - [ ] Large text: 3:1 minimum
- [ ] Verify transitions are smooth
- [ ] Check for any FOUC on page load

### 5.3 Accessibility Testing
- [ ] Keyboard navigation works
- [ ] Screen reader announces theme toggle
- [ ] Focus indicators visible in both themes
- [ ] Color not the only indicator (icons change with theme)

### 5.4 Cross-browser Testing
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile browsers (iOS Safari, Chrome Android)

## Phase 6: Documentation

### 6.1 Code Documentation
- [ ] Add JSDoc comments to ThemeContext
- [ ] Document CSS variable usage

### 6.2 User Documentation
- [ ] Update README with theme feature description
- [ ] Add screenshots of both themes

## Acceptance Criteria

- [ ] All tasks complete
- [ ] No visual regressions in light mode
- [ ] Dark mode looks polished and professional
- [ ] Theme preference persists across sessions
- [ ] No FOUC on page load
- [ ] WCAG 2.1 AA contrast requirements met
- [ ] Works on mobile devices
