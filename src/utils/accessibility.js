/**
 * Accessibility Utilities
 */

/**
 * Handle keyboard navigation for interactive custom elements
 * @param {KeyboardEvent} e - The keyboard event
 * @param {Function} callback - Function to execute on 'Enter' or 'Space'
 */
export const handleKeyboardInteract = (e, callback) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    callback();
  }
};

/**
 * Announce changes to screen readers using an ARIA live region
 * @param {string} message - The message to announce
 * @param {string} politeness - 'polite' or 'assertive'
 */
export const announceToScreenReader = (message, politeness = 'polite') => {
  let liveRegion = document.getElementById('a11y-live-region');
  
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'a11y-live-region';
    liveRegion.setAttribute('aria-live', politeness);
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.style.position = 'absolute';
    liveRegion.style.width = '1px';
    liveRegion.style.height = '1px';
    liveRegion.style.padding = '0';
    liveRegion.style.margin = '-1px';
    liveRegion.style.overflow = 'hidden';
    liveRegion.style.clip = 'rect(0, 0, 0, 0)';
    liveRegion.style.whiteSpace = 'nowrap';
    liveRegion.style.border = '0';
    document.body.appendChild(liveRegion);
  }
  
  // Update content to trigger announcement
  liveRegion.textContent = '';
  setTimeout(() => {
    liveRegion.textContent = message;
  }, 100);
};
