/* Bodyssey — level data.
   Add a new system by copying a block below: id, name, colors, blurb, organs[].
   Each organ needs: id, name, x/y (percent of the body stage), fn (its job),
   icon (key in ICONS) and an optional tint. */
(function () {
  'use strict';

  // Simple flat organ glyphs, drawn in a 64x64 box.
  var ICONS = {
    /* digestive */
    mouth:
      '<path d="M6 32c9-13 43-13 52 0-9 14-43 14-52 0z" fill="currentColor"/>' +
      '<path d="M12 32c10 5 30 5 40 0" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>',
    esophagus:
      '<rect x="26" y="5" width="12" height="54" rx="6" fill="currentColor"/>' +
      '<path d="M26 18h12M26 30h12M26 42h12" stroke="#fff" stroke-opacity=".45" stroke-width="2.5"/>',
    stomach:
      '<path d="M26 4c4 0 6 3 6 7v11c0 8-4 13-4 21 0 9 6 15 15 15 8 0 13-5 13-12 0-8-7-11-13-14-6-3-9-7-9-13V11c0-4-2-7-6-7z" fill="currentColor"/>' +
      '<path d="M22 6c-6 1-10 5-10 11" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M36 34c4 3 6 6 6 10" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>',
    liver:
      '<path d="M5 22c9-7 28-9 44-4 7 2 11 7 9 13-3 10-15 15-27 14C18 44 6 38 4 30c-1-4 0-6 1-8z" fill="currentColor"/>' +
      '<path d="M30 17v22" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>',
    pancreas:
      '<path d="M4 33c9 6 20 4 28-2 7-5 14-8 28-8-6 9-15 13-26 15-8 2-14 6-20 8-7 2-12-2-10-13z" fill="currentColor"/>' +
      '<path d="M20 31c4 1 8 1 12-1" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/>',
    smallIntestine:
      '<path d="M12 10h40a6 6 0 0 1 0 12H18a6 6 0 0 0 0 12h34a6 6 0 0 1 0 12H18" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/>',
    largeIntestine:
      '<path d="M14 14v30a9 9 0 0 0 9 9h18a9 9 0 0 0 9-9V14" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M14 14h36" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',

    salivaryGlands:
      '<path d="M6 16c10 15 46 15 56 0" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M20 27c-4 0-7 5-7 10s3 10 7 10 7-5 7-10-3-10-7-10z" fill="currentColor"/>' +
      '<path d="M44 27c-4 0-7 5-7 10s3 10 7 10 7-5 7-10-3-10-7-10z" fill="currentColor"/>' +
      '<path d="M23 48v8M41 48v8" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>',
    gallbladder:
      '<path d="M32 6c8 0 13 6 13 15 0 11-6 21-13 37-7-16-13-26-13-37 0-9 5-15 13-15z" fill="currentColor"/>' +
      '<path d="M32 8c-3 10-4 22-3 34" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M20 52c6 4 12 5 18 4" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>',
    appendix:
      '<path d="M8 14h48" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M31 18c1 9 4 14 4 20 0 7-4 11-9 11-4 0-7-3-7-7" stroke="currentColor" stroke-width="7.5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="19" cy="42" r="4" fill="currentColor"/>',
    rectum:
      '<path d="M23 5h18v33c0 8 5 10 5 17H18c0-7 5-9 5-17z" fill="currentColor"/>' +
      '<path d="M26 20h12M26 30h12M24 42h16" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M18 55h28" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
    anus:
      '<circle cx="32" cy="32" r="19" fill="none" stroke="currentColor" stroke-width="8"/>' +
      '<circle cx="32" cy="32" r="6" fill="currentColor"/>' +
      '<path d="M32 6v7M32 51v7M6 32h7M51 32h7" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',

    corpusCallosum:
      '<path d="M8 38C8 20 20 8 32 8s24 12 24 30" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="30" width="36" height="9" rx="4.5" fill="currentColor"/><path d="M18 34h28" stroke="#fff" stroke-opacity="0.5" stroke-width="2" fill="none" stroke-linecap="round"/>',
    basalNuclei:
      '<ellipse cx="24" cy="30" rx="11" ry="9" fill="currentColor"/><ellipse cx="42" cy="26" rx="9" ry="8" fill="currentColor"/><ellipse cx="36" cy="42" rx="12" ry="8" fill="currentColor"/><path d="M20 28c3-2 6-2 9 0" stroke="#fff" stroke-opacity="0.45" stroke-width="2" fill="none" stroke-linecap="round"/>',
    thalamus:
      '<ellipse cx="22" cy="32" rx="13" ry="17" fill="currentColor"/><ellipse cx="42" cy="32" rx="13" ry="17" fill="currentColor"/><path d="M32 18v28" stroke="#fff" stroke-opacity="0.5" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="32" cy="32" r="3.5" fill="currentColor"/>',
    hypothalamus:
      '<ellipse cx="32" cy="24" rx="16" ry="12" fill="currentColor"/><path d="M32 34v16" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="54" r="5" fill="currentColor"/><path d="M24 22c5-3 11-3 16 0" stroke="#fff" stroke-opacity="0.45" stroke-width="2" fill="none" stroke-linecap="round"/>',
    hippocampus:
      '<path d="M46 12c-14-2-24 6-22 17 2 9 12 10 14 3 2-6-5-8-8-3-3 5 2 17 12 21" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 14c-8-1-14 3-17 8" stroke="#fff" stroke-opacity="0.45" stroke-width="2" fill="none" stroke-linecap="round"/>',
    amygdala:
      '<path d="M32 8c13 2 20 14 16 28-3 10-12 18-22 18-8 0-13-6-12-14 1-9 6-14 8-20 2-8 4-13 10-12z" fill="currentColor"/><path d="M30 16c6 2 10 8 9 16" stroke="#fff" stroke-opacity="0.45" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    olfactoryBulb:
      '<ellipse cx="32" cy="22" rx="16" ry="13" fill="currentColor"/><path d="M24 34v20M32 35v22M40 34v20" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 18c4-3 11-3 16 0" stroke="#fff" stroke-opacity="0.45" stroke-width="2" fill="none" stroke-linecap="round"/>',
    midbrain:
      '<rect x="21" y="8" width="22" height="48" rx="9" fill="currentColor"/><circle cx="26" cy="18" r="6" fill="currentColor"/><circle cx="38" cy="18" r="6" fill="currentColor"/><path d="M24 36h16" stroke="#fff" stroke-opacity="0.45" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    pons:
      '<path d="M22 6h20v10c8 2 11 8 11 16s-3 14-11 16v10H22V48c-8-2-11-8-11-16s3-14 11-16z" fill="currentColor"/><path d="M18 30c8 5 20 5 28 0" stroke="#fff" stroke-opacity="0.45" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    medulla:
      '<path d="M20 6h24c3 14 5 28 4 40-1 8-6 12-16 12S17 54 16 46C15 34 17 20 20 6z" fill="currentColor"/><path d="M32 12v36" stroke="#fff" stroke-opacity="0.45" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M25 34h14" stroke="#fff" stroke-opacity="0.45" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    dendrites:
      '<path d="M32 58V34M32 34L16 16M32 34L48 16M32 34V10M24 26L12 28M40 26l12 2" stroke="currentColor" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="58" r="5" fill="currentColor"/>',
    cellBody:
      '<circle cx="32" cy="32" r="17" fill="currentColor"/><circle cx="32" cy="32" r="7" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><path d="M17 20L6 12M47 20l11-8M32 49v10" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    axonHillock:
      '<path d="M14 8h36L38 34v6H26v-6z" fill="currentColor"/><path d="M32 38v20" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 14h24" stroke="#fff" stroke-opacity="0.45" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    axon:
      '<path d="M8 32h44" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 20l10 12-10 12z" fill="currentColor"/><path d="M12 30h30" stroke="#fff" stroke-opacity="0.45" stroke-width="2" fill="none" stroke-linecap="round"/>',
    axonTerminals:
      '<path d="M6 32h20M26 32l14-14M26 32h16M26 32l14 14" stroke="currentColor" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="16" r="6" fill="currentColor"/><circle cx="50" cy="32" r="6" fill="currentColor"/><circle cx="46" cy="48" r="6" fill="currentColor"/>',
    synapse:
      '<ellipse cx="14" cy="32" rx="9" ry="12" fill="currentColor"/><ellipse cx="50" cy="32" rx="9" ry="12" fill="currentColor"/><circle cx="27" cy="26" r="2.6" fill="currentColor"/><circle cx="31" cy="34" r="2.6" fill="currentColor"/><circle cx="35" cy="27" r="2.6" fill="currentColor"/><circle cx="38" cy="36" r="2.6" fill="currentColor"/><path d="M23 20c-3 3-3 21 0 24" stroke="#fff" stroke-opacity="0.5" stroke-width="2" fill="none" stroke-linecap="round"/>',
    myelin:
      '<path d="M4 32h56" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="12" y="20" width="18" height="24" rx="9" fill="currentColor"/><rect x="34" y="20" width="18" height="24" rx="9" fill="currentColor"/><path d="M18 26h6M40 26h6" stroke="#fff" stroke-opacity="0.45" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    nodesOfRanvier:
      '<rect x="3" y="21" width="24" height="22" rx="10" fill="currentColor"/><rect x="37" y="21" width="24" height="22" rx="10" fill="currentColor"/><path d="M26 32h12" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 10v8M32 46v8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    motorEndPlate:
      '<path d="M6 18h22c8 0 10 4 10 8" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="22" y="34" width="38" height="22" rx="6" fill="currentColor"/><circle cx="36" cy="45" r="2.6" fill="currentColor"/><circle cx="44" cy="45" r="2.6" fill="currentColor"/><circle cx="52" cy="45" r="2.6" fill="currentColor"/><circle cx="32" cy="29" r="5" fill="currentColor"/>',
    schwannCells:
      '<path d="M4 32h56" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 18c8-8 24-8 32 0 6 6 6 22 0 28-8 8-24 8-32 0-6-6-6-22 0-28z" fill="currentColor"/><path d="M20 24c6-5 18-5 24 0M20 40c6 5 18 5 24 0" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none"/>',
    oligodendrocyte:
      '<circle cx="32" cy="32" r="10" fill="currentColor"/><path d="M32 32L14 14M32 32L50 12M32 32L14 50M32 32L50 52" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="6" width="14" height="10" rx="5" fill="currentColor"/><rect x="44" y="4" width="14" height="10" rx="5" fill="currentColor"/><rect x="6" y="48" width="14" height="10" rx="5" fill="currentColor"/><rect x="44" y="50" width="14" height="10" rx="5" fill="currentColor"/>',
    astrocyte:
      '<path d="M32 32L32 6M32 32L56 18M32 32L56 46M32 32L32 58M32 32L8 46M32 32L8 18" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="32" r="10" fill="currentColor"/><circle cx="32" cy="32" r="4" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle cx="32" cy="6" r="4" fill="currentColor"/><circle cx="56" cy="18" r="4" fill="currentColor"/><circle cx="56" cy="46" r="4" fill="currentColor"/><circle cx="32" cy="58" r="4" fill="currentColor"/><circle cx="8" cy="46" r="4" fill="currentColor"/><circle cx="8" cy="18" r="4" fill="currentColor"/>',
    microglia:
      '<circle cx="32" cy="32" r="8" fill="currentColor"/><path d="M32 32L18 20M32 32L46 18M32 32L20 46M32 32L48 48M32 32L32 10" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="20" r="3" fill="currentColor"/><circle cx="46" cy="18" r="3" fill="currentColor"/><circle cx="20" cy="46" r="3" fill="currentColor"/><circle cx="48" cy="48" r="3" fill="currentColor"/><circle cx="32" cy="10" r="3" fill="currentColor"/>',
    rightAtrium:
      '<defs><clipPath id="hqRA"><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z"/></clipPath></defs><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z" fill="currentColor" fill-opacity=".28"/><g clip-path="url(#hqRA)"><rect x="6" y="6" width="26" height="26" fill="currentColor"/></g><path d="M32 12v44M6 33h52" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>',
    leftAtrium:
      '<defs><clipPath id="hqLA"><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z"/></clipPath></defs><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z" fill="currentColor" fill-opacity=".28"/><g clip-path="url(#hqLA)"><rect x="32" y="6" width="26" height="26" fill="currentColor"/></g><path d="M32 12v44M6 33h52" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>',
    rightVentricle:
      '<defs><clipPath id="hqRV"><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z"/></clipPath></defs><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z" fill="currentColor" fill-opacity=".28"/><g clip-path="url(#hqRV)"><rect x="6" y="32" width="26" height="30" fill="currentColor"/></g><path d="M32 12v44M6 33h52" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>',
    leftVentricle:
      '<defs><clipPath id="hqLV"><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z"/></clipPath></defs><path d="M32 58S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z" fill="currentColor" fill-opacity=".28"/><g clip-path="url(#hqLV)"><rect x="32" y="32" width="26" height="30" fill="currentColor"/></g><path d="M32 12v44M6 33h52" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>',
    avValves:
      '<path d="M8 10c10 4 12 18 8 30M56 10c-10 4-12 18-8 30" stroke="currentColor" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 40c3 6 7 10 16 14 9-4 13-8 16-14" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 54V30" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    semilunarValves:
      '<path d="M8 12h48v10c0 14-10 22-24 30C18 44 8 36 8 22z" fill="currentColor" fill-opacity=".35"/><path d="M8 12h16c0 14-4 24-16 28z" fill="currentColor"/><path d="M40 12h16v28c-12-4-16-14-16-28z" fill="currentColor"/><path d="M32 14v34" stroke="#fff" stroke-opacity="0.6" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    saNode:
      '<circle cx="32" cy="32" r="9" fill="currentColor"/><circle cx="32" cy="32" r="17" fill="none" stroke="currentColor" stroke-width="3" opacity=".7"/><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="2.4" opacity=".4"/>',
    avNode:
      '<circle cx="32" cy="32" r="9" fill="currentColor"/><path d="M6 14h14l8 8M58 14H44l-8 8M32 41v16" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="32" r="16" fill="none" stroke="currentColor" stroke-width="2.6" opacity=".55"/>',
    bundleOfHis:
      '<path d="M32 6v26M32 32L14 54M32 32l18 22" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="6" r="4" fill="currentColor"/>',
    purkinjeFibres:
      '<path d="M32 8v14M32 22L16 34M32 22l16 12M16 34L8 54M16 34l8 20M48 34l-8 20M48 34l8 20" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="54" r="3" fill="currentColor"/><circle cx="24" cy="54" r="3" fill="currentColor"/><circle cx="40" cy="54" r="3" fill="currentColor"/><circle cx="56" cy="54" r="3" fill="currentColor"/>',
    aorta:
      '<path d="M22 58V28c0-14 8-20 18-20 8 0 12 6 12 14v36" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 54V30" stroke="#fff" stroke-opacity="0.5" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    pulmonaryArtery:
      '<path d="M32 58V30M32 30L12 14M32 30l20-16" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 54V34" stroke="#fff" stroke-opacity="0.5" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    pulmonaryVeins:
      '<path d="M10 14l20 16M54 14L34 30M10 40l20-10M54 40L34 30M32 30v28" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    venaeCavae:
      '<rect x="12" y="4" width="14" height="56" rx="7" fill="currentColor"/><rect x="38" y="4" width="14" height="56" rx="7" fill="currentColor"/><path d="M19 12v40M45 12v40" stroke="#fff" stroke-opacity="0.5" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    arterioles:
      '<path d="M6 32h20M26 32l14-12M26 32l14 12M40 20h18M40 44h18" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="58" cy="20" r="3" fill="currentColor"/><circle cx="58" cy="44" r="3" fill="currentColor"/>',
    venules:
      '<path d="M6 20h18M6 44h18M24 20l14 12M24 44l14-12M38 32h20" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="20" r="3" fill="currentColor"/><circle cx="6" cy="44" r="3" fill="currentColor"/>',
    lymphatics:
      '<path d="M4 32h12M48 32h12" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="32" r="13" fill="currentColor"/><circle cx="22" cy="32" r="0.1" fill="currentColor"/><path d="M24 28c4-3 11-3 15 0" stroke="#fff" stroke-opacity="0.45" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="32" cy="12" r="3" fill="currentColor"/><circle cx="32" cy="52" r="3" fill="currentColor"/><circle cx="10" cy="32" r="3" fill="currentColor"/><circle cx="54" cy="32" r="3" fill="currentColor"/>',
    pharynx:
      '<path d="M6 10h52c0 10-8 12-14 16v8c0 8 4 10 4 20H18c0-10 4-12 4-20v-8C14 22 6 20 6 10z" fill="currentColor"/><path d="M14 14h36" stroke="#fff" stroke-opacity="0.5" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    bronchioles:
      '<path d="M32 6v14M32 20L16 32M32 20l16 12M16 32l-8 14M16 32l8 14M48 32l-8 14M48 32l8 14" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="50" r="4" fill="currentColor"/><circle cx="24" cy="50" r="4" fill="currentColor"/><circle cx="40" cy="50" r="4" fill="currentColor"/><circle cx="56" cy="50" r="4" fill="currentColor"/>',
    intercostalMuscles:
      '<path d="M6 10c14 2 40 2 52 0M6 28c14 2 40 2 52 0M6 46c14 2 40 2 52 0" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 14l8 12M30 14l8 12M44 14l8 12M16 32l8 12M30 32l8 12M44 32l8 12" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>',
    pleuralCavity:
      '<path d="M32 6C12 8 4 26 6 44c1 10 9 14 18 12 5-1 8-6 8-12V6z" fill="currentColor" fill-opacity=".3"/><path d="M30 12C16 14 10 28 12 42c1 7 7 10 14 8 3-1 4-4 4-8z" fill="currentColor"/><path d="M36 12c14 2 22 16 20 32-1 8-8 12-16 10" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    nutrient:
      '<rect x="8" y="22" width="48" height="22" rx="11" fill="currentColor"/><path d="M32 22h13a11 11 0 0 1 0 22H32z" fill="#fff" fill-opacity=".35"/>',


    lymphNodes:
      '<circle cx="20" cy="22" r="11" fill="currentColor"/><circle cx="42" cy="40" r="13" fill="currentColor"/><circle cx="18" cy="48" r="8" fill="currentColor"/><path d="M28 26c6 4 8 8 8 12" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"/>',
    thoracicCage:
      '<path d="M32 6v52" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M10 16c14 4 30 4 44 0M8 28c16 5 32 5 48 0M8 40c16 5 32 5 48 0M10 52c14 4 30 4 44 0" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>',
    sympathetic:
      '<path d="M32 6v52" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="14" r="6" fill="currentColor"/><circle cx="32" cy="32" r="6" fill="currentColor"/><circle cx="32" cy="50" r="6" fill="currentColor"/><path d="M32 14h16M32 32h18M32 50h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    parasympathetic:
      '<circle cx="16" cy="20" r="7" fill="currentColor"/><path d="M23 22c10 4 14 12 14 22" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="40" cy="46" r="6" fill="currentColor"/><path d="M40 52c0 6 6 8 12 8" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="56" cy="60" r="6" fill="currentColor"/>',
    entericNervousSystem:
      '<rect x="6" y="22" width="52" height="22" rx="11" fill="currentColor" fill-opacity=".35"/><path d="M12 26h40M12 40h40" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="33" r="4" fill="currentColor"/><circle cx="32" cy="33" r="4" fill="currentColor"/><circle cx="44" cy="33" r="4" fill="currentColor"/>',

    limbicSystem:
      '<path d="M10 34c0-14 12-24 24-24s20 8 20 20c0 10-8 14-14 14-8 0-10-6-16-6s-14 2-14-4z" fill="currentColor" fill-opacity=".4"/><circle cx="24" cy="38" r="7" fill="currentColor"/><path d="M34 30c8-6 18-4 20 4" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="24" r="5" fill="currentColor"/>',
    frontalLobe:
      '<path d="M8 40C8 20 22 8 42 8c6 0 10 2 14 6v36H20c-8 0-12-4-12-10z" fill="currentColor"/>',
    parietalLobe:
      '<path d="M6 36C10 18 26 8 44 10c8 1 12 4 14 8-4 10-4 18 0 28H10c-4-4-5-8-4-10z" fill="currentColor"/>',
    occipitalLobe:
      '<path d="M54 10c-18 0-34 12-34 30 0 10 6 16 14 16 10 0 20-6 26-16 4-8 0-20-6-30z" fill="currentColor"/>',
    temporalLobe:
      '<path d="M6 30c10-4 26-6 40-2 8 2 12 8 12 14 0 8-8 12-20 12-14 0-26-8-32-24z" fill="currentColor"/>',

    endometrium:
      '<path d="M18 14c14-8 50-8 64 0 4 2 4 6 0 8-14 8-50 8-64 0-4-2-4-6 0-8z" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/><path d="M22 28c14 6 44 6 58 0" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M32 38c6 4 20 4 26 0" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>',
    vagina:
      '<path d="M22 8h20l4 34c1 8-1 12-14 12s-15-4-14-12z" fill="currentColor"/><path d="M26 16v28M38 16v28" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>',
    epididymis:
      '<path d="M46 12c10 2 14 10 12 20-2 10-10 18-22 22-8 3-16 0-18-6" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="28" cy="46" r="10" fill="currentColor"/>',
    vasDeferens:
      '<path d="M8 52c14 4 24-2 26-12 2-12 12-20 22-16" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="52" r="5" fill="currentColor"/><circle cx="56" cy="24" r="5" fill="currentColor"/>',
    seminalVesicle:
      '<path d="M8 24c10-10 22-10 30 0 6 8 14 10 18 6 4-5 0-12-6-12" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M14 34c8 6 18 6 26 0" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/>',
    placenta:
      '<circle cx="32" cy="32" r="24" fill="currentColor"/><circle cx="32" cy="32" r="15" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3.4"/><path d="M32 8v48M8 32h48M15 15l34 34M49 15L15 49" stroke="#fff" stroke-opacity=".35" stroke-width="2.6"/>',
    umbilicalCord:
      '<path d="M10 8c10 8 6 18 16 24 8 5 18 2 24 10 4 6 2 14 4 20" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 10c8 7 5 16 14 22" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>',
    amnioticSac:
      '<path d="M32 6C16 6 6 20 6 34s10 24 26 24 26-10 26-24S48 6 32 6z" fill="currentColor" fill-opacity=".35"/><path d="M32 12C20 12 12 22 12 34s8 20 20 20 20-8 20-20-8-22-20-22z" fill="currentColor"/><path d="M22 26c4-4 12-6 18-2" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/>',
    fetus:
      '<circle cx="34" cy="20" r="11" fill="currentColor"/><path d="M34 31c8 0 13 6 13 14 0 6-3 10-7 13l3 6h-7l-2-5h-6l-2 5h-7l3-6c-4-3-7-7-7-13 0-8 5-14 13-14z" fill="currentColor"/><path d="M24 38c-4 2-6 6-6 10" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>',
    myometrium:
      '<path d="M32 6C18 6 8 18 8 34c0 14 10 24 24 24s24-10 24-24C56 18 46 6 32 6z" fill="none" stroke="currentColor" stroke-width="8"/><path d="M32 14c-10 0-18 9-18 20s8 20 18 20 18-9 18-20-8-20-18-20z" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>',
    renalCortex:
      '<circle cx="32" cy="32" r="26" fill="currentColor" fill-opacity=".35"/><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="32" cy="32" r="12" fill="currentColor" fill-opacity=".5"/>',
    renalMedulla:
      '<path d="M32 8l12 24H20zM12 22l8 20H4zM52 22l8 20H44z" fill="currentColor"/><path d="M8 50h48" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
    renalPelvis:
      '<path d="M32 6c-6 0-10 4-10 10 0 8 10 14 10 24v14h0M32 40v18" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M22 18l-10-4M42 18l10-4" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
    renalArtery:
      '<path d="M6 32h40" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M40 20l16 12-16 12z" fill="currentColor"/>',
    renalVein:
      '<path d="M58 32H18" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M24 20L8 32l16 12z" fill="currentColor" fill-opacity=".6"/>',
    glomerulus:
      '<circle cx="30" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="4" stroke-opacity=".6"/><path d="M18 40c4-14 12-18 18-10s-6 18 2 14 10-12 6-18" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 32h10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
    nephron:
      '<circle cx="14" cy="16" r="9" fill="currentColor"/><path d="M20 22c8 6 14 4 16 16v16c0 4 6 4 6 0V26c0-8 8-10 12-4" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>',
    loopHenle:
      '<path d="M18 6v42c0 10 20 10 20 0V18" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M38 18c6-4 10-2 14 4" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>',
    collectingDuct:
      '<path d="M10 10c10 6 14 14 16 22M54 10c-10 6-14 14-16 22M32 8c0 12 0 24 0 50" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M26 32c4 4 8 4 12 0" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>',
    /* nervous */
    brain:
      '<path d="M32 8c-11 0-19 7-19 16 0 5-5 7-5 14 0 9 8 16 18 16 2 0 4 0 6-1 2 1 4 1 6 1 10 0 18-7 18-16 0-7-5-9-5-14 0-9-8-16-19-16z" fill="currentColor"/>' +
      '<path d="M32 10v42" stroke="#fff" stroke-opacity=".45" stroke-width="2.6"/>' +
      '<path d="M24 22c4 2 4 6 0 8M40 22c-4 2-4 6 0 8M25 38c4 1 4 5 0 7M40 38c-4 1-4 5 0 7" stroke="#fff" stroke-opacity=".4" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    cerebellum:
      '<circle cx="32" cy="32" r="19" fill="currentColor"/>' +
      '<path d="M16 25h32M15 32h34M18 39h28M22 46h20" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>',
    brainstem:
      '<path d="M26 6h12v16l7 11c3 5 4 8 4 12 0 8-6 12-17 12s-17-4-17-12c0-4 1-7 4-12l7-11z" fill="currentColor"/>' +
      '<path d="M22 40c6 3 14 3 20 0" stroke="#fff" stroke-opacity=".45" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    spinalCord:
      '<rect x="26" y="4" width="12" height="56" rx="6" fill="currentColor"/>' +
      '<path d="M26 16h12M26 26h12M26 36h12M26 46h12" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>' +
      '<path d="M26 12l-9-6M38 12l9-6" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    peripheralNerves:
      '<path d="M32 4v20M32 24l-15 13M32 24l15 13M17 37v15M47 37v15M32 24v28" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="17" cy="55" r="4" fill="currentColor"/><circle cx="47" cy="55" r="4" fill="currentColor"/><circle cx="32" cy="55" r="4" fill="currentColor"/>',
    neuron:
      '<circle cx="26" cy="24" r="11" fill="currentColor"/>' +
      '<path d="M26 13V5M15 24H7M18 16l-6-6M34 16l6-6M36 28c9 2 13 9 21 12" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="59" cy="41" r="4" fill="currentColor"/>',

    /* circulatory */
    heart:
      '<path d="M32 57S6 43 6 25C6 15 14 8 23 8c4 0 7 2 9 5 2-3 5-5 9-5 9 0 17 7 17 17 0 18-26 32-26 32z" fill="currentColor"/>' +
      '<path d="M18 18c-4 2-6 6-6 10" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>',
    arteries:
      '<path d="M10 54c11-6 15-16 17-24 2-8 8-15 19-17" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M27 30c-6 0-10-4-12-11M40 18c1-7 5-11 11-13" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>',
    veins:
      '<path d="M10 54c11-6 15-16 17-24 2-8 8-15 19-17" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M27 30c-6 0-10-4-12-11M40 18c1-7 5-11 11-13" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M14 40l8 8M34 26l8 6" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>',
    capillaries:
      '<path d="M6 22c8 0 10 8 18 8s10-8 18-8 10 6 16 6M6 42c8 0 12-6 20-6s10 8 18 8 8-4 12-4M22 6v52M42 6v52" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    redBloodCells:
      '<circle cx="21" cy="25" r="13" fill="currentColor"/>' +
      '<circle cx="44" cy="20" r="9" fill="currentColor" opacity=".8"/>' +
      '<circle cx="35" cy="45" r="11" fill="currentColor" opacity=".9"/>' +
      '<circle cx="21" cy="25" r="5" fill="#fff" opacity=".35"/>' +
      '<circle cx="35" cy="45" r="4" fill="#fff" opacity=".3"/>',
    whiteBloodCells:
      '<circle cx="32" cy="32" r="19" fill="currentColor"/>' +
      '<circle cx="32" cy="32" r="11" fill="#fff" opacity=".4"/>' +
      '<circle cx="24" cy="26" r="4" fill="#fff" opacity=".45"/>' +
      '<circle cx="39" cy="37" r="5" fill="#fff" opacity=".4"/>',

    /* respiratory */
    nose:
      '<path d="M32 6c-3 11-5 19-10 26-4 6-1 11 6 11h9c7 0 10-5 6-11-5-7-8-15-11-26z" fill="currentColor"/>' +
      '<path d="M28 43c2 2 6 2 8 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>',
    larynx:
      '<rect x="20" y="9" width="24" height="46" rx="11" fill="currentColor"/>' +
      '<path d="M20 26h24M20 39h24" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>',
    trachea:
      '<rect x="25" y="5" width="14" height="54" rx="7" fill="currentColor"/>' +
      '<path d="M25 16h14M25 27h14M25 38h14M25 49h14" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>',
    bronchi:
      '<path d="M32 5v17M32 22c-9 1-15 7-17 16M32 22c9 1 15 7 17 16" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M15 46c-2 4-3 8-3 12M49 46c2 4 3 8 3 12" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>',
    lungs:
      '<rect x="28" y="3" width="8" height="20" rx="4" fill="currentColor"/>' +
      '<path d="M29 12c0 9-1 16-5 22-6 8-14 13-14 21 0 6 6 8 12 4 8-5 12-14 12-26z" fill="currentColor"/>' +
      '<path d="M35 12c0 9 1 16 5 22 6 8 14 13 14 21 0 6-6 8-12 4-8-5-12-14-12-26z" fill="currentColor"/>',
    alveoli:
      '<path d="M32 60V40" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="22" cy="24" r="11" fill="currentColor"/>' +
      '<circle cx="43" cy="21" r="9" fill="currentColor" opacity=".85"/>' +
      '<circle cx="31" cy="43" r="11" fill="currentColor"/>' +
      '<circle cx="49" cy="41" r="8" fill="currentColor" opacity=".85"/>',
    diaphragm:
      '<path d="M7 38c11-16 39-16 50 0" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<path d="M14 49h36" stroke="currentColor" stroke-width="4" stroke-opacity=".55" stroke-linecap="round"/>',

    /* excretory */
    kidneys:
      '<path d="M26 8c-10 0-17 10-17 24s7 24 17 24c6 0 9-4 9-10 0-5-2-7-2-14s2-9 2-14c0-6-3-10-9-10z" fill="currentColor"/>' +
      '<path d="M43 14c9 2 14 10 14 18s-5 16-14 18" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M27 22c4 4 4 16 0 20" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>',
    ureters:
      '<path d="M18 6c0 14 6 22 13 30M46 6c0 14-6 22-13 30" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="18" cy="6" r="5" fill="currentColor"/><circle cx="46" cy="6" r="5" fill="currentColor"/>',
    bladder:
      '<path d="M32 10c-13 0-21 9-21 20 0 12 9 21 21 21s21-9 21-21c0-11-8-20-21-20z" fill="currentColor"/>' +
      '<path d="M32 51v8" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M22 26c4-5 16-5 20 0" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>',
    urethra:
      '<rect x="27" y="6" width="10" height="46" rx="5" fill="currentColor"/>' +
      '<path d="M27 26h10M27 38h10" stroke="#fff" stroke-opacity=".5" stroke-width="2.6"/>',
    skin:
      '<path d="M4 18c10-9 18 7 28-2s18 7 28-2" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M4 32c10-9 18 7 28-2s18 7 28-2" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/>' +
      '<path d="M4 46c10-9 18 7 28-2s18 7 28-2" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>',

    /* reproduction and development */
    ovary:
      '<ellipse cx="32" cy="34" rx="16" ry="21" fill="currentColor"/>' +
      '<circle cx="26" cy="26" r="4" fill="#fff" opacity=".55"/>' +
      '<circle cx="37" cy="36" r="5" fill="#fff" opacity=".45"/>' +
      '<circle cx="27" cy="46" r="3.5" fill="#fff" opacity=".4"/>',
    fallopianTube:
      '<path d="M6 50c0-18 12-30 28-30 10 0 17 5 21 13" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M55 33l-9 1M55 33l-1-9M48 40l-6-3" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>',
    uterus:
      '<path d="M32 8c-6 0-9 4-9 10 0 6-2 8-5 12-4 5-5 9-5 14 0 8 8 14 19 14s19-6 19-14c0-5-1-9-5-14-3-4-5-6-5-12 0-6-3-10-9-10z" fill="currentColor"/>' +
      '<path d="M32 20v34" stroke="#fff" stroke-opacity=".4" stroke-width="2.6"/>',
    cervix:
      '<circle cx="32" cy="30" r="16" fill="currentColor"/>' +
      '<circle cx="32" cy="30" r="7" fill="#fff" opacity=".55"/>' +
      '<path d="M32 46v12" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
    prostate:
      '<path d="M32 14c-13 0-21 8-21 18s8 18 21 18 21-8 21-18-8-18-21-18z" fill="currentColor"/>' +
      '<path d="M32 22v22" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>' +
      '<path d="M32 50v8" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
    testis:
      '<ellipse cx="24" cy="30" rx="13" ry="16" fill="currentColor"/>' +
      '<ellipse cx="43" cy="35" rx="11" ry="14" fill="currentColor" opacity=".85"/>' +
      '<path d="M24 14c0-6 8-8 12-4M43 21c2-5 9-4 11 1" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>'
  };

  var SYSTEMS = [
    {
      id: 'digestive',
      name: 'Digestive System + Nutrition',
      short: 'Digestive',
      badge: 'stomach',
      color: '#f59e0b',
      color2: '#fb923c',
      blurb: 'Break food down and take in the nutrients your cells run on.',
      /* A body-region drawing instead of the full silhouette: the tract starts at
         the mouth, so the head and trunk are both in frame. */
      stage: { aspect: 1.5 },
      organs: [
        { id: 'mouth', name: 'Mouth', icon: 'mouth', x: 50, y: 13,
          fn: 'Chews food into a bolus and mixes it with saliva. Carbohydrate digestion starts here because saliva carries amylase.' },
        { id: 'salivaryGlands', name: 'Salivary Glands', icon: 'salivaryGlands', x: 50, y: 24,
          fn: 'Secrete saliva with salivary amylase, which starts starch digestion (starch to maltose). The figure labels the parotid, sublingual and submandibular glands.' },
        { id: 'esophagus', name: 'Oesophagus', icon: 'esophagus', x: 50, y: 38,
          fn: 'A muscular tube that carries the bolus from the pharynx to the stomach by peristalsis, once the lower oesophageal sphincter relaxes.' },
        { id: 'liver', name: 'Liver', icon: 'liver', x: 35, y: 46,
          fn: 'Makes bile from cholesterol, receives the nutrient-rich blood coming from the intestine, and stores glucose as glycogen.' },
        { id: 'stomach', name: 'Stomach', icon: 'stomach', x: 64, y: 47,
          fn: 'Churns food with gastric juice into chyme. HCl holds pH 1-3, kills swallowed microbes and activates pepsinogen into pepsin, while mucus coats the wall so the acid does not digest it.' },
        { id: 'gallbladder', name: 'Gallbladder', icon: 'gallbladder', x: 41, y: 57,
          fn: 'Stores bile and sends it through the common bile duct into the duodenum, where bile emulsifies fat.' },
        { id: 'pancreas', name: 'Pancreas', icon: 'pancreas', x: 55, y: 58,
          fn: 'Releases digestive enzymes as zymogens (trypsinogen, activated by enterokinase in the duodenum) plus bicarbonate that neutralises chyme.' },
        { id: 'smallIntestine', name: 'Small Intestine', icon: 'smallIntestine', x: 50, y: 69,
          fn: 'The main site of digestion and absorption: over 6 m long with about 550 m2 of surface, absorbing amino acids and sugars by sodium cotransport and packaging fats into chylomicrons.' },
        { id: 'largeIntestine', name: 'Large Intestine', icon: 'largeIntestine', x: 66, y: 72,
          fn: 'The colon absorbs water and ions to turn indigestible material into semisolid faeces, and hosts bacteria that make vitamin K and biotin.' },
        { id: 'appendix', name: 'Appendix', icon: 'appendix', x: 36, y: 74,
          fn: 'A small blind-ended pouch at the start of the large intestine. It is labelled in the course figure, but the lectures give it no function.' },
        { id: 'rectum', name: 'Rectum', icon: 'rectum', x: 50, y: 81,
          fn: 'Stores stool until it is ready to leave the body.' },
        { id: 'anus', name: 'Anus', icon: 'anus', x: 50, y: 90,
          fn: 'The ring of muscle at the end of the tract that controls the release of stool.' }
      ]
    },
    {
      id: 'nervous',
      name: 'Nervous System',
      short: 'Nervous',
      badge: 'brain',
      color: '#7c3aed',
      color2: '#a78bfa',
      blurb: 'Sense the world, decide, and send the orders.',
      rounds: [
        { name: 'The brain', art: 'nervous-brain', intro: 'Place the regions of the brain and the spinal cord.' },
        { name: 'The neuron', art: 'nervous-neuron', intro: 'Now follow one neuron from its dendrites to the muscle.' },
        { name: 'Support cells and nerves', art: 'nervous-support', intro: 'The support cells and the nerve.' },
        { name: 'Autonomic divisions', art: 'nervous-autonomic', intro: 'The divisions that run the body without you.' },
        { name: 'Lobes of the cerebrum', art: 'nervous-lobes', intro: 'Last round: the four lobes of the cerebral cortex.' }
      ],
      organs: [
        { id: 'brain', name: 'Cerebrum', icon: 'brain', round: 0, x: 30.0, y: 14.1,
          fn: 'Surface layer of grey matter (cortex) over the cerebrum and the site of voluntary acts, speech, learning, memory and emotion. It has four lobes: frontal, parietal, occipital and temporal.' },
        { id: 'corpusCallosum', name: 'Corpus Callosum', icon: 'corpusCallosum', round: 0, x: 50.0, y: 22.2,
          fn: 'A band of fibres joining the two cerebral hemispheres. Cutting it reduces the severity of epileptic flare-ups.' },
        { id: 'basalNuclei', name: 'Basal Nuclei', icon: 'basalNuclei', round: 0, x: 32.5, y: 29.6,
          fn: 'Nuclei around the thalamus, beneath the cortex, involved in planning and in starting or inhibiting movements.' },
        { id: 'thalamus', name: 'Thalamus', icon: 'thalamus', round: 0, x: 50.0, y: 34.1,
          fn: 'Relays sensory information to the cerebrum, receives input from all sensory systems, takes part in pain perception and relays motor instructions from the cortex to the spinal cord.' },
        { id: 'hippocampus', name: 'Hippocampus', icon: 'hippocampus', round: 0, x: 68.0, y: 37.0,
          fn: 'Part of the limbic system: forms memories for locations, facts and sequences of events.' },
        { id: 'amygdala', name: 'Amygdala', icon: 'amygdala', round: 0, x: 32.0, y: 40.7,
          fn: 'Part of the limbic system: understanding and emotions.' },
        { id: 'olfactoryBulb', name: 'Olfactory Bulb', icon: 'olfactoryBulb', round: 0, x: 14, y: 52,
          fn: 'Part of the limbic system: carries information about smell. The limbic system as a whole handles emotion, learning, memory and smell.' },
        { id: 'hypothalamus', name: 'Hypothalamus', icon: 'hypothalamus', round: 0, x: 50.0, y: 45.2,
          fn: 'The master clock of the CNS: controls gastrointestinal and reproductive functions and is important for homeostasis and the control of behaviour.' },
        { id: 'midbrain', name: 'Midbrain', icon: 'midbrain', round: 0, x: 50.0, y: 56.3,
          fn: 'Processes several kinds of sensory input (vision, smell, hearing) and carries tracts that pass information to other brain regions.' },
        { id: 'cerebellum', name: 'Cerebellum', icon: 'cerebellum', round: 0, x: 75.0, y: 57.4,
          fn: 'Monitors and coordinates body movements and maintains balance and hand-eye coordination.' },
        { id: 'pons', name: 'Pons', icon: 'pons', round: 0, x: 50.0, y: 67.4,
          fn: 'With the cerebellum, receives sensory input from the cortex, spinal cord, and hearing and visual areas; helps maintain balance and hand-eye movements.' },
        { id: 'medulla', name: 'Medulla Oblongata', icon: 'medulla', round: 0, x: 50.0, y: 78.5,
          fn: 'Brain-stem region that coordinates basic reflexes and the bodily functions that maintain homeostasis, and maintains alertness and sleep.' },
        { id: 'spinalCord', name: 'Spinal Cord', icon: 'spinalCord', round: 0, x: 50.0, y: 90.4,
          fn: 'With the brain, forms the central nervous system and carries information between the CNS and the body. Reflexes are produced here.' },
        { id: 'dendrites', name: 'Dendrites', icon: 'dendrites', round: 1, x: 50.0, y: 6.9,
          fn: 'Receive signals and carry them toward the cell body.' },
        { id: 'cellBody', name: 'Cell Body', icon: 'cellBody', round: 1, x: 50.0, y: 17.2,
          fn: 'Holds the nucleus and conducts inputs from the synapses toward the axon hillock. Synapses closer to the cell body have more influence because potentials fade as they spread.' },
        { id: 'axonHillock', name: 'Axon Hillock', icon: 'axonHillock', round: 1, x: 50.0, y: 27.6,
          fn: 'The unmyelinated base of the axon, rich in voltage-gated channels. Summed input is compared with threshold here, so this is where the action potential starts.' },
        { id: 'axon', name: 'Axon', icon: 'axon', round: 1, x: 50.0, y: 37.9,
          fn: 'Usually carries information away from the cell body to target cells, which may be neurons, muscle cells or gland cells.' },
        { id: 'myelinSheath', name: 'Myelin Sheath', icon: 'myelin', round: 1, x: 50.0, y: 48.3,
          fn: 'An insulating covering made by Schwann cells in the PNS and oligodendrocytes in the CNS. Charged ions cannot cross the wrapped regions.' },
        { id: 'nodesOfRanvier', name: 'Nodes of Ranvier', icon: 'nodesOfRanvier', round: 1, x: 50.0, y: 58.6,
          fn: 'Regular gaps in the myelin where ion channels cluster, so the action potential jumps from node to node (saltatory conduction).' },
        { id: 'axonTerminals', name: 'Axon Terminals', icon: 'axonTerminals', round: 1, x: 50.0, y: 69.0,
          fn: 'Swellings at the tips of the axon, very close to the target cell. The nerve impulse here releases neurotransmitter into the synapse.' },
        { id: 'synapse', name: 'Synapse', icon: 'synapse', round: 1, x: 50.0, y: 79.3,
          fn: 'The junction where an electrical or chemical message passes from the presynaptic cell to the postsynaptic cell.' },
        { id: 'motorEndPlate', name: 'Motor End Plate', icon: 'motorEndPlate', round: 1, x: 50.0, y: 89.7,
          fn: 'The part of the muscle cell membrane at the neuromuscular junction, with acetylcholine-gated channels that let Na+ and K+ through.' },
        { id: 'astrocyte', name: 'Astrocytes', icon: 'astrocyte', round: 2, x: 26.0, y: 20.0,
          fn: 'Star-shaped glia that help form the blood-brain barrier with tight junctions around the brain\'s smallest vessels. The barrier lets fat-soluble molecules such as alcohol through.' },
        { id: 'microglia', name: 'Microglia', icon: 'microglia', round: 2, x: 75.0, y: 20.0,
          fn: 'The immune cells of the brain. They are needed because the humoral immune system usually cannot cross the blood-brain barrier.' },
        { id: 'oligodendrocyte', name: 'Oligodendrocytes', icon: 'oligodendrocyte', round: 2, x: 26.0, y: 51.9,
          fn: 'Glial cells that wrap axons in the CNS with myelin for electrical insulation.' },
        { id: 'schwannCells', name: 'Schwann Cells', icon: 'schwannCells', round: 2, x: 75.0, y: 51.9,
          fn: 'Glial cells that wrap axons in the peripheral nervous system with myelin for electrical insulation.' },
        { id: 'peripheralNerves', name: 'Nerve', icon: 'peripheralNerves', round: 2, x: 50.0, y: 82.7,
          fn: 'A bundle of axons carrying information. Cranial and spinal nerves make up the peripheral nervous system.' },
        { id: 'sympatheticDivision', name: 'Sympathetic Division', icon: 'sympathetic', round: 3, x: 25.0, y: 17.7,
          fn: 'The autonomic output that drives fight-or-flight: it raises heart and breathing rates, raises blood pressure and redirects blood to the muscles.' },
        { id: 'parasympatheticDivision', name: 'Parasympathetic Division', icon: 'parasympathetic', round: 3, x: 75.0, y: 26.9,
          fn: 'The opposing autonomic division, distinguished by its anatomy, neurotransmitters and actions. It slows the heart and stimulates digestion.' },
        { id: 'entericNervousSystem', name: 'Enteric Nervous System', icon: 'entericNervousSystem', round: 3, x: 50.0, y: 76.9,
          fn: 'The nervous system of the gut wall. It can run local reflexes on its own while the sympathetic and parasympathetic divisions adjust it.' },
        { id: 'limbicSystem', name: 'Limbic System', icon: 'limbicSystem', round: 0, x: 84.0, y: 18.5,
          fn: 'Forms and expresses emotions, and is involved in learning, memory and the perception of smells. The amygdala, hippocampus and olfactory bulb are parts of it.' },
        { id: 'frontalLobe', name: 'Frontal Lobe', icon: 'frontalLobe', round: 4, x: 76.0, y: 39.0,
          fn: 'One of the four lobes of the cerebral cortex: frontal, parietal, occipital and temporal. The cortex is the site of voluntary acts, speech, learning, memory and emotion.' },
        { id: 'parietalLobe', name: 'Parietal Lobe', icon: 'parietalLobe', round: 4, x: 46.0, y: 25.0,
          fn: 'One of the four lobes of the cerebral cortex: frontal, parietal, occipital and temporal. The cortex is the site of voluntary acts, speech, learning, memory and emotion.' },
        { id: 'occipitalLobe', name: 'Occipital Lobe', icon: 'occipitalLobe', round: 4, x: 17.0, y: 50.0,
          fn: 'One of the four lobes of the cerebral cortex: frontal, parietal, occipital and temporal. The cortex is the site of voluntary acts, speech, learning, memory and emotion.' },
        { id: 'temporalLobe', name: 'Temporal Lobe', icon: 'temporalLobe', round: 4, x: 55.0, y: 69.0,
          fn: 'One of the four lobes of the cerebral cortex: frontal, parietal, occipital and temporal. The cortex is the site of voluntary acts, speech, learning, memory and emotion.' }
      ]
    },
    {
      id: 'circulatory',
      name: 'Circulatory System',
      short: 'Circulatory',
      badge: 'heart',
      color: '#e11d48',
      color2: '#fb7185',
      blurb: 'Pump blood, oxygen and nutrients around the body.',
      rounds: [
        { name: 'The heart and its vessels', art: 'circulatory-heart', intro: 'Place the chambers, valves, vessels and conduction system of the heart.' },
        { name: 'The circuit', art: 'circulatory-circuit', intro: 'Now follow the blood around the body.' }
      ],
      organs: [
        { id: 'venaeCavae', name: 'Venae Cavae', icon: 'venaeCavae', round: 0, x: 20.0, y: 14.3,
          fn: 'The superior and inferior venae cavae return blood from the body to the right atrium.' },
        { id: 'aorta', name: 'Aorta', icon: 'aorta', round: 0, x: 50.0, y: 8.6,
          fn: 'The main artery, carrying oxygenated blood from the left ventricle to the body.' },
        { id: 'pulmonaryArtery', name: 'Pulmonary Artery', icon: 'pulmonaryArtery', round: 0, x: 70.0, y: 18.6,
          fn: 'The one artery that carries deoxygenated blood, from the right ventricle to the lungs.' },
        { id: 'pulmonaryVeins', name: 'Pulmonary Veins', icon: 'pulmonaryVeins', round: 0, x: 86.0, y: 32.9,
          fn: 'The one set of veins that carries oxygenated blood, from the lungs to the left atrium.' },
        { id: 'saNode', name: 'Sinoatrial Node', icon: 'saNode', round: 0, x: 32.0, y: 25.0,
          fn: 'The primary pacemaker. Its resting potential is less negative and unstable, so the cells drift to threshold on their own and fire the heartbeat.' },
        { id: 'semilunarValves', name: 'Pulmonary and Aortic Valves', icon: 'semilunarValves', round: 0, x: 50.0, y: 20.0,
          fn: 'Prevent blood flowing back from the arteries into the ventricles.' },
        { id: 'rightAtrium', name: 'Right Atrium', icon: 'rightAtrium', round: 0, x: 25.0, y: 37.1,
          fn: 'Receives deoxygenated blood from the superior and inferior venae cavae.' },
        { id: 'avNode', name: 'Atrioventricular Node', icon: 'avNode', round: 0, x: 44.0, y: 36.4,
          fn: 'Stimulated by atrial depolarisation, then fires after a slight delay. The delay makes the atria contract before the ventricles.' },
        { id: 'leftAtrium', name: 'Left Atrium', icon: 'leftAtrium', round: 0, x: 70.0, y: 34.3,
          fn: 'Receives oxygenated blood from the pulmonary veins.' },
        { id: 'avValves', name: 'Atrioventricular Valves', icon: 'avValves', round: 0, x: 63.0, y: 45.7,
          fn: 'Sit between the atria and ventricles and stop blood flowing back into the atria when the ventricles contract.' },
        { id: 'bundleOfHis', name: 'Bundle of His', icon: 'bundleOfHis', round: 0, x: 48.0, y: 50.0,
          fn: 'The fibre bundle that carries the impulse from the AV node into the ventricular mass, where it spreads as Purkinje fibres.' },
        { id: 'rightVentricle', name: 'Right Ventricle', icon: 'rightVentricle', round: 0, x: 28.0, y: 57.1,
          fn: 'Sends deoxygenated blood through the pulmonary artery to the lungs.' },
        { id: 'leftVentricle', name: 'Left Ventricle', icon: 'leftVentricle', round: 0, x: 70.0, y: 58.6,
          fn: 'Sends oxygenated blood through the aorta to the body. It is more muscular than the right because systemic resistance is much greater.' },
        { id: 'purkinjeFibres', name: 'Purkinje Fibres', icon: 'purkinjeFibres', round: 0, x: 49.0, y: 64.3,
          fn: 'Distribute the action potential evenly through the ventricular muscle.' },
        { id: 'heart', name: 'Heart', icon: 'heart', round: 1, x: 50.0, y: 11.9,
          fn: 'The pump: two pumps in one, the right side serving the pulmonary circuit and the left side the systemic circuit.' },
        { id: 'arteries', name: 'Arteries', icon: 'arteries', round: 1, x: 80.0, y: 23.0,
          fn: 'Resistance vessels. Elastic walls withstand high pressure and squeeze blood along by elastic rebound.' },
        { id: 'arterioles', name: 'Arterioles', icon: 'arterioles', round: 1, x: 81.0, y: 37.8,
          fn: 'Smooth muscle changes their diameter to redistribute blood and adjust pressure, under neuronal and hormonal control.' },
        { id: 'capillaries', name: 'Capillaries', icon: 'capillaries', round: 1, x: 50.0, y: 70.4,
          fn: 'A single layer of cells between arterioles and venules, and the site of exchange. Slow flow and a huge total cross-sectional area drop the pressure.' },
        { id: 'venules', name: 'Venules', icon: 'venules', round: 1, x: 19.0, y: 37.8,
          fn: 'Collect blood from the capillaries and pass it to the veins.' },
        { id: 'veins', name: 'Veins', icon: 'veins', round: 1, x: 19.0, y: 23.0,
          fn: 'Capacitance vessels that store blood at very low pressure. One-way valves and squeezing by skeletal muscle return blood to the heart.' },
        { id: 'lymphatics', name: 'Lymphatic System', icon: 'lymphatics', round: 1, x: 50.0, y: 42.6,
          fn: 'Moves tissue fluid that collects outside capillaries into the thoracic ducts, which empty into large veins at the base of the neck. Lymph nodes filter microbes and make lymphocytes.' },
        { id: 'redBloodCells', name: 'Red Blood Cells', icon: 'redBloodCells', round: 1, x: 80.0, y: 55.6,
          fn: 'Disc-shaped cells packed with haemoglobin that carry oxygen from the lungs to every cell. Haemoglobin has 60 times the oxygen capacity of plasma.' },
        { id: 'whiteBloodCells', name: 'White Blood Cells', icon: 'whiteBloodCells', round: 1, x: 20.0, y: 55.6,
          fn: 'Immune cells that hunt germs and clear damaged cells out of the blood.' },
        { id: 'lymphNodes', name: 'Lymph Nodes', icon: 'lymphNodes', round: 1, x: 36, y: 54.1,
          fn: 'Bean-shaped filters along the lymph vessels. They trap microbes with phagocytic cells and are major sites of lymphocyte production.' }
      ]
    },
    {
      id: 'respiratory',
      name: 'Respiratory System',
      short: 'Respiratory',
      badge: 'lungs',
      color: '#0ea5e9',
      color2: '#22d3ee',
      blurb: 'Take in oxygen and get rid of carbon dioxide.',
      rounds: [
        { name: 'The airway', art: 'respiratory-airway', intro: 'Place the upper airway, from the nose to the bronchi.' },
        { name: 'Gas exchange', art: 'respiratory-torso', intro: 'Now the lungs and the muscles that move air.' }
      ],
      organs: [
        { id: 'nose', name: 'Nasal Cavity', icon: 'nose', round: 0, x: 50.0, y: 10.0,
          fn: 'The entry for air. The nasal cavity or the oral cavity comes first in the human air pathway.' },
        { id: 'pharynx', name: 'Pharynx', icon: 'pharynx', round: 0, x: 50.0, y: 28.5,
          fn: 'The shared region where the mouth cavity and the nasal passages join, so it is a route for both food and air.' },
        { id: 'larynx', name: 'Larynx', icon: 'larynx', round: 0, x: 50.0, y: 45.4,
          fn: 'The voice box, leading into the trachea.' },
        { id: 'trachea', name: 'Trachea', icon: 'trachea', round: 0, x: 50.0, y: 61.5,
          fn: 'An airway kept open by rings of cartilage, branching into the two bronchi.' },
        { id: 'bronchi', name: 'Bronchi', icon: 'bronchi', round: 0, x: 50.0, y: 78.5,
          fn: 'Two cartilage-supported branches of the trachea that branch again and again into bronchioles.' },
        { id: 'intercostalMuscles', name: 'Intercostal Muscles', icon: 'intercostalMuscles', round: 1, x: 24.0, y: 40.0,
          fn: 'External intercostals lift the ribs and expand the chest on inhalation. Internal intercostals shrink it and increase the air breathed out.' },
        { id: 'thoracicCage', name: 'Ribs and Thoracic Cavity', icon: 'thoracicCage', round: 1, x: 24.0, y: 60.0,
          fn: 'The bony boundary of the thoracic cavity. Breathing works by changing the volume of this cavity, so the ribs and the muscles between them set how much air moves.' },
        { id: 'lungs', name: 'Lungs', icon: 'lungs', round: 1, x: 75.0, y: 36.7,
          fn: 'Fill with air and swap oxygen into the blood while carbon dioxide leaves it. Diffusion is the only means of exchange.' },
        { id: 'bronchioles', name: 'Bronchioles', icon: 'bronchioles', round: 1, x: 50.0, y: 43.3,
          fn: 'Fine branches of the bronchi, with smooth muscle around them, that end in the alveoli.' },
        { id: 'alveoli', name: 'Alveoli', icon: 'alveoli', round: 1, x: 76.0, y: 56.7,
          fn: 'Air sacs where gas exchange happens. Their huge surface area and very short diffusion path offset the inefficiency of tidal breathing, and wall cells make surfactant when stretched.' },
        { id: 'pleuralCavity', name: 'Pleural Cavity', icon: 'pleuralCavity', round: 1, x: 76.0, y: 71.7,
          fn: 'A separate closed cavity in which each lung is suspended, held at a slight negative pressure so the alveoli stay partly inflated between breaths.' },
        { id: 'diaphragm', name: 'Diaphragm', icon: 'diaphragm', round: 1, x: 50.0, y: 81.7,
          fn: 'The muscle at the floor of the chest. When it contracts it moves down, creating suction so air flows in; it rises again for exhalation.' }
      ]
    },
    {
      id: 'excretory',
      name: 'Excretory System',
      short: 'Excretory',
      badge: 'kidneys',
      color: '#0d9488',
      color2: '#2dd4bf',
      blurb: 'Filter the blood and remove the body\'s waste.',
      rounds: [
        { name: 'Urinary system', art: 'excretory-body', intro: 'Place the urinary system on the body.' },
        { name: 'Inside the kidney', art: 'excretory-kidney', intro: 'Now the parts inside the kidney.' }
      ],
      organs: [
        { id: 'kidneys', name: 'Kidneys', icon: 'kidneys', round: 0, x: 40, y: 29,
          fn: 'Filter the blood, remove urea and excess salts, and balance water and pH.' },
        { id: 'ureters', name: 'Ureters', icon: 'ureters', round: 0, x: 60, y: 35,
          fn: 'Two tubes that carry urine from each kidney down to the bladder.' },
        { id: 'bladder', name: 'Urinary Bladder', icon: 'bladder', round: 0, x: 50, y: 44,
          fn: 'A stretchy muscular sac that stores urine until it is released.' },
        { id: 'urethra', name: 'Urethra', icon: 'urethra', round: 0, x: 50, y: 54,
          fn: 'The tube that carries urine from the bladder out of the body.' },
        { id: 'skin', name: 'Skin', icon: 'skin', round: 0, x: 34, y: 62.5,
          fn: 'Sweat glands in the skin release water, salts and a little urea, and help control body temperature.' },
        { id: 'renalCortex', name: 'Renal Cortex', icon: 'renalCortex', round: 1, x: 50.0, y: 10.8,
          fn: 'The outer layer of the kidney. It holds the glomeruli and the first coiled parts of the nephrons, where blood is filtered.' },
        { id: 'renalMedulla', name: 'Renal Medulla', icon: 'renalMedulla', round: 1, x: 50.0, y: 23.8,
          fn: 'The inner region of the kidney, made of cone-shaped renal pyramids. It holds the loops of Henle and collecting ducts that concentrate the urine.' },
        { id: 'renalPelvis', name: 'Renal Pelvis', icon: 'renalPelvis', round: 1, x: 50.0, y: 36.9,
          fn: 'The funnel-shaped space at the centre of the kidney. It collects urine from the collecting ducts and passes it into the ureter.' },
        { id: 'renalArtery', name: 'Renal Artery', icon: 'renalArtery', round: 1, x: 18.0, y: 21.5,
          fn: 'Carries blood from the aorta into the kidney, which receives a large share of the heart\'s output.' },
        { id: 'renalVein', name: 'Renal Vein', icon: 'renalVein', round: 1, x: 18.0, y: 37.7,
          fn: 'Carries filtered blood out of the kidney and back towards the heart through the inferior vena cava.' },
        { id: 'glomerulus', name: 'Glomerulus', icon: 'glomerulus', round: 1, x: 18.0, y: 57.7,
          fn: 'A tight ball of capillaries inside Bowman\'s capsule. Blood pressure pushes water, salts, glucose and urea out of the blood here, while blood cells and large proteins stay in.' },
        { id: 'nephron', name: 'Nephron', icon: 'nephron', round: 1, x: 50.0, y: 57.7,
          fn: 'The working unit of the kidney, about a million in each. Each one filters blood, reabsorbs what the body needs and leaves the rest as urine.' },
        { id: 'loopHenle', name: 'Loop of Henle', icon: 'loopHenle', round: 1, x: 82.0, y: 57.7,
          fn: 'The hairpin part of the nephron that dips into the medulla. It builds a salty gradient that lets the kidney reabsorb water and make concentrated urine.' },
        { id: 'collectingDuct', name: 'Collecting Duct', icon: 'collectingDuct', round: 1, x: 50.0, y: 82.3,
          fn: 'Collects urine from many nephrons and carries it through the medulla to the renal pelvis, reabsorbing more water on the way.' }
      ]
    },
    {
      id: 'reproductive',
      name: 'Reproduction and Development',
      short: 'Reproduction',
      badge: 'uterus',
      color: '#db2777',
      color2: '#f472b6',
      blurb: 'Gametes, fertilisation, and the development of a new human.',
      rounds: [
        { name: 'Female organs', art: 'reproduction-female', intro: 'Place the female reproductive organs.' },
        { name: 'Male organs', art: 'reproduction-male', intro: 'Now the male reproductive organs.' },
        { name: 'Pregnancy', art: 'reproduction-pregnancy', intro: 'Finally, the structures that support a pregnancy.' }
      ],
      organs: [
        { id: 'ovary', name: 'Ovary', icon: 'ovary', round: 0, x: 13.0, y: 26.4,
          fn: 'Produces ova (eggs) by meiosis. One ovary releases an egg at each ovulation.' },
        { id: 'fallopianTube', name: 'Fallopian Tube', icon: 'fallopianTube', round: 0, x: 29.0, y: 34.3,
          fn: 'Carries the egg from the ovary towards the uterus. Fertilisation normally happens in its upper third, and cilia and smooth muscle move the egg along.' },
        { id: 'uterus', name: 'Uterus', icon: 'uterus', round: 0, x: 50.0, y: 46.4,
          fn: 'A muscular organ with a thick wall. The embryo implants in its lining and the fetus develops inside it.' },
        { id: 'endometrium', name: 'Endometrium', icon: 'endometrium', round: 0, x: 50.0, y: 56.4,
          fn: 'The lining of the uterus. It thickens each cycle, is shed during menstruation if no embryo implants, and supplies the embryo before the placenta forms.' },
        { id: 'cervix', name: 'Cervix', icon: 'cervix', round: 0, x: 50.0, y: 72.9,
          fn: 'The narrow neck of the uterus that opens into the vagina. It widens (dilates) during birth.' },
        { id: 'vagina', name: 'Vagina', icon: 'vagina', round: 0, x: 50.0, y: 87.9,
          fn: 'The muscular canal from the cervix to the outside. It receives the semen and is the birth canal.' },
        { id: 'testis', name: 'Testis', icon: 'testis', round: 1, x: 28.0, y: 75.4,
          fn: 'Produces sperm by meiosis. Sperm production needs a temperature slightly below body temperature, which is why the testes sit outside the body.' },
        { id: 'epididymis', name: 'Epididymis', icon: 'epididymis', round: 1, x: 20.0, y: 64.6,
          fn: 'A coiled tube on the back of the testis where sperm mature and are stored before ejaculation.' },
        { id: 'vasDeferens', name: 'Vas Deferens', icon: 'vasDeferens', round: 1, x: 43.0, y: 36.9,
          fn: 'The duct that carries sperm from the epididymis up past the bladder, where it joins the urethra.' },
        { id: 'seminalVesicle', name: 'Seminal Vesicle', icon: 'seminalVesicle', round: 1, x: 60.0, y: 30.0,
          fn: 'Adds fluid rich in fructose to the sperm, which supplies the energy they need to swim.' },
        { id: 'prostate', name: 'Prostate', icon: 'prostate', round: 1, x: 50.0, y: 47.7,
          fn: 'Adds fluid to the sperm to form semen and helps push it through the urethra. It wraps around the urethra below the bladder.' },
        { id: 'urethraMale', name: 'Urethra', icon: 'urethra', round: 1, x: 50.0, y: 68.5,
          fn: 'The tube that carries semen out of the body in the male, and urine from the bladder.' },
        { id: 'placenta', name: 'Placenta', icon: 'placenta', round: 2, x: 28.0, y: 27.9,
          fn: 'The organ where the fetal and maternal blood come close together. Oxygen and nutrients pass to the fetus and waste passes back, without the two bloods mixing.' },
        { id: 'umbilicalCord', name: 'Umbilical Cord', icon: 'umbilicalCord', round: 2, x: 37.0, y: 40.0,
          fn: 'Carries the two umbilical arteries and one vein between the fetus and the placenta.' },
        { id: 'amnioticSac', name: 'Amniotic Sac', icon: 'amnioticSac', round: 2, x: 73.0, y: 42.9,
          fn: 'The fluid-filled membrane around the fetus. It cushions the fetus, keeps it at a steady temperature and lets it move.' },
        { id: 'fetus', name: 'Fetus', icon: 'fetus', round: 2, x: 50.0, y: 58.6,
          fn: 'The developing human from about the eighth week, when the main organs have formed. It grows and matures inside the uterus until birth.' },
        { id: 'myometrium', name: 'Myometrium', icon: 'myometrium', round: 2, x: 17.0, y: 53.6,
          fn: 'The smooth muscle of the uterine wall. It contracts rhythmically during labour to push the fetus out.' }
      ]
    }
  ];


  // Clinical case mode: read the symptom, pick the organ responsible.
  var CASES = [
    { id: 'c1', organ: 'stomach', options: ['stomach', 'esophagus', 'liver', 'pancreas'],
      prompt: 'A patient has burning stomach pain that gets worse between meals. The protective mucus coat of one organ has failed. Which organ is it?',
      answer: 'The mucus coat failed, so the stomach wall is exposed directly to HCl and pepsin and is eroded and digested. This is a peptic ulcer.' },
    { id: 'c2', organ: 'largeIntestine', options: ['largeIntestine', 'smallIntestine', 'stomach', 'esophagus'],
      prompt: 'A patient passes hard, dry stools and strains to pass them. Too much water is being absorbed from the waste.',
      answer: 'The colon absorbs water and ions. When it takes too much, the faeces become hard and semisolid: constipation.' },
    { id: 'c3', organ: 'largeIntestine', options: ['largeIntestine', 'smallIntestine', 'stomach', 'esophagus'],
      prompt: 'A patient has watery diarrhoea and dehydration after an infection stops water being absorbed in the colon.',
      answer: 'The large intestine normally absorbs water and salts. When it cannot, that water leaves the body in the stool.' },
    { id: 'c4', organ: 'nutrient:vitaminC', options: ['nutrient:vitaminC', 'nutrient:vitaminD', 'nutrient:iron', 'nutrient:protein'],
      prompt: 'A sailor on a long voyage with no fresh fruit has bleeding gums, poor wound healing and weak connective tissue.',
      answer: 'Vitamin C is needed to form connective tissue. Without it, wounds heal badly and bone growth is poor: scurvy.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:vitaminC': 'Vitamin C', 'nutrient:vitaminD': 'Vitamin D', 'nutrient:iron': 'Iron', 'nutrient:protein': 'Protein' } },
    { id: 'c5', organ: 'nutrient:vitaminD', options: ['nutrient:vitaminD', 'nutrient:vitaminA', 'nutrient:vitaminC', 'nutrient:iron'],
      prompt: 'A child has soft, poorly mineralised bones that bend under weight. Calcium and phosphate are not being absorbed.',
      answer: 'Vitamin D is needed to absorb calcium and phosphate. Without it bones are poorly mineralised: rickets.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:vitaminD': 'Vitamin D', 'nutrient:vitaminA': 'Vitamin A', 'nutrient:vitaminC': 'Vitamin C', 'nutrient:iron': 'Iron' } },
    { id: 'c6', organ: 'nutrient:protein', options: ['nutrient:protein', 'nutrient:vitaminC', 'nutrient:vitaminD', 'nutrient:vitaminB12'],
      prompt: 'A starving child has used up glycogen and fat. The body is now breaking down its own proteins, and the swollen belly and failing organs follow.',
      answer: 'After glycogen and fat run out, a starving body metabolises its own proteins. The resulting syndrome impairs body functions and can kill: kwashiorkor.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:protein': 'Protein', 'nutrient:vitaminC': 'Vitamin C', 'nutrient:vitaminD': 'Vitamin D', 'nutrient:vitaminB12': 'Vitamin B12' } },
    { id: 'c7', organ: 'nutrient:vitaminA', options: ['nutrient:vitaminA', 'nutrient:vitaminD', 'nutrient:iron', 'nutrient:vitaminC'],
      prompt: 'A patient cannot see well in dim light, although the eyes are healthy by day.',
      answer: 'Vitamin A is part of the visual pigments in the retina. Without it, night vision fails: night blindness.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:vitaminA': 'Vitamin A', 'nutrient:vitaminD': 'Vitamin D', 'nutrient:iron': 'Iron', 'nutrient:vitaminC': 'Vitamin C' } },
    { id: 'c8', organ: 'nutrient:vitaminB12', options: ['nutrient:vitaminB12', 'nutrient:vitaminC', 'nutrient:protein', 'nutrient:vitaminD'],
      prompt: 'A patient is pale and tired. The blood count shows too few red blood cells, and the diet lacks a vitamin needed to make red blood cells and nuclei.',
      answer: 'Vitamin B12 is needed for the formation of red blood cells and nuclei. Without it: pernicious anaemia.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:vitaminB12': 'Vitamin B12', 'nutrient:vitaminC': 'Vitamin C', 'nutrient:protein': 'Protein', 'nutrient:vitaminD': 'Vitamin D' } },
    { id: 'c9', organ: 'nutrient:iron', options: ['nutrient:iron', 'nutrient:vitaminA', 'nutrient:vitaminC', 'nutrient:protein'],
      prompt: 'A patient is pale and breathless on climbing stairs. Haemoglobin is low because the mineral that sits in the haem group is lacking.',
      answer: 'Iron sits in the haem of haemoglobin, which carries oxygen. Too little iron means too little haemoglobin: iron-deficiency anaemia.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:iron': 'Iron', 'nutrient:vitaminA': 'Vitamin A', 'nutrient:vitaminC': 'Vitamin C', 'nutrient:protein': 'Protein' } },
    { id: 'c10', organ: 'brain', options: ['brain', 'cerebellum', 'spinalCord', 'thalamus'],
      prompt: 'A woman cannot produce fluent speech and her right arm is weak. A clot broke off from a thrombus elsewhere and lodged in a cerebral artery.',
      answer: 'Part of a thrombus broke away as an embolism and blocked blood flow in the brain. The cerebrum (usually the left hemisphere) controls speech and voluntary movement on the opposite side: a stroke.' },
    { id: 'c11', organ: 'corpusCallosum', options: ['corpusCallosum', 'thalamus', 'cerebellum', 'medulla'],
      prompt: 'A patient with severe epilepsy has surgery that cuts the band of fibres joining the two hemispheres, and the seizures become milder.',
      answer: 'The corpus callosum links the two cerebral hemispheres. Cutting it (split-brain surgery) reduces the severity of epileptic flare-ups.' },
    { id: 'c14', organ: 'arteries', options: ['arteries', 'veins', 'capillaries', 'arterioles'],
      prompt: 'A 60-year-old has narrowed arteries. The inner lining was damaged, cholesterol and fibrous tissue built up, calcium followed, and the walls lost their elasticity.',
      answer: 'Damage to the smooth lining lets plaque form: lipid and cholesterol deposits invite fibrous tissue and calcium, the wall stiffens and the lumen narrows. This is atherosclerosis.' },
    { id: 'c15', organ: 'heart', options: ['heart', 'aorta', 'venaeCavae', 'arterioles'],
      prompt: 'A 58-year-old man has crushing chest pain. A thrombus has stuck in a plaque inside a coronary artery and blocked the blood supply to the muscle of one organ.',
      answer: 'A thrombus stuck in a coronary plaque (coronary thrombosis) cuts the blood supply to heart muscle. This is a myocardial infarction, or heart attack.' },
    { id: 'c16', organ: 'veins', options: ['veins', 'arteries', 'capillaries', 'venules'],
      prompt: 'A shop worker who stands all day has swollen, twisted leg veins where blood seems to pool.',
      answer: 'Stretched vein walls stop the one-way valves closing, so blood no longer moves toward the heart properly: varicose veins.' },
    { id: 'c17', organ: 'capillaries', options: ['capillaries', 'arteries', 'veins', 'lymphatics'],
      prompt: 'After an allergic reaction a patient\'s hands and face are swollen with tissue fluid.',
      answer: 'Starling\'s forces fall out of balance at the capillaries, so tissue fluid builds up outside them. This is oedema, also seen in inflammation.' },
    { id: 'c18', organ: 'avValves', options: ['avValves', 'semilunarValves', 'aorta', 'leftVentricle'],
      prompt: 'A doctor hears a whooshing sound just after the "lub" of the heartbeat. Blood is leaking backward.',
      answer: 'A defective valve lets blood flow backward, giving a whooshing sound after the "lub": a heart murmur. Here the valve between atrium and ventricle is at fault.' },
    { id: 'c19', organ: 'bronchi', options: ['bronchi', 'alveoli', 'trachea', 'diaphragm'],
      prompt: 'A child has thick, sticky mucus that blocks the airways and keeps causing chest infections. A chloride channel in the airway lining is faulty.',
      answer: 'A faulty chloride channel makes airway mucus thick and hard to clear, so airways block and become infected: cystic fibrosis.' },
    { id: 'c20', organ: 'alveoli', options: ['alveoli', 'trachea', 'bronchi', 'diaphragm'],
      prompt: 'A baby born very prematurely struggles to breathe. Its lungs cannot inflate because the air sacs lack surfactant.',
      answer: 'Alveolar cells make surfactant late in pregnancy. Without it, surface tension stops the lung inflating: respiratory distress syndrome.' },
    { id: 'c22', organ: 'kidneys', options: ['kidneys', 'bladder', 'liver', 'lungs'],
      prompt: 'A patient\'s blood tests show very high urea and creatinine. His ankles and face are swollen with fluid.',
      answer: 'The kidneys are failing to filter waste and balance water, so urea builds up and fluid collects in the tissues.' },
    { id: 'c23', organ: 'fallopianTube', options: ['fallopianTube', 'uterus', 'ovary', 'cervix'],
      prompt: 'A woman has lower abdominal pain and a positive pregnancy test, but the ultrasound shows no embryo inside the uterus.',
      answer: 'An ectopic pregnancy: the embryo implanted in the fallopian tube, which cannot hold a growing pregnancy.' },
    { id: 'c25', organ: 'prostate', options: ['prostate', 'bladder', 'urethra', 'testis'],
      prompt: 'An older man cannot empty his bladder, and the doctor finds an enlarged gland wrapped around the urethra.',
      answer: 'An enlarged prostate squeezes the urethra, so urine cannot flow out of the bladder.' },
    { id: 'c26', organ: 'skin', options: ['skin', 'kidneys', 'lungs', 'largeIntestine'],
      prompt: 'A runner in the heat stops sweating. His skin is hot and dry and his body temperature keeps climbing.',
      answer: 'Sweat glands in the skin cool the body by evaporation. When sweating stops, heat stroke follows.' },
    { id: 'c27', organ: 'nutrient:vitaminB1', options: ['nutrient:vitaminB1', 'nutrient:vitaminC', 'nutrient:iron', 'nutrient:vitaminD'],
      prompt: 'A patient in a poor-diet region has lost their appetite, feels tired all the time and has the nerve and heart problems of beriberi.',
      answer: 'Deficiency of vitamin B1 gives loss of appetite, fatigue and beriberi.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:vitaminB1': 'Vitamin B1', 'nutrient:vitaminC': 'Vitamin C', 'nutrient:iron': 'Iron', 'nutrient:vitaminD': 'Vitamin D' } },
    { id: 'c28', organ: 'nutrient:niacin', options: ['nutrient:niacin', 'nutrient:vitaminC', 'nutrient:protein', 'nutrient:vitaminD'],
      prompt: 'A patient has a skin disorder, diarrhoea and mental disorders after living on a very narrow diet.',
      answer: 'Deficiency of vitamin B3 (niacin) gives skin disorders, diarrhoea and mental disorders: pellagra.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:niacin': 'Vitamin B3 (niacin)', 'nutrient:vitaminC': 'Vitamin C', 'nutrient:protein': 'Protein', 'nutrient:vitaminD': 'Vitamin D' } },
    { id: 'c29', organ: 'nutrient:folate', options: ['nutrient:folate', 'nutrient:vitaminB12', 'nutrient:vitaminC', 'nutrient:vitaminD'],
      prompt: 'A patient is pale and tired, and the blood count shows too few red blood cells. B12 is normal, but the diet has almost no folic acid.',
      answer: 'Folic acid is needed to form haem and nuclei for red blood cells. Without it the blood count falls: folate-deficiency anaemia.',
      q: 'Which nutrient is missing?',
      system: 'digestive',
      names: { 'nutrient:folate': 'Folic acid', 'nutrient:vitaminB12': 'Vitamin B12', 'nutrient:vitaminC': 'Vitamin C', 'nutrient:vitaminD': 'Vitamin D' } },
    { id: 'c30', organ: 'largeIntestine', options: ['largeIntestine', 'stomach', 'liver', 'pancreas'],
      prompt: 'After a long course of antibiotics a patient bleeds too easily and clots slowly. The bacteria that normally make vitamin K have been killed.',
      answer: 'The bacteria of the colon synthesise vitamin K, which clotting needs. Prolonged antibiotics kill them and can leave a deficiency.' },
    { id: 'c31', organ: 'astrocyte', options: ['astrocyte', 'microglia', 'oligodendrocyte', 'schwannCells'],
      prompt: 'Alcohol reaches the brain easily, although most other molecules in the blood are kept out. Which cells help form this barrier?',
      answer: 'Astrocytes surround the brain\'s smallest vessels and help form the blood-brain barrier with tight junctions. It is permeable to fat-soluble molecules such as alcohol.' },
    { id: 'c38', organ: 'endometrium', options: ['endometrium', 'myometrium', 'cervix', 'ovary'],
      prompt: 'A woman has severe pain during her periods. Tissue that looks like the uterine lining is growing outside the uterus, bleeding into the pelvis each cycle.',
      answer: 'Endometrial tissue outside the uterus still responds to the cycle, so it bleeds and causes pain and scarring. This is endometriosis.' },
    { id: 'c39', organ: 'myometrium', options: ['myometrium', 'endometrium', 'ovary', 'cervix'],
      prompt: 'A woman has heavy periods and a bulky, irregular uterus. The muscle wall has grown into benign lumps.',
      answer: 'Benign tumours of the myometrium are uterine fibroids. They enlarge the uterus, distort the cavity and cause heavy bleeding.' },
    { id: 'c40', organ: 'testis', options: ['testis', 'epididymis', 'prostate', 'vasDeferens'],
      prompt: 'A newborn boy has one testis that has not come down into the scrotum. It is still in the abdomen or groin.',
      answer: 'An undescended testis stays at body temperature, which stops normal sperm production, so it is brought down surgically.' },
    { id: 'c32', organ: 'ureters', options: ['ureters', 'bladder', 'urethra', 'kidneys'],
      prompt: 'A man has sudden, severe pain in his side that spreads towards the groin, and blood in his urine. A hard crystal mass is blocking a narrow tube.',
      answer: 'Salts in the urine can crystallise into kidney stones. A stone that passes into the ureter blocks it and the muscle squeezes against it, which causes the colicky pain.' },
    { id: 'c33', organ: 'bladder', options: ['bladder', 'kidneys', 'ureters', 'urethra'],
      prompt: 'A young woman has burning pain on passing urine and a constant urge to go. Bacteria from the skin have travelled up the urethra.',
      answer: 'Bacteria that climb the urethra infect the bladder lining: cystitis, a urinary tract infection. The female urethra is short, so it is more common in women.' },
    { id: 'c34', organ: 'glomerulus', options: ['glomerulus', 'loopHenle', 'collectingDuct', 'renalPelvis'],
      prompt: 'A boy has puffy eyes and dark, frothy urine two weeks after a sore throat. His urine contains blood and protein.',
      answer: 'Inflamed glomeruli (glomerulonephritis) leak blood cells and protein into the filtrate, so they appear in the urine.' },
    { id: 'c35', organ: 'fallopianTube', options: ['fallopianTube', 'ovary', 'cervix', 'uterus'],
      prompt: 'A woman has had untreated pelvic infections and cannot conceive. A scan shows the tubes are scarred and blocked.',
      answer: 'Scarring blocks the fallopian tube, so the egg and sperm cannot meet and the egg cannot reach the uterus: infertility.' },
    { id: 'c36', organ: 'testis', options: ['testis', 'epididymis', 'prostate', 'vasDeferens'],
      prompt: 'A teenager wakes with sudden, severe scrotal pain and nausea. The testis has twisted on its cord.',
      answer: 'Twisting of the spermatic cord cuts off the blood supply to the testis (testicular torsion). It is an emergency, because the tissue dies within hours.' },
    { id: 'c37', organ: 'placenta', options: ['placenta', 'umbilicalCord', 'amnioticSac', 'myometrium'],
      prompt: 'A pregnant woman has sudden, painless bright-red bleeding late in pregnancy. The scan shows the organ that feeds the fetus lies low, over the cervix.',
      answer: 'A low-lying placenta covering the cervix (placenta praevia) bleeds as the cervix and lower uterus stretch.' }
  ];


  /* Richer per-system illustrations for the home cards: several shapes each,
     filled with that system's own gradient. Inline SVG, viewBox 0 0 64 64. */
  function grad(id, a, b) {
    return '<defs>' +
      '<linearGradient id="sg-' + id + '" gradientUnits="userSpaceOnUse" x1="4" y1="4" x2="60" y2="60">' +
      '<stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>' +
      '<linearGradient id="sg-' + id + '-2" gradientUnits="userSpaceOnUse" x1="4" y1="4" x2="60" y2="60">' +
      '<stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>' +
      '</defs>';
  }

  var SYSTEM_ART = {
    digestive: grad('digestive', '#fde68a', '#f97316') +
      '<rect x="19" y="4" width="8" height="15" rx="4" fill="url(#sg-digestive)"/>' +
      '<path d="M25 16h4c9 0 15 7 15 15 0 10-8 18-17 18-8 0-14-6-14-14 0-6 4-10 9-12 2-1 3-3 3-7z" fill="url(#sg-digestive)"/>' +
      '<path d="M31 49c9-1 15 3 15 8 0 4-4 6-9 6-4 0-7-2-7-5 0-2 2-3 4-3" fill="none" stroke="url(#sg-digestive-2)" stroke-width="6" stroke-linecap="round"/>',

    nervous: grad('nervous', '#ddd6fe', '#7c3aed') +
      '<path d="M32 6c-10 0-17 7-17 15 0 4 1 7 3 9-1 3 0 6 3 8 3 2 8 2 11 0 3 2 8 2 11 0 3-2 4-5 3-8 2-2 3-5 3-9 0-8-7-15-17-15z" fill="url(#sg-nervous)"/>' +
      '<path d="M32 10v22" stroke="#2a1b52" stroke-opacity=".5" stroke-width="2.4"/>' +
      '<path d="M24 17c3 1 4 3 4 6M40 17c-3 1-4 3-4 6" fill="none" stroke="#2a1b52" stroke-opacity=".38" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M32 33v18" stroke="url(#sg-nervous-2)" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M27 40h10M27 47h10" stroke="#efe9ff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>',

    circulatory: grad('circulatory', '#fecdd3', '#e11d48') +
      '<path d="M32 58S10 44 10 27c0-8 6-14 13-14 6 0 8 3 9 6 1-3 3-6 9-6 7 0 13 6 13 14 0 17-22 31-22 31z" fill="url(#sg-circulatory)"/>' +
      '<path d="M32 20V9" stroke="url(#sg-circulatory-2)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M32 11c0-5 5-7 9-7M32 14c0-4-5-6-8-6" fill="none" stroke="url(#sg-circulatory-2)" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M20 16c-4 3-5 7-5 11M44 16c4 3 5 7 5 11" fill="none" stroke="url(#sg-circulatory-2)" stroke-width="4" stroke-linecap="round"/>',

    respiratory: grad('respiratory', '#cffafe', '#0891b2') +
      '<rect x="28" y="4" width="8" height="18" rx="4" fill="url(#sg-respiratory)"/>' +
      '<path d="M32 20v5M32 24l-9 6M32 24l9 6" fill="none" stroke="url(#sg-respiratory-2)" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M22 28c-7 3-11 10-11 18 0 7 4 10 9 8 4-2 5-6 5-12V30c0-2-1-3-3-2z" fill="url(#sg-respiratory)"/>' +
      '<path d="M42 28c7 3 11 10 11 18 0 7-4 10-9 8-4-2-5-6-5-12V30c0-2 1-3 3-2z" fill="url(#sg-respiratory)"/>',

    excretory: grad('excretory', '#99f6e4', '#0d9488') +
      '<path d="M23 12c-8 0-13 7-13 15s5 15 13 15c5 0 7-4 7-8 0-2-2-4-2-7s2-5 2-7c0-4-2-8-7-8z" fill="url(#sg-excretory)"/>' +
      '<path d="M41 12c8 0 13 7 13 15s-5 15-13 15c-5 0-7-4-7-8 0-2 2-4 2-7s-2-5-2-7c0-4 2-8 7-8z" fill="url(#sg-excretory)"/>' +
      '<path d="M23 41c0 6 4 9 9 9s9-3 9-9" fill="none" stroke="url(#sg-excretory-2)" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="32" cy="55" rx="8" ry="6" fill="url(#sg-excretory-2)"/>',

    reproductive: grad('reproductive', '#fbcfe8', '#db2777') +
      '<path d="M32 54c-6 0-9-10-9-19 0-4 4-7 9-7s9 3 9 7c0 9-3 19-9 19z" fill="url(#sg-reproductive)"/>' +
      '<path d="M23 30c-7-1-11-6-12-11M41 30c7-1 11-6 12-11" fill="none" stroke="url(#sg-reproductive-2)" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="10" cy="16" rx="6" ry="5" fill="url(#sg-reproductive-2)"/>' +
      '<ellipse cx="54" cy="16" rx="6" ry="5" fill="url(#sg-reproductive-2)"/>',

    default: grad('default', '#c4b5fd', '#7c3aed') +
      '<circle cx="32" cy="32" r="18" fill="url(#sg-default)"/>'
  };


  /* Body-region artwork for a level whose organs span head and trunk. Inline SVG,
     drawn for the dark theme; no external images. */
  var STAGE_ART = {
    digestive: {
      viewBox: '0 0 200 300',
      body: '<defs><linearGradient id="torsoGrad" gradientUnits="userSpaceOnUse" x1="100" y1="8" x2="100" y2="300">' +
        '<stop offset="0" stop-color="#17253f"/><stop offset="1" stop-color="#0e1a2d"/></linearGradient></defs>' +
        '<circle cx="100" cy="34" r="25" fill="url(#torsoGrad)" stroke="#3f9fd4" stroke-width="2.2"/>' +
        '<path d="M88 56h24v18c-3 4-7 6-12 6s-9-2-12-6z" fill="url(#torsoGrad)" stroke="#3f9fd4" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M80 72C58 78 48 92 45 112c-3 20 2 36 5 54 3 20 1 42 0 64-1 22-4 44-4 70h108c0-26-3-48-4-70-1-22-3-44 0-64 3-18 8-34 5-54-3-20-13-34-35-40z" fill="url(#torsoGrad)" stroke="#3f9fd4" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M84 82c-12 6-20 16-24 28M116 82c12 6 20 16 24 28" fill="none" stroke="#2f6f96" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M62 118c10 6 19 8 28 8M59 142c10 6 20 8 30 8M60 166c9 5 18 7 27 7" fill="none" stroke="#2f6f96" stroke-width="1.7" stroke-linecap="round"/>' +
        '<path d="M138 118c-10 6-19 8-28 8M141 142c-10 6-20 8-30 8M140 166c-9 5-18 7-27 7" fill="none" stroke="#2f6f96" stroke-width="1.7" stroke-linecap="round"/>' +
        '<path d="M100 104v92" stroke="#2f6f96" stroke-width="1.3" stroke-dasharray="3 8" stroke-linecap="round"/>' +
        '<circle cx="100" cy="214" r="3.4" fill="#2f6f96"/>' +
        '<path d="M64 292c10-12 22-16 36-16s26 4 36 16" fill="none" stroke="#2f6f96" stroke-width="1.8" stroke-linecap="round"/>'
    },
    'nervous-brain': {
      viewBox: '0 0 200 270',
      body: '<defs><linearGradient id="nbG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="300"><stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#0e1626"/></linearGradient></defs><path d="M100 12C56 12 24 40 22 78c-2 26 12 44 36 52 12 4 18 8 22 14h40c4-6 10-10 22-14 24-8 38-26 36-52-2-38-34-66-78-66z" fill="url(#nbG)" stroke="#8b5cf6" stroke-width="2.4" stroke-linejoin="round"/><path d="M46 56c10 6 20 4 26-4M74 34c8 8 18 10 28 4M120 30c8 8 20 10 30 2M150 60c8 8 8 18 0 24M60 96c10 4 18 2 24-4M100 70c8 8 20 8 28 0M130 100c8 6 18 6 26 0M80 110c10 4 20 2 26-4" fill="none" stroke="#a78bfa" stroke-opacity=".5" stroke-width="2.6" stroke-linecap="round"/><path d="M88 136h24c4 20 6 40 4 58-1 9-6 13-16 13s-15-4-16-13c-2-18 0-38 4-58z" fill="url(#nbG)" stroke="#8b5cf6" stroke-width="2.2" stroke-linejoin="round"/><path d="M100 148v50" fill="none" stroke="#a78bfa" stroke-width="2" stroke-opacity="0.55" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="152" cy="150" rx="27" ry="19" fill="url(#nbG)" stroke="#8b5cf6" stroke-width="2.2"/><path d="M128 144h48M126 151h52M130 158h44" fill="none" stroke="#a78bfa" stroke-width="2.2" stroke-opacity="0.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="93" y="206" width="14" height="58" rx="7" fill="url(#nbG)" stroke="#8b5cf6" stroke-width="2.2"/><path d="M93 220h14M93 234h14M93 248h14" fill="none" stroke="#a78bfa" stroke-width="2.2" stroke-opacity="0.5" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    'nervous-neuron': {
      viewBox: '0 0 200 290',
      body: '<defs><linearGradient id="nnG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="290"><stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#0e1626"/></linearGradient></defs><path d="M100 46L100 20M100 30L76 8M100 30l24-22M100 26L100 4M100 38L64 26M100 38l36-12M84 20L68 10M116 20l16-10" fill="none" stroke="#a78bfa" stroke-width="3.4" stroke-opacity="0.95" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="52" r="15" fill="url(#nnG)" stroke="#8b5cf6" stroke-width="2.4"/><circle cx="100" cy="52" r="6" fill="none" stroke="#c4b5fd" stroke-width="2.2" stroke-opacity=".8"/><path d="M90 64h20l-5 14h-10z" fill="url(#nnG)" stroke="#8b5cf6" stroke-width="2"/><rect x="95" y="78" width="10" height="122" rx="5" fill="url(#nnG)" stroke="#8b5cf6" stroke-width="2"/><rect x="86" y="118" width="28" height="24" rx="11" fill="#a78bfa" fill-opacity=".9"/><rect x="86" y="150" width="28" height="24" rx="11" fill="#a78bfa" fill-opacity=".9"/><rect x="86" y="182" width="28" height="16" rx="8" fill="#a78bfa" fill-opacity=".9"/><path d="M100 198L100 208M100 206l-14 8M100 206l14 8" fill="none" stroke="#a78bfa" stroke-width="3" stroke-opacity="0.95" stroke-linecap="round" stroke-linejoin="round"/><circle cx="86" cy="216" r="5" fill="#c4b5fd"/><circle cx="100" cy="218" r="5" fill="#c4b5fd"/><circle cx="114" cy="216" r="5" fill="#c4b5fd"/><circle cx="92" cy="226" r="2.4" fill="#a78bfa"/><circle cx="104" cy="229" r="2.4" fill="#a78bfa"/><circle cx="98" cy="236" r="2.4" fill="#a78bfa"/><path d="M62 246h76" stroke="#67e8f9" stroke-width="3.4" stroke-opacity=".8" stroke-linecap="round"/><rect x="52" y="252" width="96" height="34" rx="12" fill="url(#nnG)" stroke="#22d3ee" stroke-width="2.2"/><path d="M64 262h72M64 274h72" fill="none" stroke="#67e8f9" stroke-width="2" stroke-opacity="0.4" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    'nervous-support': {
      viewBox: '0 0 200 260',
      body: '<defs><linearGradient id="nsG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="260"><stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#0e1626"/></linearGradient></defs><polygon points="52.0,26.0 57.1,41.5 72.3,35.8 63.4,49.4 77.3,57.8 61.1,59.3 63.3,75.4 52.0,63.7 40.7,75.4 42.9,59.3 26.7,57.8 40.6,49.4 31.7,35.8 46.9,41.5" fill="url(#nsG)" stroke="#8b5cf6" stroke-width="2"/><circle cx="52" cy="52" r="7" fill="#c4b5fd" fill-opacity=".85"/><path d="M52 26v-8M52 78v8M26 52h-8M78 52h8M70 34l6-6M34 34l-6-6M70 70l6 6M34 70l-6 6" fill="none" stroke="#a78bfa" stroke-width="2.4" stroke-opacity="0.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="52" r="13" fill="url(#nsG)" stroke="#8b5cf6" stroke-width="2.2"/><path d="M150 39V26M150 65v13M137 52h-13M163 52h13M141 43l-9-9M159 43l9-9M141 61l-9 9M159 61l9 9" fill="none" stroke="#a78bfa" stroke-width="2.4" stroke-opacity="0.85" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="132" r="15" fill="url(#nsG)" stroke="#8b5cf6" stroke-width="2.2"/><path d="M52 132L26 112M52 132L26 150M52 132l-14 18M78 120h44M78 132h44M78 144h44" fill="none" stroke="#a78bfa" stroke-width="2.6" stroke-opacity="0.85" stroke-linecap="round" stroke-linejoin="round"/><rect x="86" y="114" width="42" height="13" rx="6.5" fill="#a78bfa" fill-opacity=".75"/><rect x="86" y="126" width="42" height="13" rx="6.5" fill="#a78bfa" fill-opacity=".55"/><rect x="86" y="138" width="42" height="13" rx="6.5" fill="#a78bfa" fill-opacity=".75"/><ellipse cx="150" cy="132" rx="24" ry="15" fill="url(#nsG)" stroke="#8b5cf6" stroke-width="2.2"/><path d="M128 132h44M136 122c8 6 8 14 0 20M164 122c-8 6-8 14 0 20" fill="none" stroke="#c4b5fd" stroke-width="2.2" stroke-opacity="0.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="200" width="160" height="34" rx="17" fill="url(#nsG)" stroke="#8b5cf6" stroke-width="2.2"/><circle cx="52" cy="217" r="7" fill="#a78bfa" fill-opacity=".8"/><circle cx="100" cy="217" r="7" fill="#a78bfa" fill-opacity=".6"/><circle cx="148" cy="217" r="7" fill="#a78bfa" fill-opacity=".8"/><path d="M34 208h132M34 226h132" fill="none" stroke="#c4b5fd" stroke-width="1.8" stroke-opacity="0.35" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    'circulatory-heart': {
      viewBox: '0 0 200 280',
      body: '<defs><linearGradient id="hcG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="280"><stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#0e1626"/></linearGradient></defs><path d="M100 252C58 232 32 192 34 150c2-32 22-56 48-60h36c26 4 46 28 48 60 2 42-24 82-66 102z" fill="url(#hcG)" stroke="#fb7185" stroke-width="2.6" stroke-linejoin="round"/><rect x="46" y="18" width="18" height="80" rx="9" fill="url(#hcG)" stroke="#fb7185" stroke-width="2.2"/><rect x="70" y="26" width="16" height="72" rx="8" fill="url(#hcG)" stroke="#fb7185" stroke-width="2.2"/><path d="M118 96c0-34 12-56 34-64" fill="none" stroke="#fb7185" stroke-width="13" stroke-linecap="round" stroke-opacity=".85"/><path d="M118 96c0-34 12-56 34-64" fill="none" stroke="#0e1626" stroke-width="7" stroke-linecap="round"/><path d="M84 96c0-30-10-48-28-56" fill="none" stroke="#fb7185" stroke-width="11" stroke-linecap="round" stroke-opacity=".85"/><path d="M84 96c0-30-10-48-28-56" fill="none" stroke="#0e1626" stroke-width="6" stroke-linecap="round"/><path d="M164 108h22M164 122h22" stroke="#fb7185" stroke-width="8" stroke-linecap="round" stroke-opacity=".9"/><path d="M100 100v148" fill="none" stroke="#fda4af" stroke-width="2.2" stroke-opacity="0.45" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 150h84" fill="none" stroke="#fda4af" stroke-width="3" stroke-opacity="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 150c8 10 16 16 26 18M142 150c-8 10-16 16-26 18" fill="none" stroke="#fda4af" stroke-width="3" stroke-opacity=".8"/><path d="M84 54c6 8 12 12 20 12s14-4 20-12" fill="none" stroke="#fda4af" stroke-width="3" stroke-opacity=".85"/><circle cx="52" cy="92" r="6" fill="#fecdd3"/><circle cx="104" cy="112" r="6" fill="#fecdd3"/><path d="M104 118v78" fill="none" stroke="#fecdd3" stroke-width="3.4" stroke-opacity="0.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M104 196L74 226M104 196l30 30M104 196v34" fill="none" stroke="#fecdd3" stroke-width="2.8" stroke-opacity="0.9" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    'circulatory-circuit': {
      viewBox: '0 0 200 270',
      body: '<path d="M100 62C150 62 178 108 178 150c0 60-33 90-78 90" fill="none" stroke="#f43f5e" stroke-width="10" stroke-opacity=".7" stroke-linecap="round"/><path d="M100 62C50 62 22 108 22 150c0 60 33 90 78 90" fill="none" stroke="#38bdf8" stroke-width="10" stroke-opacity=".65" stroke-linecap="round"/><path d="M100 62S6 42 6 24C6 14 14 8 22 8c5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34z" fill="#e11d48" fill-opacity=".9" transform="translate(68 32) scale(.62)"/><path d="M56 34c-6-14-6-24 0-30M144 34c6-14 6-24 0-30" fill="none" stroke="#fda4af" stroke-width="6" stroke-opacity="0.85" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 58c-6 4-10 6-16 6M138 58c6 4 10 6 16 6" fill="none" stroke="#fda4af" stroke-width="6" stroke-opacity="0.85" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 214l14-10 14 10 14-10M86 226l14-10 14 10 14-10" fill="none" stroke="#fb7185" stroke-width="3.2" stroke-opacity="0.85" stroke-linecap="round" stroke-linejoin="round"/><path d="M100 110v56" fill="none" stroke="#a78bfa" stroke-width="4" stroke-opacity="0.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="120" r="6" fill="#a78bfa"/><circle cx="100" cy="142" r="6" fill="#a78bfa"/><circle cx="100" cy="164" r="6" fill="#a78bfa"/><circle cx="62" cy="175" r="7" fill="#ef4444"/><circle cx="50" cy="186" r="5" fill="#ef4444"/><circle cx="72" cy="186" r="5" fill="#ef4444"/><circle cx="138" cy="175" r="7" fill="#c4b5fd"/><circle cx="126" cy="186" r="5" fill="#c4b5fd"/><circle cx="148" cy="186" r="5" fill="#c4b5fd"/>'
    },
    'respiratory-torso': {
      viewBox: '0 0 200 300',
      body: '<defs><linearGradient id="rtG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="300"><stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#0e1626"/></linearGradient></defs><circle cx="100" cy="30" r="23" fill="url(#rtG)" stroke="#38bdf8" stroke-width="2.2"/><path d="M88 52h24v16c-3 4-7 6-12 6s-9-2-12-6z" fill="url(#rtG)" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/><path d="M78 68C58 76 46 92 44 114c-3 22 1 40 3 58 2 20 0 42-1 64 0 18 0 34 1 50h106c1-16 1-32 1-50-1-22-3-44-1-64 2-18 6-36 3-58-2-22-14-38-34-46z" fill="url(#rtG)" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/><path d="M92 16c4 4 12 4 16 0" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round"/><path d="M96 24v10M104 24v10" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/><path d="M100 72v54" stroke="#7dd3fc" stroke-width="7" stroke-linecap="round"/><path d="M100 126l-26 16M100 126l26 16" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/><path d="M46 128c-8 12-12 26-11 40 1 16 8 26 18 26 9 0 14-8 14-20v-40c0-6-4-9-9-9-5 0-9 1-12 3z" fill="#0ea5e9" fill-opacity=".22" stroke="#38bdf8" stroke-width="2.2"/><path d="M154 128c8 12 12 26 11 40-1 16-8 26-18 26-9 0-14-8-14-20v-40c0-6 4-9 9-9 5 0 9 1 12 3z" fill="#0ea5e9" fill-opacity=".22" stroke="#38bdf8" stroke-width="2.2"/><path d="M150 128c6 10 9 22 8 34M158 124c7 12 10 26 9 40" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-opacity=".55"/><path d="M52 112c-4 14-4 30 0 44M44 108c-5 16-5 36 0 52M40 120c-4 12-4 26 0 38" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-opacity="0.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 190c10 2 14 8 12 16" fill="none" stroke="#7dd3fc" stroke-width="2.2" stroke-opacity="0.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 232c18-16 38-22 56-22s38 6 56 22" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/><path d="M44 232c18-16 38-22 56-22s38 6 56 22" fill="none" stroke="#0e1626" stroke-width="2.4" stroke-linecap="round"/>'
    },
    'nervous-autonomic': {
      viewBox: '0 0 200 260',
      body: '<defs><linearGradient id="naG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="260"><stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#0e1626"/></linearGradient></defs><path d="M50 34v168" stroke="#8b5cf6" stroke-width="4" stroke-linecap="round" stroke-opacity=".8"/><circle cx="50" cy="46" r="9" fill="url(#naG)" stroke="#a78bfa" stroke-width="2.2"/><circle cx="50" cy="78" r="9" fill="url(#naG)" stroke="#a78bfa" stroke-width="2.2"/><circle cx="50" cy="110" r="9" fill="url(#naG)" stroke="#a78bfa" stroke-width="2.2"/><circle cx="50" cy="142" r="9" fill="url(#naG)" stroke="#a78bfa" stroke-width="2.2"/><path d="M59 46h26M59 78h26M59 110h26M59 142h26" stroke="#a78bfa" stroke-width="3" stroke-linecap="round" stroke-opacity=".7"/><circle cx="150" cy="46" r="10" fill="url(#naG)" stroke="#a78bfa" stroke-width="2.2"/><path d="M150 56c0 16-6 26-6 40" stroke="#a78bfa" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="144" cy="102" r="8" fill="url(#naG)" stroke="#a78bfa" stroke-width="2.2"/><path d="M144 110v30" stroke="#a78bfa" stroke-width="3.4" stroke-linecap="round"/><path d="M144 140l-10 12M144 140l10 12" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/><circle cx="134" cy="156" r="5" fill="#c4b5fd"/><circle cx="154" cy="156" r="5" fill="#c4b5fd"/><rect x="24" y="184" width="152" height="46" rx="23" fill="url(#naG)" stroke="#a78bfa" stroke-width="2.4"/><path d="M40 196h120M40 218h120" stroke="#c4b5fd" stroke-width="2.2" stroke-opacity=".45"/><circle cx="70" cy="207" r="4.5" fill="#c4b5fd"/><circle cx="100" cy="207" r="4.5" fill="#c4b5fd"/><circle cx="130" cy="207" r="4.5" fill="#c4b5fd"/>'
    },
    'respiratory-airway': {
      viewBox: '0 0 200 260',
      body: '<defs><linearGradient id="awG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="260"><stop offset="0" stop-color="#12283a"/><stop offset="1" stop-color="#0b1724"/></linearGradient></defs><circle cx="100" cy="34" r="26" fill="url(#awG)" stroke="#38bdf8" stroke-width="2.4"/><path d="M86 58h28v20c-4 5-9 7-14 7s-10-2-14-7z" fill="url(#awG)" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/><path d="M74 78C56 88 46 106 44 130c-3 22 1 40 3 58 2 20 0 42-1 62h108c-1-20-3-42-1-62 2-18 6-36 3-58-2-24-12-42-30-52z" fill="url(#awG)" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/><path d="M88 26c4-6 8-6 12 0M92 34c3-4 6-4 9 0" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round"/><rect x="94" y="66" width="12" height="26" rx="6" fill="#0ea5e9" fill-opacity=".35" stroke="#38bdf8" stroke-width="2.2"/><ellipse cx="100" cy="108" rx="14" ry="12" fill="#0ea5e9" fill-opacity=".45" stroke="#38bdf8" stroke-width="2.2"/><path d="M100 120v78" stroke="#38bdf8" stroke-width="13" stroke-linecap="round"/><path d="M100 120v78" stroke="#0b1724" stroke-width="7" stroke-linecap="round"/><path d="M94 132h12M94 148h12M94 164h12M94 180h12" stroke="#7dd3fc" stroke-width="2.4" stroke-opacity=".8" stroke-linecap="round"/><path d="M100 198l-24 20M100 198l24 20" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/><path d="M76 218l-10 18M124 218l10 18" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/><path d="M100 198v54" stroke="#38bdf8" stroke-width="3" stroke-opacity=".35" stroke-dasharray="4 8" stroke-linecap="round"/>'
    },
    'nervous-lobes': {
      viewBox: '0 0 200 200',
      body: '<defs><linearGradient id="lbG" gradientUnits="userSpaceOnUse" x1="100" y1="20" x2="100" y2="190"><stop offset="0" stop-color="#1b2745"/><stop offset="1" stop-color="#0e1626"/></linearGradient></defs><path d="M24 100C20 60 52 26 100 24c40-2 74 20 78 58 3 26-8 44-28 52-8 3-12 10-16 18-4 8-14 10-22 6-6-3-10-2-16 2-10 6-24 2-30-8-4-6-10-8-16-12-8-6-12-14-26-40z" fill="url(#lbG)" stroke="#a78bfa" stroke-width="2.6" stroke-linejoin="round"/><path d="M118 26c-8 30-6 62 6 92" fill="none" stroke="#c4b5fd" stroke-width="2.6" stroke-linecap="round"/><path d="M118 26c-8 30-6 62 6 92" fill="none" stroke="#a78bfa" stroke-width="1" stroke-linecap="round" stroke-opacity=".4"/><path d="M76 40c10 24 8 52-6 80" fill="none" stroke="#c4b5fd" stroke-width="2.6" stroke-linecap="round"/><path d="M46 130c22-8 52-10 78-6 20 4 34 8 46 6" fill="none" stroke="#c4b5fd" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 0"/><path d="M52 140c20 6 40 22 62 24" fill="none" stroke="#a78bfa" stroke-width="2" stroke-opacity=".5"/>'
    },
    'reproduction-female': {
      viewBox: '0 0 200 280',
      body: '<defs><linearGradient id="rfG" gradientUnits="userSpaceOnUse" x1="100" y1="40" x2="100" y2="280"><stop offset="0" stop-color="#2a1030"/><stop offset="1" stop-color="#160a1c"/></linearGradient></defs><path d="M100 104c-16 0-30 12-30 30 0 16 10 28 18 36 6 6 8 12 8 20h8c0-8 2-14 8-20 8-8 18-20 18-36 0-18-14-30-30-30z" fill="url(#rfG)" stroke="#f472b6" stroke-width="2.6" stroke-linejoin="round"/><path d="M92 132c-8 4-12 12-12 22 0 10 6 18 12 24" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-opacity=".6"/><path d="M108 132c8 4 12 12 12 22 0 10-6 18-12 24" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-opacity=".6"/><path d="M74 108c-14-6-26-18-32-32" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/><path d="M126 108c14-6 26-18 32-32" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/><path d="M74 108c-14-6-26-18-32-32" fill="none" stroke="#160a1c" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="26" cy="74" rx="15" ry="11" fill="url(#rfG)" stroke="#f472b6" stroke-width="2.4"/><ellipse cx="174" cy="74" rx="15" ry="11" fill="url(#rfG)" stroke="#f472b6" stroke-width="2.4"/><circle cx="26" cy="74" r="4" fill="#f9a8d4"/><circle cx="174" cy="74" r="4" fill="#f9a8d4"/><rect x="92" y="190" width="16" height="26" rx="7" fill="url(#rfG)" stroke="#f472b6" stroke-width="2.4"/><path d="M90 216h20l4 30c1 8-2 14-14 14s-15-6-14-14z" fill="url(#rfG)" stroke="#f472b6" stroke-width="2.4" stroke-linejoin="round"/><path d="M94 224v28M106 224v28" stroke="#f9a8d4" stroke-width="2" stroke-opacity=".5" stroke-linecap="round"/>'
    },
    'reproduction-male': {
      viewBox: '0 0 200 260',
      body: '<defs><linearGradient id="rmG" gradientUnits="userSpaceOnUse" x1="100" y1="30" x2="100" y2="260"><stop offset="0" stop-color="#2a1030"/><stop offset="1" stop-color="#160a1c"/></linearGradient></defs><path d="M62 44h30c6 10 6 20 0 28H62c-6-8-6-18 0-28z" fill="url(#rmG)" stroke="#f472b6" stroke-width="2.4"/><path d="M92 58h18c6 0 10 4 10 10v6" fill="none" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/><path d="M86 96c14 4 26 0 34-8 6-6 16-6 20 2 3 6 0 12-6 14" fill="none" stroke="#f472b6" stroke-width="6" stroke-linecap="round"/><path d="M120 78c10-4 20 0 22 8 2 6-2 12-8 12" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/><ellipse cx="100" cy="124" rx="22" ry="16" fill="url(#rmG)" stroke="#f472b6" stroke-width="2.4"/><path d="M100 140v52" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/><path d="M46 156c10-6 20 0 20 12 0 12-8 20-18 20-8 0-14-6-14-14" fill="none" stroke="#f472b6" stroke-width="6" stroke-linecap="round"/><ellipse cx="56" cy="196" rx="20" ry="16" fill="url(#rmG)" stroke="#f472b6" stroke-width="2.4"/><path d="M56 186c8 4 12 10 10 18" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-opacity=".55"/><path d="M86 96c-8 8-16 14-22 20" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round" stroke-opacity=".7"/>'
    },
    'reproduction-pregnancy': {
      viewBox: '0 0 200 280',
      body: '<defs><linearGradient id="rpG" gradientUnits="userSpaceOnUse" x1="100" y1="30" x2="100" y2="280"><stop offset="0" stop-color="#2a1030"/><stop offset="1" stop-color="#160a1c"/></linearGradient></defs><path d="M100 36c-34 0-62 24-62 60 0 46 26 76 44 100 10 14 14 26 14 44h8c0-18 4-30 14-44 18-24 44-54 44-100 0-36-28-60-62-60z" fill="url(#rpG)" stroke="#f472b6" stroke-width="2.8" stroke-linejoin="round"/><path d="M100 52c-28 0-50 20-50 48 0 38 22 64 38 86 8 12 12 22 12 36" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-opacity=".5"/><path d="M100 52c28 0 50 20 50 48 0 38-22 64-38 86-8 12-12 22-12 36" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-opacity=".5"/><circle cx="56" cy="78" r="17" fill="#f472b6" fill-opacity=".55" stroke="#f9a8d4" stroke-width="2.2"/><path d="M64 92c8 8 10 16 12 24" fill="none" stroke="#f9a8d4" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="158" r="30" fill="none" stroke="#f472b6" stroke-width="2.6" stroke-opacity=".8"/><circle cx="104" cy="140" r="13" fill="url(#rpG)" stroke="#f9a8d4" stroke-width="2.2"/><path d="M104 153c11 0 17 8 17 18 0 8-4 13-9 17l4 8h-9l-3-7h-8l-3 7h-9l4-8c-5-4-9-9-9-17 0-10 6-18 17-18z" fill="url(#rpG)" stroke="#f9a8d4" stroke-width="2.2" stroke-linejoin="round"/><path d="M92 178c-6 3-9 9-9 15" fill="none" stroke="#f9a8d4" stroke-width="3" stroke-linecap="round"/><path d="M72 116c14-10 34-12 48-4" fill="none" stroke="#f9a8d4" stroke-width="2" stroke-opacity=".45"/>'
    },
    'excretory-kidney': {
      viewBox: '0 0 200 260',
      body: '<defs><linearGradient id="kdG" gradientUnits="userSpaceOnUse" x1="100" y1="6" x2="100" y2="260"><stop offset="0" stop-color="#103a3a"/><stop offset="1" stop-color="#0a2024"/></linearGradient></defs><path d="M104 8c-46 0-76 26-76 62 0 30 18 52 44 58 8 2 8 6 4 10-4 6-2 10 8 10 50 0 78-30 78-70 0-40-24-70-58-70z" fill="url(#kdG)" stroke="#2dd4bf" stroke-width="2.6" stroke-linejoin="round"/><path d="M104 20c-36 0-60 20-60 50 0 26 16 44 38 50" fill="none" stroke="#5eead4" stroke-width="2" stroke-opacity=".6"/><path d="M84 64l14 22 14-22M120 54l14 24 14-22" fill="none" stroke="#5eead4" stroke-width="2.4" stroke-opacity=".6" stroke-linejoin="round"/><path d="M92 90c14 2 14 14 8 22" fill="none" stroke="#2dd4bf" stroke-width="5" stroke-linecap="round"/><path d="M10 56h46M10 98h46" stroke="#2dd4bf" stroke-width="6" stroke-linecap="round" stroke-opacity=".8"/><path d="M24 150c0-12 12-16 22-12s12 16 4 22-20 2-26-10z" fill="none" stroke="#5eead4" stroke-width="2.4"/><circle cx="36" cy="150" r="11" fill="#2dd4bf" fill-opacity=".25" stroke="#5eead4" stroke-width="2.2"/><path d="M48 144c20-8 40-4 52 6s18 40 18 58M100 150c8 14 12 30 10 48M118 150c10 30 34 40 40 40" fill="none" stroke="#2dd4bf" stroke-width="4" stroke-linecap="round" stroke-opacity=".7"/><path d="M100 200v50" stroke="#2dd4bf" stroke-width="6" stroke-linecap="round" stroke-opacity=".6"/>'
    }
  };

  window.STAGE_ART = STAGE_ART;

  window.CLINICAL_CASES = CASES;

  window.SYSTEM_ART = SYSTEM_ART;
  window.BODY_ICONS = ICONS;
  window.SYSTEMS = SYSTEMS;
})();
