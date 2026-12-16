/**
 * Visitors' own display settings. Each choice is a data attribute on <html>
 * that src/styles/accessibility-modes.css styles, saved only in their browser.
 */
export const STORAGE_KEY = "nudipu-display";

export const DEFAULTS = { text: "standard", contrast: "standard", spacing: "standard", motion: "standard" };
export type Settings = typeof DEFAULTS;
export type SettingName = keyof Settings;

/**
 * Runs in <head> before the page is drawn, so nobody sees the standard look
 * flash first. Without a saved choice, contrast follows the device's setting.
 * Saved values are used only if they are plain words.
 */
export const APPLY_SAVED_SETTINGS = `(function(){var d=document.documentElement,s={};try{s=JSON.parse(localStorage.getItem("${STORAGE_KEY}"))||{}}catch(e){}
if(!s.contrast&&window.matchMedia("(prefers-contrast: more)").matches)s.contrast="high";
${JSON.stringify(Object.keys(DEFAULTS))}.forEach(function(k){if(typeof s[k]==="string"&&/^[a-z]+$/.test(s[k])&&s[k]!=="standard")d.setAttribute("data-"+k,s[k])})})()`;
