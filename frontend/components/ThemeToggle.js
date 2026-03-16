/**
 * Theme Toggle Component
 * A button to switch between light and dark themes
 */

(function() {
  'use strict';

  // SVG Icons
  const SUN_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>`;

  const MOON_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>`;

  /**
   * Create and render the theme toggle button
   * @param {HTMLElement} container - Container element
   */
  function renderThemeToggle(container) {
    const button = document.createElement('button');
    button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Toggle dark mode');
    button.setAttribute('title', 'Toggle dark mode');
    
    // Set initial icon
    updateButtonIcon(button);
    
    // Click handler
    button.addEventListener('click', () => {
      if (window.ThemeManager) {
        window.ThemeManager.toggle();
      }
    });
    
    // Keyboard handler (Enter and Space)
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (window.ThemeManager) {
          window.ThemeManager.toggle();
        }
      }
    });
    
    // Listen for theme changes
    window.addEventListener('themechange', () => {
      updateButtonIcon(button);
    });
    
    container.appendChild(button);
    return button;
  }

  /**
   * Update button icon based on current theme
   * @param {HTMLButtonElement} button
   */
  function updateButtonIcon(button) {
    const currentTheme = window.ThemeManager && window.ThemeManager.get 
      ? window.ThemeManager.get() 
      : document.documentElement.getAttribute('data-theme') || 'light';
    
    button.innerHTML = currentTheme === 'dark' ? SUN_ICON : MOON_ICON;
    button.setAttribute('aria-label', 
      currentTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  // Expose component
  window.ThemeToggle = {
    render: renderThemeToggle
  };

})();
