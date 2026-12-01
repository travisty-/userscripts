// ==UserScript==
// @name         Reddit JS Challenge Parameters
// @namespace    traviskinney.co
// @version      2026-11-30
// @description  Removes the JavaScript challenge parameters that Reddit leaves in the address bar
// @author       Travis Kinney
// @match        https://*.reddit.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

/**
 * Reddit's challenge page contains a hidden form that submits itself
 * with the following fields, plus the page's own query parameters:
 *
 *   form      GET <path>
 *   fields    { solution, js_challenge: "1", jsc_token, jsc_orig_r, ...query }
 *
 * The next page leaves the challenge fields in the address bar, where they are removed.
 */

(function () {
  "use strict";

  const FIELDS = ["solution", "js_challenge", "jsc_token", "jsc_orig_r"];

  const url = new URL(location.href);
  if (!url.searchParams.has("js_challenge")) {
    return;
  }

  for (const field of FIELDS) {
    url.searchParams.delete(field);
  }

  history.replaceState(history.state, "", url);
})();
