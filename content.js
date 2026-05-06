/*! Author: duongdh */
"use strict";
(function () {
  const _0x1 = [
    "click", // 0
    "target", // 1
    "closest", // 2
    ".game-match-card", // 3
    "classList", // 4
    "contains", // 5
    "match-selected", // 6
    "querySelector", // 7
    ".game-match-text", // 8
    "innerText", // 9
    "trim", // 10
    "Date", // 11
    "now", // 12
    "https://hub.mazii.net/api/audio?text=", // 13
    "encodeURIComponent", // 14
    "Audio", // 15
    "pause", // 16
    "currentTime", // 17
    "play", // 18
    "catch", // 19
  ];
  const _0x2 = (i) => _0x1[i];
  const _0x3 = {}; // cache audio by text
  const _0x4 = new WeakMap(); // debounce by card
  const _0x5 = 500;
  const _0x6 = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/; // JP chars only
  const _0x7 = new WeakMap(); // track selected state per card
  const _0x8 = new WeakMap(); // state at pointerdown (before click toggle)

  document.addEventListener(
    "pointerdown",
    function (_0xe) {
      const _0xc = _0xe[_0x2(1)][_0x2(2)](_0x2(3));
      if (!_0xc) return;
      _0x8.set(_0xc, _0xc[_0x2(4)][_0x2(5)](_0x2(6)));
    },
    true
  );

  document.addEventListener(_0x2(0), function (_0xe) {
    const _0xc = _0xe[_0x2(1)][_0x2(2)](_0x2(3));
    if (!_0xc) return;

    const _0xprev = _0x8.has(_0xc)
      ? _0x8.get(_0xc)
      : _0x7.has(_0xc)
      ? _0x7.get(_0xc)
      : _0xc[_0x2(4)][_0x2(5)](_0x2(6));

    setTimeout(function () {
      _0x8.delete(_0xc);
      const _0xcur = _0xc[_0x2(4)][_0x2(5)](_0x2(6));
      _0x7.set(_0xc, _0xcur);

      if (!_0xcur || _0xprev === _0xcur) return;

      const _0xtRaw = _0xc[_0x2(7)](_0x2(8))?.[_0x2(9)];
      const _0xt = _0xtRaw?.[_0x2(10)]();
      if (!_0xt) return;
      if (!_0x6.test(_0xt)) return;

      const _0xn = window[_0x2(11)][_0x2(12)]();
      const _0xlast = _0x4.get(_0xc);
      if (_0xlast && _0xn - _0xlast < _0x5) return;
      _0x4.set(_0xc, _0xn);

      if (!_0x3[_0xt]) {
        const _0xu = _0x2(13) + window[_0x2(14)](_0xt);
        _0x3[_0xt] = new window[_0x2(15)](_0xu);
      }

      const _0xa = _0x3[_0xt];
      _0xa[_0x2(16)]();
      _0xa[_0x2(17)] = 0;
      _0xa[_0x2(18)]()[_0x2(19)](function () {});
    }, 0);
  });
})();