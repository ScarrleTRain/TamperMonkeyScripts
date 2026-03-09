// ==UserScript==
// @name         PapaCambridge PDF Redirect
// @version      1.0
// @description  Redirects Papa Cambridge url
// @author       ScarrleTRain
// @license      The Unlicense
// @match        https://pastpapers.papacambridge.com/viewer/*
// @grant        none
// @run-at       document-end
// @downloadURL https://github.com//ScarrleTRain/TamperMonkeyScripts/raw/main/papacambridgeredirect.js
// @updateURL   https://github.com//ScarrleTRain/TamperMonkeyScripts/raw/main/papacambridgeredirect.js
// ==/UserScript==

(function () {
    'use strict';

    const interval = setInterval(() => {
        const iframe = document.getElementById("iframe_pdf");

        if (iframe && iframe.src) {
            clearInterval(interval);
            window.location.href = iframe.src;
        }
    }, 500);
})();
