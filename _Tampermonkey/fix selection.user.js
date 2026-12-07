// ==UserScript==
// @name         FF selection fix
// @namespace    http://tampermonkey.net/
// @version      1.1.0
// @description  Give Firefox a visible default ::selection color without overriding a page's own ::selection rules.
// @author       jw0785
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Acts as a low-priority default rather than an override:
    // - no !important, and the <style> is inserted first, so any page ::selection rule
    //   (global or scoped, e.g. tailwind `selection:*` utilities on reddit) still wins where it applies.
    // - no custom properties on :root, so the page's own variables are left alone.
    // Text inside shadow roots isn't covered (document styles don't reach it); userContent.css does.
    // Colors match chrome/userContent.css.
    const selection_style = `
    @media (prefers-color-scheme: light) {
      ::selection {
        background-color: #2656c9;
        color: #ffffff;
      }
    }
    @media (prefers-color-scheme: dark) {
      ::selection {
        background-color: #aec6f6;
        color: #000000;
      }
    }
    `;

    const style = document.createElement('style');
    style.textContent = selection_style;
    (document.head || document.documentElement).prepend(style);
})();
