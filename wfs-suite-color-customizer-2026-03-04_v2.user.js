// ==UserScript==
// @name         wfs-suite-color-customizer
// @namespace    https://github.com/Riraku/wfs-suite-color-customizer
// @version      2026-03-04
// @description  simple wfs suite ui customizer
// @author       Luca Schmitt
// @match        https://app-eu3.wfs.cloud/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const NAV_BG='#36C07B';
  const NAV_TEXT='#ffffff';

  function injectCss(cssText) {
    const style = document.createElement('style');
    style.setAttribute('data-tm', 'workforce-navbar-color');
    style.textContent = cssText;
    document.head.appendChild(style);
  }

  injectCss(`
    /* Text / Icons in der Navigation */
    nav[data-qa="navigationList"] .menu-title,
    nav[data-qa="navigationList"] button,
    nav[data-qa="navigationList"] a,
    nav[data-qa="navigationList"] svg {
      color: ${NAV_TEXT} !important;
      fill: ${NAV_TEXT} !important;
    }
  `);

  function applyBg() {
    const nav = document.querySelector('nav[data-qa="navigationList"]');
    if (!nav) return;

    const banner = nav.closest('[role="banner"]') || nav.parentElement;
    if (banner) banner.style.setProperty('background', NAV_BG, 'important');
    if (banner && banner.parentElement) banner.parentElement.style.setProperty('background', NAV_BG, 'important');
  }

  console.log('[TM] running in top frame:', window.top === window.self);
  console.log('[TM] nav exists initially:', !!document.querySelector('nav[data-qa="navigationList"]'));

  applyBg();
  new MutationObserver(applyBg).observe(document.documentElement, { childList: true, subtree: true });
})();