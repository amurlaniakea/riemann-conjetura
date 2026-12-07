// SPDX-License-Identifier: AGPL-3.0-or-later
// Autor: Pedro Sordo Martínez <amurlaniakea@gmail.com> · GitHub: amurlaniakea
// https://github.com/amurlaniakea/riemann-conjetura
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const MOD = { E: require("../js/euler.js"), X: require("../js/mertens.js"), M: require("../js/matematicas.js") };
["euler-ui.js", "mertens-ui.js"].forEach(f => {
  test("API usada por " + f + " existe en los modulos", () => {
    const t = fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
    const u = [...t.matchAll(/\b([EXM])\.([A-Za-z_][A-Za-z0-9_]*)\s*\(/g)];
    assert.ok(u.length > 0, f);
    u.forEach(m => assert.equal(typeof MOD[m[1]][m[2]], "function", f + " usa " + m[1] + "." + m[2]));
  });
});
