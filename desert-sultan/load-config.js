/* Desert Sultan public configuration loader.
 * Read-only: this fetches game configuration from the dedicated GitHub branch.
 * It does not write player saves or require a GitHub token.
 */
(function (global) {
  "use strict";

  var CONFIG_URL =
    "https://raw.githubusercontent.com/ha0580389-create/ZENO/desert-sultan-data/desert-sultan/data/game-config.v1.json";

  async function loadDesertSultanConfig() {
    var response = await fetch(CONFIG_URL, {
      method: "GET",
      mode: "cors",
      cache: "no-cache",
      credentials: "omit"
    });

    if (!response.ok) {
      throw new Error("تعذر تحميل إعدادات اللعبة من GitHub: HTTP " + response.status);
    }

    var config = await response.json();

    if (!config || config.schemaVersion !== 1 ||
        !config.game || config.game.id !== "desert-sultan-4x") {
      throw new Error("إصدار إعدادات سلطان الصحراء غير صالح أو غير مدعوم.");
    }

    return config;
  }

  global.loadDesertSultanConfig = loadDesertSultanConfig;
})(window);
