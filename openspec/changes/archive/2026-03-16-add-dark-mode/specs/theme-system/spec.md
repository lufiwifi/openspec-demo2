## ADDED Requirements

### Requirement: CSS Variable System
The system SHALL use CSS custom properties (variables) for all color values to enable theme switching.

#### Scenario: Define color variables
- **WHEN** the theme system initializes
- **THEN** CSS variables for light theme are applied as default
- **AND** variables include: --bg-primary, --bg-secondary, --text-primary, --text-secondary, --border-color, --accent-color

#### Scenario: Dark theme variables
- **WHEN** user switches to dark mode
- **THEN** dark theme CSS variables override the light theme values
- **AND** all UI elements automatically reflect the dark color scheme

### Requirement: Theme Context
The system SHALL provide a theme context that manages the current theme state.

#### Scenario: Get current theme
- **WHEN** any component accesses the theme context
- **THEN** it receives the current theme value ("light" | "dark")
- **AND** a function to toggle the theme

#### Scenario: Theme toggle
- **WHEN** user clicks the theme toggle button
- **THEN** the theme context updates the current theme
- **AND** all subscribed components re-render with new theme

### Requirement: System Preference Detection
The system SHALL respect the user's OS-level color scheme preference.

#### Scenario: Initial preference detection
- **WHEN** the app loads and no saved preference exists
- **THEN** system checks prefers-color-scheme media query
- **AND** applies "dark" theme if user prefers dark mode

#### Scenario: Preference change
- **WHEN** user changes OS theme preference
- **THEN** the app updates to match the new preference
- **AND** only if user hasn't manually set a theme override

### Requirement: Persistence
The system SHALL persist the user's theme preference across sessions.

#### Scenario: Save preference
- **WHEN** user manually selects a theme
- **THEN** the preference is saved to localStorage with key "theme"

#### Scenario: Restore preference
- **WHEN** the app initializes
- **THEN** system checks localStorage for saved "theme" value
- **AND** applies saved theme if it exists, overriding system preference
