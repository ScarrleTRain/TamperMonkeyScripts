// ==UserScript==
// @name         Infinite Revision Notes
// @version      1.0
// @description  Remove local storage to get infinite 
// @author       ScarrleT
// @license      The Unlicense
// @run-at       document-start
// @match        https://www.savemyexams.com/*
// @grant        none
// @downloadURL https://github.com//ScarrleTRain/TamperMonkeyScripts/raw/main/smninfinitenotes.js
// @updateURL   https://github.com//ScarrleTRain/TamperMonkeyScripts/raw/main/smninfinitenotes.js
// ==/UserScript==

(function() {
    localStorage.setItem("SME.revision-note-views", "[]");
})();
