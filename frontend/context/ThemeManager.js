/**
 * Theme Manager - Handles theme switching and persistence
 */

(function() {
  'use strict';

  const STORAGE_KEY = 'theme';
  const THEME_LIGHT = 'light';
  const THEME_DARK = 'dark';

  /**
   * Get system theme preference
   * @returns {string} 'light' or 'dark'
   */
  function getSystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return THEME_DARK;
    }
    return THEME_LIGHT;
  }

  /**
   * Get saved theme from localStorage
   * @returns {string|null} saved theme or null
   */
  function getSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  /**
   * Save theme to localStorage
   * @param {string} theme - 'light' or 'dark'
   */
  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      console.warn('Failed to save theme preference');
    }
  }

  /**
   * Apply theme to document
   * @param {string} theme - 'light' or 'dark'
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  /**
   * Get current theme
   * @returns {string} current theme
   */
  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || THEME_LIGHT;
  }

  /**
   * Toggle between light and dark themes
   */
  function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === THEME_LIGHT ? THEME_DARK : THEME_LIGHT;
    applyTheme(newTheme);
    saveTheme(newTheme);
    
    // Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent('themechange', { 
      detail: { theme: newTheme } 
    }));
  }

  /**
   * Set specific theme
   * @param {string} theme - 'light' or 'dark'
   */
  function setTheme(theme) {
    if (theme === THEME_LIGHT || theme === THEME_DARK) {
      applyTheme(theme);
      saveTheme(theme);
      
      window.dispatchEvent(new CustomEvent('themechange', { 
        detail: { theme: theme } 
      }));
    }
  }

  /**
   * Initialize theme on page load
   * This should be called immediately to prevent FOUC
   */
  function initTheme() {
    const savedTheme = getSavedTheme();
    const theme = savedTheme || getSystemPreference();
    applyTheme(theme);
    return theme;
  }

  /**
   * Listen for system preference changes
   */
  function listenToSystemPreference() {
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      mediaQuery.addEventListener('change', (e) => {
        // Only auto-switch if user hasn't manually set a preference
        if (!getSavedTheme()) {
          const newTheme = e.matches ? THEME_DARK : THEME_LIGHT;
          applyTheme(newTheme);
        }
      });
    }
  }

  // Expose ThemeManager globally
  window.ThemeManager = {
    init: initTheme,
    toggle: toggleTheme,
    set: setTheme,
    get: getCurrentTheme,
    listenToSystemPreference: listenToSystemPreference,
    THEME_LIGHT,
    THEME_DARK
  };

})();
