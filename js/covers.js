/* Wonderwall — sticker-poster SVG covers */
window.WonderwallCovers = (function () {
  "use strict";

  var INK = "#14110F";

  function hashSeed(seed) {
    var s = String(seed || "ww");
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pick(seed, arr) {
    return arr[hashSeed(seed) % arr.length];
  }

  function layers(seed, colour) {
    var variant = hashSeed(seed + "-lay") % 4;
    var accent = pick(seed + "-acc", ["#FFC93C", "#FF8DB8", "#6CB8FF", "#3DDBB0", "#B691FF"]);
    if (accent.toLowerCase() === String(colour).toLowerCase()) accent = "#FFFDF8";

    if (variant === 0) {
      return (
        '<circle cx="52" cy="48" r="46" fill="' + accent + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="200" cy="210" r="70" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3" opacity="0.85"/>' +
        '<path d="M0 160 Q80 120 160 170 T320 150 L320 240 L0 240 Z" fill="' + accent + '" stroke="' + INK + '" stroke-width="3" opacity="0.55"/>'
      );
    }
    if (variant === 1) {
      return (
        '<g stroke="' + INK + '" stroke-width="3" fill="none">' +
        '<circle cx="160" cy="90" r="54" fill="' + accent + '"/>' +
        '<path d="M160 20 L168 70 L218 70 L178 100 L192 150 L160 122 L128 150 L142 100 L102 70 L152 70 Z"/>' +
        "</g>" +
        '<rect x="-20" y="170" width="360" height="28" transform="rotate(-8 160 184)" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="-10" y="200" width="360" height="18" transform="rotate(6 160 209)" fill="' + accent + '" stroke="' + INK + '" stroke-width="3"/>'
      );
    }
    if (variant === 2) {
      var dots = "";
      for (var r = 0; r < 5; r++) {
        for (var c = 0; c < 7; c++) {
          dots +=
            '<circle cx="' +
            (24 + c * 42) +
            '" cy="' +
            (28 + r * 36) +
            '" r="5" fill="' +
            INK +
            '" opacity="0.12"/>';
        }
      }
      return (
        dots +
        '<ellipse cx="70" cy="180" rx="58" ry="42" fill="' + accent + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M210 40c40 0 70 30 70 70s-40 60-70 50c-20 30-70 20-70-20 0-40 30-100 70-100z" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3"/>'
      );
    }
    return (
      '<rect x="18" y="24" width="110" height="110" rx="28" fill="' + accent + '" stroke="' + INK + '" stroke-width="3" transform="rotate(-12 73 79)"/>' +
      '<rect x="170" y="90" width="130" height="90" rx="22" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3" transform="rotate(8 235 135)"/>' +
      '<circle cx="250" cy="48" r="28" fill="' + accent + '" stroke="' + INK + '" stroke-width="3"/>'
    );
  }

  function motifNoodle() {
    return (
      '<g transform="translate(95 55)">' +
      '<ellipse cx="65" cy="95" rx="70" ry="22" fill="#FFFDF8" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M10 70c0 40 30 70 55 70s55-30 55-70" fill="#FF5A4D" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M28 68c12-22 22-22 34 0M48 60c10-18 18-16 28 4M68 62c8-16 16-14 24 6" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M40 20c-2-14 8-22 16-10M66 12c0-14 12-18 18-6M92 22c-4-12 6-20 14-8" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="58" cy="78" r="6" fill="#FFC93C" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="82" cy="86" r="5" fill="#3DDBB0" stroke="' + INK + '" stroke-width="2.5"/>' +
      "</g>"
    );
  }

  function motifShophouse() {
    return (
      '<g transform="translate(90 48)">' +
      '<rect x="20" y="30" width="120" height="130" fill="#FFFDF8" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M10 30 L80 0 L150 30" fill="#FF8DB8" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="38" y="52" width="28" height="28" fill="#6CB8FF" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="94" y="52" width="28" height="28" fill="#FFC93C" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="38" y="96" width="28" height="28" fill="#3DDBB0" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="94" y="96" width="28" height="40" fill="#B691FF" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="52" y1="52" x2="52" y2="80" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="38" y1="66" x2="66" y2="66" stroke="' + INK + '" stroke-width="3"/>' +
      "</g>"
    );
  }

  function motifPlane() {
    return (
      '<g transform="translate(70 70) rotate(-18 90 50)">' +
      '<ellipse cx="90" cy="55" rx="88" ry="26" fill="#FFFDF8" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M40 55 L10 20 L55 48 Z" fill="#6CB8FF" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M40 55 L15 95 L58 62 Z" fill="#6CB8FF" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M150 55 L195 35 L170 55 L195 75 Z" fill="#FFC93C" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="70" cy="55" r="7" fill="#FF5A4D" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="95" cy="55" r="7" fill="#3DDBB0" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="120" cy="55" r="7" fill="#B691FF" stroke="' + INK + '" stroke-width="3"/>' +
      "</g>"
    );
  }

  function motifBus() {
    return (
      '<g transform="translate(88 55)">' +
      '<rect x="18" y="20" width="120" height="100" rx="12" fill="#FFC93C" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="34" y="38" width="36" height="28" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="82" y="38" width="36" height="28" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="50" y="78" width="56" height="12" rx="4" fill="#14110F"/>' +
      '<text x="78" y="108" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="22" font-weight="800" fill="' + INK + '">BUS</text>' +
      '<circle cx="40" cy="128" r="12" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="116" cy="128" r="12" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3"/>' +
      "</g>"
    );
  }

  function motifHdb() {
    return (
      '<g transform="translate(70 48)">' +
      '<rect x="20" y="40" width="70" height="130" fill="#6CB8FF" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="100" y="10" width="80" height="160" fill="#FF8DB8" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="36" y="58" width="14" height="14" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="58" y="58" width="14" height="14" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="36" y="84" width="14" height="14" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="58" y="84" width="14" height="14" fill="#FFC93C" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="36" y="110" width="14" height="14" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="58" y="110" width="14" height="14" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="116" y="28" width="16" height="16" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="144" y="28" width="16" height="16" fill="#3DDBB0" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="116" y="56" width="16" height="16" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="144" y="56" width="16" height="16" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="116" y="84" width="16" height="16" fill="#FFC93C" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="144" y="84" width="16" height="16" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="116" y="112" width="16" height="16" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="144" y="112" width="16" height="16" fill="#FFFDF8" stroke="' + INK + '" stroke-width="2.5"/>' +
      "</g>"
    );
  }

  function motifMasks() {
    return (
      '<g transform="translate(70 55)">' +
      '<circle cx="58" cy="70" r="48" fill="#FFC93C" stroke="' + INK + '" stroke-width="4"/>' +
      '<circle cx="42" cy="62" r="7" fill="' + INK + '"/>' +
      '<circle cx="74" cy="62" r="7" fill="' + INK + '"/>' +
      '<path d="M38 88c8 14 32 14 40 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="128" cy="78" r="48" fill="#B691FF" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M112 66c4 6 8 6 12 0M132 66c4 6 8 6 12 0" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M110 98c10-12 26-12 36 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      "</g>"
    );
  }

  function motifHero() {
    return (
      '<g transform="translate(85 50)">' +
      '<circle cx="70" cy="70" r="58" fill="#FF5A4D" stroke="' + INK + '" stroke-width="4"/>' +
      '<circle cx="70" cy="62" r="28" fill="#FFC93C" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<path d="M30 105c12-18 28-26 40-26s28 8 40 26" fill="#FFFDF8" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<path d="M70 18 L76 40 L98 40 L80 54 L86 76 L70 62 L54 76 L60 54 L42 40 L64 40 Z" fill="#6CB8FF" stroke="' + INK + '" stroke-width="3"/>' +
      "</g>"
    );
  }

  var MOTIFS = {
    noodle: motifNoodle,
    shophouse: motifShophouse,
    plane: motifPlane,
    bus: motifBus,
    hdb: motifHdb,
    masks: motifMasks,
    hero: motifHero,
  };

  /**
   * Inline SVG poster cover.
   * @param {string|number} seed
   * @param {string} colour bright fill hex
   * @param {string} motif noodle|shophouse|plane|bus|hdb|masks|hero
   */
  function makeCover(seed, colour, motif) {
    var fill = colour || "#FFC93C";
    var draw = MOTIFS[motif] || MOTIFS.hdb;
    var tilt = (hashSeed(seed) % 5) - 2;
    return (
      '<svg class="poster-svg" viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">' +
      '<rect width="320" height="240" fill="' +
      fill +
      '"/>' +
      layers(seed, fill) +
      '<g transform="rotate(' +
      tilt +
      ' 160 120)">' +
      draw() +
      "</g>" +
      "</svg>"
    );
  }

  function miniMapGraphic() {
    return (
      '<svg class="poster-svg poster-svg--map" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="320" height="180" fill="#FFFDF8"/>' +
      '<path d="M0 90 H320 M40 0 V180 M160 0 V180 M260 0 V180" stroke="#14110F" stroke-width="2" opacity="0.15"/>' +
      '<path d="M20 140 C80 40 140 150 200 70 S300 40 320 90" fill="none" stroke="#14110F" stroke-width="4"/>' +
      '<circle cx="110" cy="88" r="16" fill="#FF5A4D" stroke="#14110F" stroke-width="3"/>' +
      '<circle cx="210" cy="70" r="14" fill="#3DDBB0" stroke="#14110F" stroke-width="3"/>' +
      '<circle cx="250" cy="120" r="12" fill="#FFC93C" stroke="#14110F" stroke-width="3"/>' +
      '<rect x="24" y="24" width="92" height="28" rx="14" fill="#6CB8FF" stroke="#14110F" stroke-width="3"/>' +
      "</svg>"
    );
  }

  function phoneMockGraphic() {
    return (
      '<svg class="poster-svg poster-svg--phone" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="320" height="200" fill="#B691FF"/>' +
      '<g transform="translate(110 18) rotate(-6 50 80)">' +
      '<rect x="0" y="0" width="100" height="170" rx="18" fill="#FFFDF8" stroke="#14110F" stroke-width="4"/>' +
      '<rect x="10" y="18" width="80" height="110" rx="8" fill="#FF8DB8" stroke="#14110F" stroke-width="3"/>' +
      '<circle cx="50" cy="148" r="10" fill="#FFC93C" stroke="#14110F" stroke-width="3"/>' +
      "</g>" +
      '<circle cx="250" cy="48" r="28" fill="#FFC93C" stroke="#14110F" stroke-width="3"/>' +
      '<text x="250" y="54" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="14" font-weight="800" fill="#14110F">AI</text>' +
      "</svg>"
    );
  }

  return {
    makeCover: makeCover,
    miniMapGraphic: miniMapGraphic,
    phoneMockGraphic: phoneMockGraphic,
  };
})();
