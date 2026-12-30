// mari's closet. the picture links are in the blogger gadget
(function () {
  'use strict';
  var host = document.getElementById('maris-closet-door');
  if (!host) return;
  var SET = window.MC_SETTINGS || {}, LINKS = SET.images || {};

  /* layout, in room picture px (1536 x 1024) */
  var SW = 1536, SH = 1024;
  var LAYOUT = {
    mari:     { x: 21.9, y: 49, s: 0.593 },
    wardrobe: { x: 1090, floor: 915, s: 0.66 },
    shadow:   { w: 610, h: 34 },
    cats:     { x: 1474, top: 214, gap: 58, size: 48 },
    actions:  { random: [640, 968], reset: [700, 968], camera: [760, 968], size: 50 },
    close:    { x: 1497, y: 40, size: 46 },
    pager:    { prev: [1028, 958], next: [1152, 958], dots: [1090, 958], size: 38 },
    photo:    [0, 0, 660, 1024],
    stars:    [[491,34],[460,38],[243,48],[298,47],[447,63],[489,97],[243,137],[273,162],[248,195],[475,212],[229,217],[449,235],[229,321]]
  };

  /* wardrobe pictures, 1086 x 1448 */
  var WARDROBE_ART = {
    w: 1086, h: 1448, centreX: 543, feetY: 1387,
    closedFix: { s: 1.001, dx: 0, dy: 0.5 },
    body: [106, 979],
    doorTop: [[106,300],[110,301],[120,306],[130,309],[140,312],[150,314],[160,316],[170,317],[180,318],[190,319],[200,319],[210,319],[220,319],[230,318],[240,317],[250,316],[260,315],[270,313],[280,312],[290,310],[300,307],[310,305],[320,303],[330,300],[340,298],[350,295],[360,292],[370,289],[380,286],[390,283],[400,281],[410,278],[420,275],[430,272],[440,269],[450,267],[460,265],[470,262],[480,260],[490,258],[500,256],[510,254],[520,252],[530,251],[540,249],[550,248],[560,247],[570,246],[580,245],[590,244],[600,244],[610,243],[620,243],[630,242],[640,242],[650,242],[660,242],[670,242],[680,242],[690,242],[700,242],[710,242],[720,242],[730,243],[740,243],[750,243],[760,244],[770,245],[780,245],[790,246],[800,247],[810,248],[820,249],[830,250],[840,252],[850,253],[860,255],[870,256],[880,258],[890,260],[900,262],[910,265],[920,267],[930,270],[940,273],[950,276],[960,280],[970,284],[976,288],[979,288]],
    doorBottom: 1336, seam: 543,
    interior: [142, 355, 946, 1262],
    backing: [118, 300, 968, 1276],
    panels: [[44, 120], [966, 1042]],
    handles: [543, 722]
  };

  /* door and window */
  var door = document.createElement('button'); door.type = 'button'; door.className = 'mc-door';
  door.setAttribute('aria-label', "Open mari's closet");
  if (LINKS.door) { var di = document.createElement('img'); di.src = LINKS.door; di.alt = ''; door.appendChild(di); }
  else door.textContent = "open mari's closet";
  if (SET.doorWidth) door.style.maxWidth = SET.doorWidth;
  host.appendChild(door);

  var overlay, root, started = false, closeBtn;
  function openCloset() {
    if (!overlay) {
      overlay = document.createElement('div'); overlay.id = 'mc-overlay'; overlay.hidden = true;
      overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true'); overlay.setAttribute('aria-label', "mari's closet");
      var box = document.createElement('div'); box.className = 'mc-box'; overlay.appendChild(box);
      root = document.createElement('div'); root.id = 'maris-closet'; box.appendChild(root);
      document.body.appendChild(overlay);
      overlay.addEventListener('click', function (e) { if (e.target === overlay) closeCloset(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !overlay.hidden && !(document.fullscreenElement || document.webkitFullscreenElement)) closeCloset(); });
    }
    overlay.hidden = false; document.documentElement.classList.add('mc-open');
    void overlay.offsetWidth; overlay.classList.add('is-open');
    if (!started) { started = true; start(root); }
    window.dispatchEvent(new Event('resize'));
    if (closeBtn) closeBtn.focus();
  }
  function closeCloset() {
    overlay.classList.remove('is-open'); document.documentElement.classList.remove('mc-open');
    setTimeout(function () { if (!overlay.classList.contains('is-open')) overlay.hidden = true; }, 250);
    door.focus();
  }
  door.addEventListener('click', openCloset);

  /* button drawings */
  var BADGE = '<path class="mc-badge-fill mc-badge-line" stroke-width="1.6" d="M24.00 4.40A6.54 6.54 0 0 1 35.52 8.14A6.54 6.54 0 0 1 42.64 17.94A6.54 6.54 0 0 1 42.64 30.06A6.54 6.54 0 0 1 35.52 39.86A6.54 6.54 0 0 1 24.00 43.60A6.54 6.54 0 0 1 12.48 39.86A6.54 6.54 0 0 1 5.36 30.06A6.54 6.54 0 0 1 5.36 17.94A6.54 6.54 0 0 1 12.48 8.14A6.54 6.54 0 0 1 24.00 4.40Z"/>';
  var LINE = 'stroke="#6b1f4f" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"';
  var DOT = '<g class="mc-dot"><path fill="#b8cf1c" stroke="#6b1f4f" stroke-width="1" d="M40 4.6c-1.4-2.2-4.6-1-3.9 1.4.5 1.6 2.6 2.9 3.9 4 1.3-1.1 3.4-2.4 3.9-4 .7-2.4-2.5-3.6-3.9-1.4z"/><\/g>';
  var ICONS = {
    tops: '<path fill="none" ' + LINE + ' d="M19.5 11.5v7.2M28.5 11.5v7.2"/><path fill="#ff8fc0" ' + LINE + ' d="M18.6 18.4c3.6 2.6 7.2 2.6 10.8 0l.9 6.6c-1 3-1 6 .5 10.2H17.2c1.5-4.2 1.5-7.2.5-10.2z"/><path fill="#b8cf1c" ' + LINE + ' d="M22.6 21.6l1.4 1 1.4-1v2.2l-1.4-1-1.4 1z"/><path fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".7" d="M20.6 27.5c-.4 2-.4 3.6 0 5"/>',
    bottoms: '<path fill="#5b8bd8" ' + LINE + ' d="M16.8 11.6h14.4l.6 4.2 1.9 20.2h-6.6l-3.1-15.6-3.1 15.6h-6.6l1.9-20.2z"/><path fill="none" stroke="#2d4f93" stroke-width="1" d="M17.2 15.4h13.6M24 15.4v4.4"/><path fill="none" stroke="#f6c24a" stroke-width=".9" stroke-dasharray="1.2 1" d="M15.6 33.6h5.4M27 33.6h5.4"/>',
    skirts: '<path fill="#ff7fb7" ' + LINE + ' d="M18.2 14.6h11.6l5 17.6H13.2z"/><path fill="#c2185b" ' + LINE + ' d="M18.2 14.6h11.6v2.6H18.2z"/><path fill="none" stroke="#6b1f4f" stroke-width="1" d="M20.8 17.2l-2.8 15M24 17.2v15M27.2 17.2l2.8 15"/><path fill="none" stroke="#fff" stroke-width="1" opacity=".6" d="M16.4 27.2h15.2"/>',
    dresses: '<path fill="none" ' + LINE + ' d="M20.4 10.6l.8 6.2M27.6 10.6l-.8 6.2"/><path fill="#9b5bd4" ' + LINE + ' d="M21 16.6c2 1.6 4 1.6 6 0 1.6 2.6 1.6 5 .1 7.4l7.3 12.4H13.6l7.3-12.4c-1.5-2.4-1.5-4.8.1-7.4z"/><path fill="#ff9ec7" ' + LINE + ' d="M20.6 22.8h6.8l-.4 2.2h-6z"/><path fill="none" stroke="#e7d2ff" stroke-width="1" stroke-linecap="round" d="M19 30.4l2-4M24 33.6v-7M29 30.4l-2-4"/>',
    outerwear: '<path fill="#3fc1c9" ' + LINE + ' d="M19.6 11.4l4.4 4 4.4-4 6.4 3.6 1.4 14.6h-4.4l-.6-7.4v8.8H16.8v-8.8l-.6 7.4h-4.4l1.4-14.6z"/><path fill="#fff8ee" ' + LINE + ' d="M19.6 11.4l4.4 4-2.6 6.4-3.6-6.6zM28.4 11.4l-4.4 4 2.6 6.4 3.6-6.6z"/><path fill="none" stroke="#1f8088" stroke-width="1" d="M24 15.4V31"/><circle cx="26" cy="24.6" r=".9" fill="#ff7fb7"/><circle cx="26" cy="28" r=".9" fill="#ff7fb7"/>',
    shoes: '<path fill="#e0287a" ' + LINE + ' d="M10.8 29.8c5.8.6 10.6-.6 14.6-4.6 3.4-3.4 6.6-5.2 9.2-3.8l2.4 2.8c.6 1.6-.6 3-2.6 3.4l-1.8 9.2h-1.8l.6-8c-5.6 2.2-12.8 4.4-20.6 3.4z"/><path fill="none" stroke="#ffb3d3" stroke-width="1.1" stroke-linecap="round" d="M15 30.2c4.2-.4 7.6-2 10.4-4.6"/><path fill="#b8cf1c" ' + LINE + ' d="M20.6 26.4c1.1-1.7 3.1-1.3 2.9.5-.2 1.4-1.7 2.4-2.9 3.1-1.2-.7-2.7-1.7-2.9-3.1-.2-1.8 1.8-2.2 2.9-.5z"/>',
    bags: '<path fill="none" stroke="#6b1f4f" stroke-width="1.4" d="M17.4 21.4c0-11 13.2-11 13.2 0"/><path fill="#b8cf1c" ' + LINE + ' d="M14.4 21.4h19.2l-1.6 13.4H16z"/><path fill="#d9ea6a" ' + LINE + ' d="M14.4 21.4h19.2l-3 5.6H17.4z"/><path fill="#ff5c9e" ' + LINE + ' d="M24 27.2c1.4-2.1 4-1.6 3.6.7-.3 1.8-2.2 3-3.6 3.9-1.4-.9-3.3-2.1-3.6-3.9-.4-2.3 2.2-2.8 3.6-.7z"/>',
    jewellery: '<path fill="none" stroke="#b07fd0" stroke-width="1.5" stroke-dasharray=".1 2.6" stroke-linecap="round" d="M13.6 12.6c1.6 9 6 13.4 10.4 13.4s8.8-4.4 10.4-13.4"/><path fill="#e0287a" ' + LINE + ' d="M24 30c1.9-2.9 5.6-2.2 5 1-.5 2.5-3.1 4.2-5 5.4-1.9-1.2-4.5-2.9-5-5.4-.6-3.2 3.1-3.9 5-1z"/><path fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".7" d="M21.4 31.2c.3-.8 1-1.2 1.7-1"/>',
    accessories: '<path fill="none" ' + LINE + ' d="M9.6 20.2l3-1.4h22.8l3 1.4"/><path fill="#ff9ecb" fill-opacity=".85" ' + LINE + ' d="M11.6 19.6h10.6c.6 0 1 .5.9 1.1l-.8 5.6c-.4 2.6-2.6 4.4-5.2 4.4h-.6c-2.8 0-5-2.2-5.2-5z"/><path fill="#c9a0ef" fill-opacity=".85" ' + LINE + ' d="M36.4 19.6H25.8c-.6 0-1 .5-.9 1.1l.8 5.6c.4 2.6 2.6 4.4 5.2 4.4h.6c2.8 0 5-2.2 5.2-5z"/><path fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8" d="M14.2 22.6l2.4-1.4M28.4 22.6l2.4-1.4"/>',
    random: '<path fill="#ff8fc0" ' + LINE + ' d="M14.6 18.2l9.4-5.2 9.4 5.2v10.8L24 34.4l-9.4-5.4z"/><path fill="#ffc2dc" ' + LINE + ' d="M14.6 18.2l9.4 5.2 9.4-5.2-9.4-5.2z"/><path fill="none" ' + LINE + ' d="M24 23.4v11"/><g fill="#fff8ee" stroke="#6b1f4f" stroke-width=".7"><circle cx="24" cy="18.2" r="1.3"/><circle cx="18.6" cy="24.4" r="1.2"/><circle cx="20.6" cy="29" r="1.2"/><circle cx="27.4" cy="25.2" r="1.2"/><circle cx="29.4" cy="28.4" r="1.2"/><\/g><path fill="#b8cf1c" d="M34.6 10.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    reset: '<path fill="none" stroke="#3fc1c9" stroke-width="3.6" stroke-linecap="round" d="M33.4 22.6a9.6 9.6 0 1 1-3.4-7.4"/><path fill="none" stroke="#6b1f4f" stroke-width="1.1" stroke-linecap="round" d="M33.4 22.6a9.6 9.6 0 1 1-3.4-7.4"/><path fill="#3fc1c9" ' + LINE + ' d="M27.6 11.6l6.4 1.6-2 6.2z"/><path fill="#ff5c9e" ' + LINE + ' d="M24 22.4c1.2-1.8 3.6-1.4 3.2.7-.3 1.5-2 2.6-3.2 3.3-1.2-.7-2.9-1.8-3.2-3.3-.4-2.1 2-2.5 3.2-.7z"/>',
    camera: '<path fill="#e0287a" ' + LINE + ' d="M13 18.4h5l2-3.4h8l2 3.4h5c1.2 0 2 .8 2 2v10.8c0 1.2-.8 2-2 2H13c-1.2 0-2-.8-2-2V20.4c0-1.2.8-2 2-2z"/><circle cx="24" cy="25.8" r="5.4" fill="#fff8ee" stroke="#6b1f4f" stroke-width="1.3"/><circle cx="24" cy="25.8" r="3.2" fill="#9b5bd4" stroke="#6b1f4f" stroke-width="1"/><circle cx="22.8" cy="24.6" r="1" fill="#fff"/><rect x="31" y="20.2" width="3" height="2" rx=".6" fill="#b8cf1c" stroke="#6b1f4f" stroke-width=".8"/>',
    close: '<path fill="#e0287a" stroke="#fff8ee" stroke-width="2.2" stroke-linejoin="round" d="M24 13.4c4.6-7 14.6-4.6 13 3.6-1.2 6.2-7.8 10.6-13 14.4-5.2-3.8-11.8-8.2-13-14.4-1.6-8.2 8.4-10.6 13-3.6z"/><path fill="none" stroke="#6b1f4f" stroke-width="1" stroke-linejoin="round" d="M24 13.4c4.6-7 14.6-4.6 13 3.6-1.2 6.2-7.8 10.6-13 14.4-5.2-3.8-11.8-8.2-13-14.4-1.6-8.2 8.4-10.6 13-3.6z"/><path fill="none" stroke="#fff8ee" stroke-width="2.6" stroke-linecap="round" d="M20.4 14.4l7.2 7.2M27.6 14.4l-7.2 7.2"/>',
    prev: '<path fill="none" stroke="#6b1f4f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M27 16.4L19.4 24l7.6 7.6"/>',
    layers: '<path fill="#9b5bd4" ' + LINE + ' d="M24 23.4l11.4 5.8L24 35l-11.4-5.8z"/><path fill="#3fc1c9" ' + LINE + ' d="M24 18.2L35.4 24 24 29.8 12.6 24z"/><path fill="#ff8fc0" ' + LINE + ' d="M24 13l11.4 5.8L24 24.6l-11.4-5.8z"/>',
    next: '<path fill="none" stroke="#6b1f4f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M21 16.4l7.6 7.6-7.6 7.6"/>'
  };
  var PAGER_BADGE = '<path fill="#d9ea6a" stroke="#8aa30f" stroke-width="1.6" d="M24.00 4.40A6.54 6.54 0 0 1 35.52 8.14A6.54 6.54 0 0 1 42.64 17.94A6.54 6.54 0 0 1 42.64 30.06A6.54 6.54 0 0 1 35.52 39.86A6.54 6.54 0 0 1 24.00 43.60A6.54 6.54 0 0 1 12.48 39.86A6.54 6.54 0 0 1 5.36 30.06A6.54 6.54 0 0 1 5.36 17.94A6.54 6.54 0 0 1 12.48 8.14A6.54 6.54 0 0 1 24.00 4.40Z"/>';
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C12.9 7.6 16.4 11.1 24 12 16.4 12.9 12.9 16.4 12 24 11.1 16.4 7.6 12.9 0 12 7.6 11.1 11.1 7.6 12 0Z"/><\/svg>';
  var HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 6.2c2.6-4 8.4-2.6 7.5 2-.7 3.6-4.6 6.2-7.5 8.4C9.1 14.4 5.2 11.8 4.5 8.2c-.9-4.6 4.9-6 7.5-2z"/><\/svg>';
  function art(key, badge, extra) {
    if (key === 'close') return '<svg viewBox="6 2 36 36" aria-hidden="true">' + ICONS.close + '<\/svg>';
    return '<svg viewBox="0 0 48 48" aria-hidden="true">' + badge + '<g transform="translate(24 24) scale(1.15) translate(-24 -24)">' + ICONS[key] + '<\/g>' + (extra || '') + '<\/svg>';
  }

  function start(root) {

    /* grid: [columns, rows], slot: what a piece replaces */
    var WARDROBE = {
      categories: [
        { id: 'tops',        name: 'Tops',        layer: 20, grid: [3, 3] },
        { id: 'bottoms',     name: 'Bottoms',     layer: 40, grid: [3, 2] },
        { id: 'skirts',      name: 'Skirts',      layer: 41, grid: [3, 3], slot: 'bottoms' },
        { id: 'dresses',     name: 'Dresses',     layer: 25, grid: [3, 2], clears: ['tops', 'bottoms'] },
        { id: 'outerwear',   name: 'Outerwear',   layer: 50, grid: [3, 2] },
        { id: 'shoes',       name: 'Shoes',       layer: 30, grid: [3, 3] },
        { id: 'bags',        name: 'Bags',        layer: 60, grid: [2, 2] },
        { id: 'jewellery',   name: 'Jewellery',   layer: 55, grid: [3, 3], ownSlots: true },
        { id: 'accessories', name: 'Accessories', layer: 65, grid: [3, 3], ownSlots: true }
      ],
      sheets: { 'clothes-1': [1855, 1755], 'clothes-2': [2018, 1173], 'shoes-1': [2008, 1095], 'clothes-3': [880, 626], 'accessories-1': [2041, 690] },
      /* sheet: [name, [x, y, w, h]], at: position on the 1024 x 1536 canvas */
      items: [
        { id: 'top-scoop-cami', name: 'Scoop cami', cat: 'tops', sheet: ['clothes-2', [1375, 460, 189, 337]], at: [408, 310, 189, 337] },
        { id: 'top-wide-tank', name: 'Wide tank', cat: 'tops', sheet: ['clothes-2', [1182, 460, 189, 339]], at: [408, 308, 189, 339] },
        { id: 'top-wrap-v', name: 'Wrap V', cat: 'tops', sheet: ['clothes-2', [1568, 460, 189, 337]], at: [408, 310, 189, 337] },
        { id: 'top-sweetheart', name: 'Sweetheart', cat: 'tops', sheet: ['clothes-2', [1761, 460, 189, 337]], at: [408, 310, 189, 337] },
        { id: 'top-loop-halter', name: 'Loop halter', cat: 'tops', sheet: ['clothes-3', [4, 4, 189, 382]], at: [408, 265, 189, 382] },
        { id: 'top-tube', name: 'Tube', cat: 'tops', sheet: ['clothes-2', [532, 808, 189, 273]], at: [408, 374, 189, 273] },
        { id: 'top-one-shoulder', name: 'One shoulder', cat: 'tops', sheet: ['clothes-2', [1417, 4, 189, 343]], at: [408, 304, 189, 343] },
        { id: 'top-cropped-cami', name: 'Cropped cami', cat: 'tops', sheet: ['clothes-2', [1027, 808, 169, 239]], at: [418, 310, 169, 239] },
        { id: 'top-swing-cami', name: 'Swing cami', cat: 'tops', sheet: ['clothes-2', [1610, 4, 221, 341]], at: [392, 310, 221, 341] },
        { id: 'top-baby-tee', name: 'Baby tee', cat: 'tops', sheet: ['clothes-2', [4, 460, 270, 340]], at: [368, 307, 270, 340] },
        { id: 'top-cap-sleeve', name: 'Cap sleeve', cat: 'tops', sheet: ['clothes-2', [278, 460, 274, 340]], at: [366, 307, 274, 340] },
        { id: 'top-v-tee', name: 'V tee', cat: 'tops', sheet: ['clothes-2', [556, 460, 274, 340]], at: [366, 307, 274, 340] },
        { id: 'top-elbow-tee', name: 'Elbow tee', cat: 'tops', sheet: ['clothes-2', [725, 808, 298, 242]], at: [354, 307, 298, 242] },
        { id: 'top-three-quarter', name: 'Three quarter', cat: 'tops', sheet: ['clothes-2', [834, 460, 344, 340]], at: [331, 307, 344, 340] },
        { id: 'top-long-sleeve', name: 'Long sleeve', cat: 'tops', sheet: ['clothes-2', [840, 4, 380, 425]], at: [313, 307, 380, 425] },
        { id: 'top-bell-sleeve', name: 'Bell sleeve', cat: 'tops', sheet: ['clothes-2', [402, 4, 434, 437]], at: [286, 307, 434, 437] },
        { id: 'jacket-open-jacket', name: 'Open jacket', cat: 'outerwear', sheet: ['clothes-1', [1360, 1150, 394, 448]], at: [306, 288, 394, 448] },
        { id: 'jacket-cropped-jacket', name: 'Cropped jacket', cat: 'outerwear', sheet: ['clothes-2', [4, 4, 394, 448]], at: [306, 288, 394, 448] },
        { id: 'jacket-cropped-shrug', name: 'Cropped shrug', cat: 'outerwear', sheet: ['clothes-3', [498, 4, 378, 428]], at: [314, 301, 378, 428] },
        { id: 'bottom-flared-jeans', name: 'Flared jeans', cat: 'bottoms', sheet: ['clothes-1', [739, 4, 260, 827]], at: [373, 617, 260, 827] },
        { id: 'bottom-skinny-jeans', name: 'Skinny jeans', cat: 'bottoms', sheet: ['clothes-1', [1620, 4, 231, 798]], at: [387, 617, 231, 798] },
        { id: 'bottom-wide-leg', name: 'Wide leg', cat: 'bottoms', sheet: ['clothes-1', [1003, 4, 272, 827]], at: [366, 617, 272, 827] },
        { id: 'bottom-shorts', name: 'Shorts', cat: 'bottoms', sheet: ['clothes-2', [1451, 808, 235, 139]], at: [385, 617, 235, 139] },
        { id: 'bottom-bermudas', name: 'Bermudas', cat: 'bottoms', sheet: ['clothes-2', [4, 808, 233, 317]], at: [386, 617, 233, 317] },
        { id: 'bottom-capris', name: 'Capris', cat: 'bottoms', sheet: ['clothes-1', [606, 1150, 231, 525]], at: [387, 617, 231, 525] },
        { id: 'skirt-denim-mini', name: 'Denim mini', cat: 'skirts', sheet: ['clothes-2', [1200, 808, 247, 176]], at: [379, 617, 247, 176] },
        { id: 'skirt-a-line-skirt', name: 'A line skirt', cat: 'skirts', sheet: ['clothes-2', [241, 808, 287, 286]], at: [359, 617, 287, 286] },
        { id: 'skirt-maxi-skirt', name: 'Maxi skirt', cat: 'skirts', sheet: ['clothes-1', [1279, 4, 337, 827]], at: [334, 617, 337, 827] },
        { id: 'dress-slip-mini', name: 'Slip mini', cat: 'dresses', sheet: ['clothes-1', [1115, 1150, 241, 497]], at: [382, 310, 241, 497] },
        { id: 'dress-tee-dress', name: 'Tee dress', cat: 'dresses', sheet: ['clothes-1', [841, 1150, 270, 500]], at: [368, 307, 270, 500] },
        { id: 'dress-halter-dress', name: 'Halter dress', cat: 'dresses', sheet: ['clothes-3', [197, 4, 297, 618]], at: [354, 265, 297, 618] },
        { id: 'dress-sweetheart-dress', name: 'Sweetheart dress', cat: 'dresses', sheet: ['clothes-1', [305, 1150, 297, 573]], at: [354, 310, 297, 573] },
        { id: 'dress-strapless-maxi', name: 'Strapless maxi', cat: 'dresses', sheet: ['clothes-1', [388, 4, 347, 1071]], at: [329, 374, 347, 1071] },
        { id: 'dress-long-sleeve-maxi', name: 'Long sleeve maxi', cat: 'dresses', sheet: ['clothes-1', [4, 4, 380, 1138]], at: [313, 307, 380, 1138] },
        { id: 'shoes-peep-toe', name: 'Peep toe', cat: 'shoes', sheet: ['shoes-1', [374, 890, 182, 111]], at: [410, 1416, 182, 111] },
        { id: 'shoes-pool-slide', name: 'Pool slide', cat: 'shoes', sheet: ['shoes-1', [560, 1016, 182, 65]], at: [410, 1458, 182, 65] },
        { id: 'shoes-barely-there', name: 'Barely there', cat: 'shoes', sheet: ['shoes-1', [1342, 728, 182, 125]], at: [410, 1398, 182, 125] },
        { id: 'shoes-cross-strap', name: 'Cross strap', cat: 'shoes', sheet: ['shoes-1', [190, 1016, 182, 72]], at: [410, 1451, 182, 72] },
        { id: 'shoes-t-strap-sandal', name: 'T strap sandal', cat: 'shoes', sheet: ['shoes-1', [1528, 728, 182, 125]], at: [410, 1398, 182, 125] },
        { id: 'shoes-platform-sandal', name: 'Platform sandal', cat: 'shoes', sheet: ['shoes-1', [580, 728, 184, 131]], at: [409, 1398, 184, 131] },
        { id: 'shoes-thong-sandal', name: 'Thong sandal', cat: 'shoes', sheet: ['shoes-1', [4, 1016, 182, 75]], at: [410, 1448, 182, 75] },
        { id: 'shoes-wrap-sandal', name: 'Wrap sandal', cat: 'shoes', sheet: ['shoes-1', [768, 728, 182, 130]], at: [410, 1393, 182, 130] },
        { id: 'shoes-double-band', name: 'Double band', cat: 'shoes', sheet: ['shoes-1', [1502, 890, 182, 84]], at: [410, 1439, 182, 84] },
        { id: 'shoes-gladiator', name: 'Gladiator', cat: 'shoes', sheet: ['shoes-1', [4, 728, 182, 154]], at: [410, 1369, 182, 154] },
        { id: 'shoes-low-top', name: 'Low top', cat: 'shoes', sheet: ['shoes-1', [954, 728, 190, 129]], at: [406, 1400, 190, 129] },
        { id: 'shoes-high-top', name: 'High top', cat: 'shoes', sheet: ['shoes-1', [1814, 4, 190, 162]], at: [406, 1367, 190, 162] },
        { id: 'shoes-clog', name: 'Clog', cat: 'shoes', sheet: ['shoes-1', [1308, 890, 190, 95]], at: [406, 1438, 190, 95] },
        { id: 'shoes-ballet-ribbons', name: 'Ballet ribbons', cat: 'shoes', sheet: ['shoes-1', [1628, 4, 182, 165]], at: [410, 1358, 182, 165] },
        { id: 'shoes-platform-boot', name: 'Platform boot', cat: 'shoes', sheet: ['shoes-1', [1434, 4, 190, 228]], at: [406, 1301, 190, 228] },
        { id: 'shoes-mid-calf', name: 'Mid calf', cat: 'shoes', sheet: ['shoes-1', [1246, 4, 184, 337]], at: [409, 1185, 184, 337] },
        { id: 'shoes-fold-over', name: 'Fold over', cat: 'shoes', sheet: ['shoes-1', [1036, 4, 206, 350]], at: [398, 1173, 206, 350] },
        { id: 'shoes-western', name: 'Western', cat: 'shoes', sheet: ['shoes-1', [832, 4, 200, 399]], at: [401, 1135, 200, 399] },
        { id: 'shoes-knee-high', name: 'Knee high', cat: 'shoes', sheet: ['shoes-1', [224, 4, 192, 505]], at: [405, 1029, 192, 505] },
        { id: 'shoes-go-go-boot', name: 'Go go boot', cat: 'shoes', sheet: ['shoes-1', [420, 4, 196, 484]], at: [403, 1047, 196, 484] },
        { id: 'shoes-thigh-high', name: 'Thigh high', cat: 'shoes', sheet: ['shoes-1', [4, 4, 216, 716]], at: [393, 811, 216, 716] },
        { id: 'bag-saddle-bag', name: 'Saddle bag', cat: 'bags', sheet: ['accessories-1', [277, 4, 266, 398]], at: [394, 310, 266, 398] },
        { id: 'bag-heart-crossbody', name: 'Heart crossbody', cat: 'bags', sheet: ['accessories-1', [4, 4, 269, 412]], at: [339, 313, 269, 412] },
        { id: 'necklace-ribbon-choker', name: 'Ribbon choker', cat: 'jewellery', sheet: ['accessories-1', [1686, 597, 56, 27]], at: [478, 264, 56, 27], slot: 'necklace' },
        { id: 'necklace-heart-locket', name: 'Heart locket', cat: 'jewellery', sheet: ['accessories-1', [237, 597, 66, 66]], at: [474, 287, 66, 66], slot: 'necklace' },
        { id: 'necklace-flower-pendant', name: 'Flower pendant', cat: 'jewellery', sheet: ['accessories-1', [4, 597, 84, 89]], at: [465, 297, 84, 89], slot: 'necklace' },
        { id: 'necklace-double-chain', name: 'Double chain', cat: 'jewellery', sheet: ['accessories-1', [1903, 424, 81, 92]], at: [466, 290, 81, 92], slot: 'necklace' },
        { id: 'earrings-hoops', name: 'Hoops', cat: 'jewellery', sheet: ['accessories-1', [934, 597, 168, 50]], at: [419, 180, 168, 50], slot: 'earrings' },
        { id: 'earrings-heart-drops', name: 'Heart drops', cat: 'jewellery', sheet: ['accessories-1', [1106, 597, 164, 49]], at: [421, 177, 164, 49], slot: 'earrings' },
        { id: 'earrings-daisy-studs', name: 'Daisy studs', cat: 'jewellery', sheet: ['accessories-1', [1746, 597, 158, 25]], at: [424, 171, 158, 25], slot: 'earrings' },
        { id: 'earrings-chandelier', name: 'Chandelier', cat: 'jewellery', sheet: ['accessories-1', [568, 597, 164, 55]], at: [421, 179, 164, 55], slot: 'earrings' },
        { id: 'bangle-bangle-stack', name: 'Bangle stack', cat: 'jewellery', sheet: ['accessories-1', [1440, 597, 43, 41]], at: [647, 685, 43, 41], slot: 'wrist-right' },
        { id: 'belt-skinny-belt', name: 'Skinny belt', cat: 'accessories', sheet: ['clothes-2', [4, 1133, 199, 36]], at: [403, 617, 199, 36], slot: 'belt' },
        { id: 'belt-hip-belt', name: 'Hip belt', cat: 'accessories', sheet: ['clothes-2', [1690, 808, 211, 55]], at: [397, 617, 211, 55], slot: 'belt' },
        { id: 'belt-waist-belt', name: 'Waist belt', cat: 'accessories', sheet: ['clothes-2', [1905, 808, 109, 48]], at: [448, 503, 109, 48], slot: 'belt' },
        { id: 'shades-oversized-shades', name: 'Oversized shades', cat: 'accessories', sheet: ['accessories-1', [736, 597, 148, 55]], at: [434, 134, 148, 55], slot: 'glasses' },
        { id: 'shades-cat-eye', name: 'Cat eye', cat: 'accessories', sheet: ['accessories-1', [1274, 597, 162, 45]], at: [427, 133, 162, 45], slot: 'glasses' },
        { id: 'shades-slim-frames', name: 'Slim frames', cat: 'accessories', sheet: ['accessories-1', [1487, 597, 150, 30]], at: [433, 143, 150, 30], slot: 'glasses' },
        { id: 'shades-heart-frames', name: 'Heart frames', cat: 'accessories', sheet: ['accessories-1', [307, 597, 150, 62]], at: [433, 129, 150, 62], slot: 'glasses' },
        { id: 'head-wide-headband', name: 'Wide headband', cat: 'accessories', sheet: ['accessories-1', [233, 424, 240, 158]], at: [376, 17, 240, 158], slot: 'head' },
        { id: 'clip-side-bow', name: 'Side bow', cat: 'accessories', sheet: ['accessories-1', [461, 597, 103, 62]], at: [378, 32, 103, 62], slot: 'hair-left' },
        { id: 'clip-butterfly-clips', name: 'Butterfly clips', cat: 'accessories', sheet: ['accessories-1', [92, 597, 69, 76]], at: [368, 72, 69, 76], slot: 'hair-left' },
        { id: 'clip-hibiscus-clip', name: 'Hibiscus clip', cat: 'accessories', sheet: ['accessories-1', [165, 597, 68, 67]], at: [547, 72, 68, 67], slot: 'hair-right' },
        { id: 'head-silk-bandana', name: 'Silk bandana', cat: 'accessories', sheet: ['accessories-1', [477, 424, 276, 155]], at: [341, 12, 276, 155], slot: 'head' },
        { id: 'head-newsboy-cap', name: 'Newsboy cap', cat: 'accessories', sheet: ['accessories-1', [1498, 424, 273, 121]], at: [352, 9, 273, 121], slot: 'head' },
        { id: 'head-bucket-hat', name: 'Bucket hat', cat: 'accessories', sheet: ['accessories-1', [757, 424, 316, 143]], at: [338, 15, 316, 143], slot: 'head' },
        { id: 'head-beret', name: 'Beret', cat: 'accessories', sheet: ['accessories-1', [1220, 424, 274, 134]], at: [335, 11, 274, 134], slot: 'head' },
        { id: 'scarf-neckerchief', name: 'Neckerchief', cat: 'accessories', sheet: ['accessories-1', [1775, 424, 124, 93]], at: [468, 266, 124, 93], slot: 'scarf' },
        { id: 'scarf-skinny-scarf', name: 'Skinny scarf', cat: 'accessories', sheet: ['accessories-1', [1354, 4, 125, 182]], at: [433, 267, 125, 182], slot: 'scarf' },
        { id: 'cuff-wide-cuff', name: 'Wide cuff', cat: 'accessories', sheet: ['accessories-1', [888, 597, 42, 54]], at: [645, 681, 42, 54], slot: 'wrist-right' },
        { id: 'watch-wristwatch', name: 'Wristwatch', cat: 'accessories', sheet: ['accessories-1', [1641, 597, 41, 30]], at: [314, 698, 41, 30], slot: 'wrist-left' },
        { id: 'warmers-arm-warmers', name: 'Arm warmers', cat: 'accessories', sheet: ['accessories-1', [1639, 4, 398, 173]], at: [302, 581, 398, 173], slot: 'arms' },
        { id: 'belt-hip-scarf', name: 'Hip scarf', cat: 'accessories', sheet: ['accessories-1', [4, 424, 225, 165]], at: [378, 607, 225, 165], slot: 'belt' }
      ]
    };

    var MARI_IMG = [302, 16, 398, 1503];
    var BURST = { tops: [400, 300, 620, 680], bottoms: [380, 620, 640, 1430], skirts: [380, 620, 640, 1000], dresses: [380, 300, 640, 1200],
                  outerwear: [360, 300, 660, 800], shoes: [410, 1330, 600, 1515], bags: [330, 500, 700, 1000], jewellery: [430, 230, 590, 520], accessories: [380, 80, 640, 700] };
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
    function place(e, x, y, w, h) {
      e.style.left = (x / SW * 100) + '%'; e.style.top = (y / SH * 100) + '%';
      if (w != null) e.style.width = (w / SW * 100) + '%';
      if (h != null) e.style.height = (h / SH * 100) + '%';
    }
    function within(e, r, W, H) {
      e.style.left = (r[0] / W * 100) + '%'; e.style.top = (r[1] / H * 100) + '%';
      e.style.width = (r[2] / W * 100) + '%'; e.style.height = (r[3] / H * 100) + '%';
    }
    function note(html) { var n = el('div', 'mc-note', html); root.appendChild(n); }

    if (!window.MC_SETTINGS) { root.appendChild(el('div', 'mc-stage')); note("mari's closet couldn't read its settings. Look for a missing backtick or comma."); return; }
    var need = ['apartment', 'wardrobe-open', 'wardrobe-closed', 'mari'];
    Object.keys(WARDROBE.sheets).forEach(function (k) { need.push(k + '-sheet'); });
    var missing = need.filter(function (k) { return !LINKS[k]; });
    if (missing.length) {
      root.appendChild(el('div', 'mc-stage'));
      note("mari's closet still needs " + missing.length + ' picture link' + (missing.length > 1 ? 's' : '') + ' in its settings:<br><code>' + missing.join(', ') + '<\/code>');
      return;
    }

    var cats = {}, items = {}, byCat = {}, equipped = {}, page = {};
    WARDROBE.categories.forEach(function (c) { cats[c.id] = c; byCat[c.id] = []; });
    WARDROBE.items.forEach(function (it) {
      if (!cats[it.cat]) return;
      items[it.id] = it; byCat[it.cat].push(it);
    });
    function link(sheet) { return LINKS[sheet + '-sheet']; }
    function slotOf(it) { var c = cats[it.cat]; return it.slot || (c.ownSlots ? it.cat + ':' + it.id : (c.slot || c.id)); }
    function clearsOf(it) { return it.clears || cats[it.cat].clears || []; }

    /* order: pieces moved by hand, base[id]: where a piece normally goes */
    var order = {}, base = {};
    WARDROBE.items.forEach(function (it, i) { if (items[it.id]) base[it.id] = (it.layer || cats[it.cat].layer) * 1000 + i; });
    function depth(id) { return order[id] || base[id]; }

    function piece(part, cls) {
      var size = WARDROBE.sheets[part[0]], c = part[1];
      var box = el('div', 'mc-sp' + (cls ? ' ' + cls : '')), im = el('img');
      im.alt = ''; im.src = link(part[0]); im.draggable = false;
      im.style.width = (size[0] / c[2] * 100) + '%'; im.style.height = (size[1] / c[3] * 100) + '%';
      im.style.left = (-c[0] / c[2] * 100) + '%'; im.style.top = (-c[1] / c[3] * 100) + '%';
      box.appendChild(im); return box;
    }

    /* stage */
    root.classList.add('mc-root');
    var stage = el('div', 'mc-stage'); root.appendChild(stage);
    var scene = el('div', 'mc-scene'); stage.appendChild(scene);
    var loading = el('div', 'mc-loading', STAR_SVG); stage.appendChild(loading);
    var bg = el('img', 'mc-bg'); bg.alt = "Mari's apartment"; bg.src = LINKS.apartment; scene.appendChild(bg);
    var tw = el('div', 'mc-tw-layer'); scene.appendChild(tw);

    /* doll */
    var M = LAYOUT.mari;
    var doll = el('div', 'mc-doll'); place(doll, M.x, M.y, 1024 * M.s, 1536 * M.s); scene.appendChild(doll);
    doll.setAttribute('role', 'img'); doll.setAttribute('aria-label', 'Mari');
    var mari = el('img', 'mc-mari'); mari.alt = ''; mari.src = LINKS.mari; mari.style.zIndex = 10000; within(mari, MARI_IMG, 1024, 1536); doll.appendChild(mari);
    var imgs = {};
    WARDROBE.items.forEach(function (it) {
      if (!items[it.id]) return;
      var im = piece(it.sheet, 'mc-wear'); im.style.zIndex = depth(it.id);
      within(im, it.at, 1024, 1536); doll.appendChild(im); imgs[it.id] = im;
    });

    /* wardrobe */
    var A = WARDROBE_ART, W = LAYOUT.wardrobe;
    var wardBox = [W.x - A.centreX * W.s, W.floor - A.feetY * W.s, A.w * W.s, A.h * W.s];
    var shadow = el('div', 'mc-shadow'); place(shadow, W.x - LAYOUT.shadow.w / 2, W.floor - LAYOUT.shadow.h / 2, LAYOUT.shadow.w, LAYOUT.shadow.h); scene.appendChild(shadow);
    var ward = el('div', 'mc-ward is-closed'); place(ward, wardBox[0], wardBox[1], wardBox[2], wardBox[3]); scene.appendChild(ward);
    function art_(r) { return [r[0], r[1], r[2] - r[0], r[3] - r[1]]; }
    function pct(x, y) { return (x / A.w * 100).toFixed(3) + '% ' + (y / A.h * 100).toFixed(3) + '%'; }
    var backing = el('div', 'mc-backing'); within(backing, art_(A.backing), A.w, A.h); ward.appendChild(backing);
    var openInner = el('img', 'mc-wimg'); openInner.alt = ''; openInner.src = LINKS['wardrobe-open']; ward.appendChild(openInner);
    var openPanels = el('img', 'mc-wimg mc-panels'); openPanels.alt = ''; openPanels.src = LINKS['wardrobe-open']; ward.appendChild(openPanels);
    var bodyClip = 'polygon(' + pct(A.body[0], 0) + ',' + pct(A.body[1], 0) + ',' + pct(A.body[1], A.h) + ',' + pct(A.body[0], A.h) + ')';
    var panelClip = 'polygon(' + [pct(A.panels[0][0], 0), pct(A.panels[0][1], 0), pct(A.panels[0][1], A.h), pct(A.panels[0][0], A.h), pct(A.panels[0][0], 0),
                                  pct(A.panels[1][0], 0), pct(A.panels[1][1], 0), pct(A.panels[1][1], A.h), pct(A.panels[1][0], A.h), pct(A.panels[1][0], 0)].join(',') + ')';
    openInner.style.clipPath = openInner.style.webkitClipPath = bodyClip;
    openPanels.style.clipPath = openPanels.style.webkitClipPath = panelClip;
    var inv = el('div', 'mc-inv'); within(inv, art_(A.interior), A.w, A.h); ward.appendChild(inv);
    var fix = 'translate(' + (A.closedFix.dx / A.w * 100) + '%,' + (A.closedFix.dy / A.h * 100) + '%) scale(' + A.closedFix.s + ')';
    var closedImg = el('img', 'mc-wimg'); closedImg.alt = ''; closedImg.src = LINKS['wardrobe-closed']; closedImg.style.transform = fix; ward.appendChild(closedImg);
    function doorClip(x0, x1) {
      var pts = A.doorTop.filter(function (p) { return p[0] >= x0 && p[0] <= x1; });
      var out = [pct(x0, pts[0][1])].concat(pts.map(function (p) { return pct(p[0], p[1]); }), [pct(x1, pts[pts.length - 1][1]), pct(x1, A.doorBottom), pct(x0, A.doorBottom)]);
      return 'polygon(' + out.join(',') + ')';
    }
    var leaves = [[A.body[0], A.seam, -1], [A.seam, A.body[1], 1]].map(function (d) {
      var leaf = el('div', 'mc-leaf'), im = el('img'); im.alt = ''; im.src = LINKS['wardrobe-closed']; im.style.transform = fix; leaf.appendChild(im);
      leaf.style.clipPath = leaf.style.webkitClipPath = doorClip(d[0], d[1]);
      leaf.style.transformOrigin = ((d[2] < 0 ? d[0] : d[1]) / A.w * 100) + '% 50%';
      leaf._dir = d[2]; leaf.style.display = 'none'; ward.appendChild(leaf); return leaf;
    });
    var wOpen = el('button', 'mc-whit mc-wopen'); wOpen.type = 'button'; wOpen.setAttribute('aria-label', 'Open the wardrobe');
    within(wOpen, [A.body[0], 60, A.body[1] - A.body[0], A.doorBottom - 60], A.w, A.h); ward.appendChild(wOpen);
    [-46, 46].forEach(function (dx) { var g = el('span', 'mc-handle-glint', STAR_SVG); within(g, [A.handles[0] + dx - 22, A.handles[1] - 22, 44, 44], A.w, A.h); ward.appendChild(g); });
    var wShut = A.panels.map(function (p) {
      var b = el('button', 'mc-whit'); b.type = 'button'; b.setAttribute('aria-label', 'Close the wardrobe'); b.hidden = true;
      within(b, [p[0], 250, p[1] - p[0], A.doorBottom - 250], A.w, A.h); ward.appendChild(b); return b;
    });

    var fx = el('div', 'mc-fx'); scene.appendChild(fx);
    var flash = el('div', 'mc-flash'); scene.appendChild(flash);

    /* buttons */
    function button(key, label, tip, x, y, size, art_html, cls) {
      var b = el('button', 'mc-ui ' + (cls || ''), art_html); b.type = 'button'; b.setAttribute('aria-label', label);
      if (tip) { b.setAttribute('data-tip', label); b.classList.add('mc-tip-' + tip); }
      place(b, x - size / 2, y - size / 2, size, size); scene.appendChild(b); return b;
    }
    var C = LAYOUT.cats;
    WARDROBE.categories.forEach(function (c, i) {
      var b = button(c.id, c.name, 'left', C.x, C.top + i * C.gap + C.size / 2, C.size, art(c.id, BADGE, DOT), 'mc-cat');
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { chooseCategory(c.id); });
      c._btn = b;
    });
    var layBtn = button('layers', 'Layers', 'left', C.x, C.top + WARDROBE.categories.length * C.gap + C.size / 2, C.size, art('layers', BADGE, DOT), 'mc-cat');
    layBtn.addEventListener('click', function () { chooseCategory('layers'); });
    var AC = LAYOUT.actions, actNames = { random: 'Random outfit', reset: 'Start over', camera: 'Take a picture' };
    ['random', 'reset', 'camera'].forEach(function (k) {
      var b = button(k, actNames[k], 'up', AC[k][0], AC[k][1], AC.size, art(k, BADGE));
      b.addEventListener('click', function () { ({ random: randomOutfit, reset: resetOutfit, camera: takePicture })[k](); });
    });
    var CL = LAYOUT.close;
    closeBtn = button('close', "Close mari's closet", 'left', CL.x, CL.y, CL.size, art('close'));
    closeBtn.addEventListener('click', closeCloset);
    var PG = LAYOUT.pager, pager = {};
    ['prev', 'next'].forEach(function (k) {
      var b = button(k, k === 'prev' ? 'Previous page' : 'Next page', 'up', PG[k][0], PG[k][1], PG.size, art(k, PAGER_BADGE), 'mc-pager');
      b.addEventListener('click', function () { turnPage(k === 'prev' ? -1 : 1); });
      pager[k] = b;
    });
    var dots = el('div', 'mc-dots'); place(dots, PG.dots[0] - 50, PG.dots[1] - 10, 100, 20); scene.appendChild(dots);
    var full = button('full', 'Larger view', '', 1497, 984, 40, '<svg viewBox="0 0 48 48" aria-hidden="true">' + PAGER_BADGE + '<path fill="none" stroke="#6b1f4f" stroke-width="2.4" stroke-linecap="round" d="M15 20v-5h5M33 20v-5h-5M15 28v5h5M33 28v5h-5"/><\/svg>', 'mc-full');

    /* dressing */
    function isOn(id) { return equipped[slotOf(items[id])] === id; }
    function updateDoll() {
      Object.keys(imgs).forEach(function (id) {
        var on = isOn(id); if (!on) delete order[id];
        imgs[id].classList.toggle('is-on', on); imgs[id].style.zIndex = depth(id);
      });
      if (current === 'layers' && state !== 'closed') renderLayers();
      var bs = inv.querySelectorAll('.mc-item');
      for (var i = 0; i < bs.length; i++) {
        var w = isOn(bs[i].getAttribute('data-id'));
        bs[i].classList.toggle('is-on', w); bs[i].setAttribute('aria-pressed', w ? 'true' : 'false');
      }
    }
    /* layers: front piece first */
    function worn() { return Object.keys(equipped).map(function (s) { return equipped[s]; }).sort(function (a, b) { return depth(b) - depth(a); }); }
    function restack(ids) {
      var z = worn().map(depth);
      ids.forEach(function (id, i) { order[id] = z[i]; });
      ids.forEach(function (id) { imgs[id].style.zIndex = order[id]; });
    }
    function renderLayers() {
      var ids = worn(), box = el('div', 'mc-lay');
      inv.innerHTML = '';
      if (ids.length < 2) { inv.appendChild(el('div', 'mc-soon', STAR_SVG + 'put on a few things first!' + STAR_SVG)); return; }
      box.appendChild(el('span', '', 'in front'));
      ids.forEach(function (id) { box.appendChild(layerRow(id, box)); });
      box.appendChild(el('span', '', 'in the back'));
      if (Object.keys(order).length) {
        var n = el('button', 'mc-norm', 'back to normal'); n.type = 'button';
        n.addEventListener('click', function () { order = {}; updateDoll(); }); box.appendChild(n);
      }
      inv.appendChild(box);
    }
    function layerRow(id, box) {
      var it = items[id], row = el('div', 'mc-row'), th = el('span', 'mc-thumb'), src = it.sheet, k = src[1][2] / src[1][3];
      row._id = id; row.appendChild(el('span', 'mc-grip'));
      var p = piece(src), w = Math.min(54, 48 * k), h = w / k; within(p, [(54 - w) / 2, (48 - h) / 2, w, h], 54, 48); th.appendChild(p); row.appendChild(th);
      row.appendChild(el('b', '', it.name));
      function rows() { return [].slice.call(box.querySelectorAll('.mc-row')); }
      function save() { restack(rows().map(function (r) { return r._id; })); }
      [['up', -1, 'forward', 'M16.4 27l7.6-7.6 7.6 7.6'], ['down', 1, 'back', 'M16.4 21l7.6 7.6 7.6-7.6']].forEach(function (d) {
        var b = el('button', 'mc-mv mc-' + d[0], '<svg viewBox="0 0 48 48" aria-hidden="true">' + PAGER_BADGE + '<path fill="none" stroke="#6b1f4f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="' + d[3] + '"/><\/svg>');
        b.type = 'button'; b.setAttribute('aria-label', 'Move ' + it.name + ' ' + d[2]);
        b.addEventListener('click', function () {
          var ids = rows().map(function (r) { return r._id; }), i = ids.indexOf(id), j = i + d[1], top = box.scrollTop;
          if (j < 0 || j >= ids.length) return;
          ids[i] = ids[j]; ids[j] = id; restack(ids); burst(it.cat, true); renderLayers();
          inv.firstChild.scrollTop = top;
          var again = inv.querySelector('[aria-label="Move ' + it.name + ' ' + d[2] + '"]'); if (again) again.focus({ preventScroll: true });
        });
        row.appendChild(b);
      });
      row.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button') || e.button || (e.pointerType !== 'mouse' && !e.target.closest('.mc-grip'))) return;
        e.preventDefault(); row.classList.add('is-held'); var moved = false;
        function move(ev) {
          var o = rows().filter(function (r) { var q = r.getBoundingClientRect(); return r !== row && ev.clientY > q.top && ev.clientY < q.bottom; })[0];
          if (!o) return;
          box.insertBefore(row, o.compareDocumentPosition(row) & 4 ? o : o.nextSibling); moved = true; save();
        }
        function up() {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          row.classList.remove('is-held'); if (moved) { burst(it.cat, true); renderLayers(); }
        }
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
      return row;
    }
    function put(it) {
      var s = slotOf(it), cl = clearsOf(it);
      Object.keys(equipped).forEach(function (o) {
        var other = items[equipped[o]]; if (!other) return;
        if (cl.indexOf(o) >= 0 || clearsOf(other).indexOf(s) >= 0) delete equipped[o];
      });
      equipped[s] = it.id;
    }
    function equip(id) { var it = items[id]; put(it); updateDoll(); burst(it.cat); }
    function toggle(id) {
      var it = items[id];
      if (isOn(id)) { delete equipped[slotOf(it)]; updateDoll(); burst(it.cat, true); }
      else equip(id);
    }
    function pick(catId) { var l = byCat[catId]; return l.length ? l[Math.floor(Math.random() * l.length)] : null; }
    function randomOutfit() {
      equipped = {}; order = {};
      var dress = Math.random() < 0.3 && pick('dresses');
      if (dress) put(dress);
      else {
        var top = pick('tops'); if (top) put(top);
        var low = byCat.bottoms.concat(byCat.skirts); if (low.length) put(low[Math.floor(Math.random() * low.length)]);
      }
      put(pick('shoes'));
      ['outerwear', 'bags', 'jewellery', 'accessories'].forEach(function (c) { var it = Math.random() < 0.4 && pick(c); if (it) put(it); });
      updateDoll(); ['tops', 'bottoms', 'shoes'].forEach(function (c) { burst(c); });
    }
    function resetOutfit() {
      equipped = {}; updateDoll();
      ['tops', 'bottoms', 'shoes'].forEach(function (c) { burst(c, true); });
    }

    /* sparkles */
    function burst(catId, soft) {
      if (calm) return;
      var r = BURST[catId]; if (!r) return;
      var x0 = M.x + r[0] * M.s, y0 = M.y + r[1] * M.s, x1 = M.x + r[2] * M.s, y1 = M.y + r[3] * M.s;
      var n = soft ? 5 : 10;
      for (var i = 0; i < n; i++) {
        var s = el('span', 'mc-spk' + (i % 3 === 1 ? ' pink' : '') + (i % 2 ? ' small' : ''), STAR_SVG);
        var x = x0 + Math.random() * (x1 - x0), y = y0 + Math.random() * (y1 - y0);
        var ang = Math.atan2(y - (y0 + y1) / 2, x - (x0 + x1) / 2), d = 60 + Math.random() * 80;
        place(s, x, y);
        s.style.setProperty('--dx', (Math.cos(ang) * d) + '%'); s.style.setProperty('--dy', (Math.sin(ang) * d) + '%');
        s.style.animationDelay = (Math.random() * 0.18) + 's';
        fx.appendChild(s);
        setTimeout((function (n) { return function () { if (n.parentNode) n.parentNode.removeChild(n); }; })(s), 1200);
      }
    }
    LAYOUT.stars.forEach(function (p) { var t = el('span', 'mc-tw', STAR_SVG); place(t, p[0] - 7, p[1] - 7, 14, 14); tw.appendChild(t); });
    function twinkle() {
      var all = tw.children; if (!all.length) return;
      var t = all[Math.floor(Math.random() * all.length)];
      t.classList.remove('go'); void t.offsetWidth; t.classList.add('go');
    }
    if (!calm) setInterval(twinkle, 1700);

    /* open and close */
    var T = { open: 330, close: 270, page: 140 };
    var state = 'closed', busy = false, current = 'tops', want = null;
    function setLeaves(angle) { leaves.forEach(function (l) { l.style.transform = 'rotateY(' + (angle * l._dir) + 'deg)'; }); }
    function animate(from, to, ms, each, done) {
      if (calm || !ms) { each(1); done(); return; }
      var t0 = null;
      function step(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        each(e);
        if (k < 1) requestAnimationFrame(step); else done();
      }
      requestAnimationFrame(step);
    }
    function showState(s) {
      state = s;
      ward.classList.toggle('is-closed', s === 'closed');
      closedImg.style.display = s === 'closed' ? '' : 'none';
      leaves.forEach(function (l) { l.style.display = s === 'opening' || s === 'closing' ? '' : 'none'; });
      openPanels.style.opacity = s === 'open' ? 1 : 0;
      inv.style.visibility = s === 'closed' ? 'hidden' : '';
      wOpen.hidden = s !== 'closed';
      wShut.forEach(function (b) { b.hidden = s !== 'open'; });
      showPager(s === 'open');
    }
    function openDoors(done) {
      showState('opening'); setLeaves(0);
      animate(0, 1, T.open, function (e) { setLeaves(e * 90); openPanels.style.opacity = Math.max(0, (e - .6) / .4); }, function () { showState('open'); done(); });
    }
    function closeDoors(done) {
      showState('closing'); setLeaves(90);
      animate(0, 1, T.close, function (e) { setLeaves((1 - e) * 90); openPanels.style.opacity = Math.max(0, 1 - e / .35); }, function () { showState('closed'); done(); });
    }
    function pump() {
      if (busy) return;
      if (state === 'closed' && want && want !== 'shut') {
        busy = true; current = want; want = null; markCategory(); renderInv();
        openDoors(function () { busy = false; pump(); });
      } else if (state === 'open' && want && want !== current) {
        busy = true;
        closeDoors(function () { busy = false; setTimeout(pump, calm ? 0 : 40); });
      } else if (state === 'open' && want === 'shut') {
        busy = true; want = null;
        closeDoors(function () { busy = false; pump(); });
      } else want = null;
    }
    function chooseCategory(id) {
      if (state === 'open' && id === current && !busy) return;
      want = id; pump();
    }
    wOpen.addEventListener('click', function () { want = current; pump(); });
    wShut.forEach(function (b) { b.addEventListener('click', function () { want = 'shut'; pump(); }); });

    function markCategory() {
      WARDROBE.categories.concat({ id: 'layers', _btn: layBtn }).forEach(function (c) { c._btn.classList.toggle('is-active', c.id === current); c._btn.setAttribute('aria-pressed', c.id === current ? 'true' : 'false'); });
    }

    /* shelves */
    function pages(catId) { var c = cats[catId]; return !c ? 1 : Math.max(1, Math.ceil(byCat[catId].length / (c.grid[0] * c.grid[1]))); }
    function renderInv() {
      if (current === 'layers') { renderLayers(); showPager(false); return; }
      var c = cats[current], per = c.grid[0] * c.grid[1], n = pages(current);
      var pg = page[current] = Math.min(page[current] || 0, n - 1);
      var list = byCat[current].slice(pg * per, pg * per + per);
      var IW = A.interior[2] - A.interior[0], IH = A.interior[3] - A.interior[1];
      var cw = IW / c.grid[0], ch = IH / c.grid[1], pad = 0.1;
      inv.innerHTML = '';
      list.forEach(function (it, i) {
        var col = i % c.grid[0], row = Math.floor(i / c.grid[0]);
        var src = it.sheet, r = src[1], ratio = r[2] / r[3];
        var maxW = cw * (1 - pad * 2), maxH = ch * (1 - pad * 2), w = maxW, h = w / ratio;
        if (h > maxH) { h = maxH; w = h * ratio; }
        var b = el('button', 'mc-item'); b.type = 'button'; b.setAttribute('data-id', it.id); b.setAttribute('aria-label', it.name);
        within(b, [col * cw + (cw - w) / 2, row * ch + (ch - h) / 2, w, h], IW, IH);
        b.appendChild(piece(src));
        b.appendChild(el('span', 'mc-hs', STAR_SVG)); b.appendChild(el('span', 'mc-badge', STAR_SVG));
        wireItem(b, it); inv.appendChild(b);
      });
      updateDoll(); showPager(state === 'open');
    }
    function showPager(on) {
      var n = pages(current), pg = page[current] || 0, show = on && n > 1;
      pager.prev.classList.toggle('is-on', show); pager.next.classList.toggle('is-on', show);
      dots.classList.toggle('is-on', show);
      if (!show) { dots.innerHTML = ''; return; }
      var h = ''; for (var i = 0; i < n; i++) h += HEART_SVG.replace('<svg ', '<svg class="' + (i === pg ? 'is-now' : '') + '" ');
      dots.innerHTML = h;
      pager.prev.setAttribute('aria-label', 'Previous page (' + (pg + 1) + ' of ' + n + ')');
      pager.next.setAttribute('aria-label', 'Next page (' + (pg + 1) + ' of ' + n + ')');
    }
    var flipping = 0;
    function turnPage(dir) {
      if (state !== 'open' || busy) return;
      var n = pages(current); page[current] = ((page[current] || 0) + dir + n) % n;
      if (calm) { renderInv(); return; }
      var my = ++flipping; inv.classList.add('is-out');
      setTimeout(function () { if (my !== flipping) return; renderInv(); inv.classList.remove('is-out'); }, T.page);
    }

    /* click or drag to wear */
    function wireItem(b, it) {
      b.addEventListener('click', function (e) { if (e.detail === 0) toggle(it.id); });
      b.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        e.preventDefault();
        var sx = e.clientX, sy = e.clientY, ghost = null, rect = b.getBoundingClientRect();
        try { b.setPointerCapture(e.pointerId); } catch (err) { }
        function overDoll(x, y) {
          var r = mari.getBoundingClientRect(), pad = r.width * 0.1;
          return x > r.left - pad && x < r.right + pad && y > r.top && y < r.bottom;
        }
        function move(ev) {
          if (!ghost) {
            if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 9) return;
            ghost = piece(it.sheet, 'mc-ghost');
            ghost.style.width = (rect.width * 0.9) + 'px'; ghost.style.height = (rect.height * 0.9) + 'px';
            document.body.appendChild(ghost); b.classList.add('is-dragging');
          }
          ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
          ghost.classList.toggle('is-over', overDoll(ev.clientX, ev.clientY));
        }
        function stop() { b.removeEventListener('pointermove', move); b.removeEventListener('pointerup', up); b.removeEventListener('pointercancel', cancel); }
        function up(ev) {
          stop();
          if (!ghost) { toggle(it.id); return; }
          b.classList.remove('is-dragging');
          if (overDoll(ev.clientX, ev.clientY)) { ghost.parentNode.removeChild(ghost); if (!isOn(it.id)) equip(it.id); else burst(it.cat); return; }
          back();
        }
        function back() {
          var g = ghost; g.classList.add('is-back');
          g.style.left = (rect.left + rect.width / 2) + 'px'; g.style.top = (rect.top + rect.height / 2) + 'px';
          setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 280);
        }
        function cancel() { stop(); b.classList.remove('is-dragging'); if (ghost) back(); }
        b.addEventListener('pointermove', move); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', cancel);
      });
    }

    /* camera */
    var toastT;
    function toast(msg) {
      var t = root.querySelector('.mc-toast') || stage.appendChild(el('div', 'mc-toast'));
      t.textContent = msg; t.style.opacity = 1;
      clearTimeout(toastT); toastT = setTimeout(function () { t.style.opacity = 0; }, 3200);
    }
    function noSave() { toast("The camera can't save pictures here, but you can screenshot your outfit!"); }
    var safe = {};
    function safeCopy(src, cb) {
      if (safe[src]) { if (safe[src].ok) cb(safe[src].im); else if (safe[src].ok === false) cb(null); else safe[src].wait.push(cb); return; }
      var im = new Image(), rec = safe[src] = { im: im, wait: [cb] };
      im.crossOrigin = 'anonymous';
      im.onload = function () { rec.ok = true; rec.wait.forEach(function (f) { f(im); }); };
      im.onerror = function () { rec.ok = false; rec.wait.forEach(function (f) { f(null); }); };
      im.src = src;
    }
    function takePicture() {
      flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
      var P = LAYOUT.photo;
      var parts = [{ src: LINKS.apartment, room: true }, { src: LINKS.mari, at: MARI_IMG, z: 10000 }];
      Object.keys(equipped).forEach(function (s) { var it = items[equipped[s]]; if (it) parts.push({ src: link(it.sheet[0]), from: it.sheet[1], at: it.at, z: depth(it.id) }); });
      parts.sort(function (a, b) { return a.room ? -1 : b.room ? 1 : a.z - b.z; });
      var left = parts.length, bad = false;
      parts.forEach(function (p) { safeCopy(p.src, function (im) { if (!im) bad = true; p.im = im; if (--left === 0) draw(); }); });
      function draw() {
        if (bad) { noSave(); return; }
        var K = 2, c = document.createElement('canvas');
        c.width = (P[2] - P[0]) * K; c.height = (P[3] - P[1]) * K;
        var g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
        parts.forEach(function (p) {
          if (p.room) { g.drawImage(p.im, P[0], P[1], P[2] - P[0], P[3] - P[1], 0, 0, c.width, c.height); return; }
          var a = p.at, s = M.s, x = M.x + a[0] * s - P[0], y = M.y + a[1] * s - P[1];
          if (p.from) g.drawImage(p.im, p.from[0], p.from[1], p.from[2], p.from[3], x * K, y * K, a[2] * s * K, a[3] * s * K);
          else g.drawImage(p.im, x * K, y * K, a[2] * s * K, a[3] * s * K);
        });
        save(c);
      }
    }
    function save(c) {
      var name = 'maris-closet-outfit.png';
      try {
        c.toBlob(function (blob) {
          if (!blob) { noSave(); return; }
          var u = URL.createObjectURL(blob), a = document.createElement('a');
          a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
        }, 'image/png');
      } catch (err) { noSave(); }
    }

    /* resize, fullscreen */
    function onResize() {
      var w = stage.getBoundingClientRect().width || SW;
      stage.style.setProperty('--u', (w / SW).toFixed(4));
      root.classList.toggle('mc-small', w < 760 && !!(root.requestFullscreen || root.webkitRequestFullscreen) && !(document.fullscreenElement || document.webkitFullscreenElement));
    }
    window.addEventListener('resize', onResize);
    document.addEventListener('fullscreenchange', onResize); document.addEventListener('webkitfullscreenchange', onResize);
    full.addEventListener('click', function () {
      var p = root.requestFullscreen ? root.requestFullscreen() : root.webkitRequestFullscreen && root.webkitRequestFullscreen();
      if (p && p.then) p.then(function () { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () { }); }).catch(function () { });
    });
    onResize();

    /* preload */
    var srcs = [LINKS.apartment, LINKS.mari, LINKS['wardrobe-open'], LINKS['wardrobe-closed']], broken = [];
    Object.keys(WARDROBE.sheets).forEach(function (k) { srcs.push(link(k)); });
    var left = srcs.length;
    function done() {
      if (--left > 0) return;
      stage.classList.add('mc-ready');
      showState('closed'); markCategory(); updateDoll(); onResize();
      if (broken.length) toast(broken.length + " picture link" + (broken.length > 1 ? "s aren't" : " isn't") + ' loading. Check the settings.');
    }
    srcs.forEach(function (s) {
      var im = new Image(); im.onload = done; im.onerror = function () { broken.push(s); done(); }; im.src = s;
    });
  }
})();
