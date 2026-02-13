/**
 * Pertamina Color Override Script
 * Only changes buttons, borders, glows, and accents to Pertamina Red
 * KEEPS section backgrounds BLACK
 */

(function() {
  'use strict';

  // Pertamina colors
  const PERTAMINA_RED = '#E31E24';
  const PERTAMINA_RED_DARK = '#B01419';
  const PERTAMINA_GREEN = '#00A651';
  
  // Blue/purple colors to replace (only on buttons/interactive elements)
  const BLUE_COLORS = [
    'rgb(59, 130, 246)', '#3b82f6',
    'rgb(37, 99, 235)', '#2563eb',
    'rgb(96, 165, 250)', '#60a5fa'
  ];
  
  const PURPLE_COLORS = [
    'rgb(139, 92, 246)', '#8b5cf6',
    'rgb(124, 58, 237)', '#7c3aed',
    'rgb(168, 85, 247)', '#a855f7'
  ];
  
  // Shadow colors to replace with Pertamina Red
  const SHADOW_COLORS = [
    ...BLUE_COLORS,
    ...PURPLE_COLORS,
    'rgba(139, 92, 246', 'rgba(124, 58, 237', 'rgba(168, 85, 247',
    'rgba(59, 130, 246', 'rgba(37, 99, 235', 'rgba(96, 165, 250'
  ];

  /**
   * Check if element is a button or interactive element
   */
  function isInteractiveElement(element) {
    const tagName = element.tagName.toLowerCase();
    const className = element.className || '';
    
    // Check if it's a button, link, or has button/btn class
    return (
      tagName === 'button' ||
      tagName === 'a' ||
      className.includes('button') ||
      className.includes('btn') ||
      element.getAttribute('role') === 'button'
    );
  }

  /**
   * Check if element is a section or container background
   */
  function isSectionBackground(element) {
    const className = element.className || '';
    const tagName = element.tagName.toLowerCase();
    
    // Don't change section backgrounds, divs with section classes, or main containers
    return (
      className.includes('section') ||
      className.includes('background-color') ||
      className.includes('home-') ||
      tagName === 'section' ||
      element.hasAttribute('data-scroll-section') ||
      // Also skip any div that's not a button/link
      (tagName === 'div' && !className.includes('button') && !className.includes('btn'))
    );
  }

  /**
   * Replace blue/purple colors with Pertamina Red (only on buttons)
   */
  function replaceButtonColors() {
    // ONLY target actual buttons and links, NOT divs or sections
    const buttons = document.querySelectorAll('button, a.button, a[class*="btn"], [role="button"]');
    
    buttons.forEach(element => {
      // Skip if it's a section background
      if (isSectionBackground(element)) {
        return;
      }
      
      const style = element.getAttribute('style');
      if (!style) return;
      
      let newStyle = style;
      let changed = false;
      
      // Replace blue colors
      BLUE_COLORS.forEach(color => {
        if (newStyle.includes(color)) {
          newStyle = newStyle.replace(new RegExp(color, 'gi'), PERTAMINA_RED);
          changed = true;
        }
      });
      
      // Replace purple colors
      PURPLE_COLORS.forEach(color => {
        if (newStyle.includes(color)) {
          newStyle = newStyle.replace(new RegExp(color, 'gi'), PERTAMINA_RED);
          changed = true;
        }
      });
      
      if (changed) {
        element.setAttribute('style', newStyle);
      }
    });
  }

  /**
   * Fix pagination dots
   */
  function fixPaginationDots() {
    const activeDots = document.querySelectorAll('.swiper-pagination-bullet-active, .w-slider-dot.w-active');
    activeDots.forEach(dot => {
      dot.style.background = `linear-gradient(135deg, ${PERTAMINA_RED} 0%, ${PERTAMINA_GREEN} 100%)`;
      dot.style.boxShadow = `0 0 16px rgba(227, 30, 36, 0.6)`;
    });
  }

  /**
   * Replace ALL purple/blue shadows with Pertamina Red ambience
   */
  function replaceShadows() {
    // Get ALL elements with inline styles
    const elementsWithStyle = document.querySelectorAll('[style]');
    
    elementsWithStyle.forEach(element => {
      const style = element.getAttribute('style');
      if (!style || !style.includes('box-shadow')) return;
      
      let newStyle = style;
      let changed = false;
      
      // Replace any purple/blue shadow colors with Pertamina Red
      SHADOW_COLORS.forEach(color => {
        if (newStyle.includes(color)) {
          // Replace with Pertamina Red shadow
          newStyle = newStyle.replace(
            /box-shadow:\s*[^;]+;/gi,
            'box-shadow: 0 0 40px rgba(227, 30, 36, 0.4);'
          );
          changed = true;
        }
      });
      
      if (changed) {
        element.setAttribute('style', newStyle);
      }
    });
  }

  /**
   * Initialize color fixes
   */
  function init() {
    // Run on page load
    replaceButtonColors();
    fixPaginationDots();
    replaceShadows();
    
    // Run again after a short delay (for dynamic content)
    setTimeout(() => {
      replaceButtonColors();
      fixPaginationDots();
      replaceShadows();
    }, 500);
    
    // Watch for DOM changes
    const observer = new MutationObserver(() => {
      replaceButtonColors();
      fixPaginationDots();
      replaceShadows();
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class']
    });
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
