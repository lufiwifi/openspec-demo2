## ADDED Requirements

### Requirement: Theme Toggle Component
The system SHALL provide a toggle component for switching between light and dark modes.

#### Scenario: Toggle button display
- **WHEN** the theme toggle component renders
- **THEN** it displays the current theme icon (sun for light, moon for dark)
- **AND** includes appropriate aria-label for accessibility

#### Scenario: Toggle interaction
- **WHEN** user clicks the toggle
- **THEN** the theme switches between light and dark
- **AND** the icon animates to reflect the new state
- **AND** focus remains on the toggle button

#### Scenario: Keyboard accessibility
- **WHEN** user focuses the toggle and presses Enter or Space
- **THEN** the theme toggles

### Requirement: Component Theme Adaptation
All UI components SHALL adapt their styles based on the current theme.

#### Scenario: Background colors
- **WHEN** theme changes
- **THEN** page background uses --bg-primary variable
- **AND** card/surface backgrounds use --bg-secondary variable

#### Scenario: Text colors
- **WHEN** theme changes
- **THEN** primary text uses --text-primary variable
- **AND** secondary/muted text uses --text-secondary variable

#### Scenario: Borders and dividers
- **WHEN** theme changes
- **THEN** borders use --border-color variable
- **AND** dividers remain visible in both themes

#### Scenario: Interactive elements
- **WHEN** theme changes
- **THEN** buttons use theme-appropriate colors
- **AND** hover states maintain sufficient contrast
- **AND** focus indicators remain visible

### Requirement: Smooth Transitions
The system SHALL provide smooth transitions when switching themes.

#### Scenario: Color transition
- **WHEN** theme changes
- **THEN** color changes animate over 200-300ms
- **AND** transition applies to all theme-related properties

#### Scenario: No flash on load
- **WHEN** page loads with saved dark mode preference
- **THEN** dark theme applies before first paint
- **AND** no flash of light theme is visible
