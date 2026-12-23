{
  // The Tools menu closes with a click outside or Escape.
  const menu = document.querySelector('nav details');
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
}
if (document.getElementById('wave')) {
  const svg = document.getElementById('wave'), box = document.getElementById('letter'), say = document.getElementById('say');
  let letter = 'S';
  // One 8N1 frame: idle high, start bit low, eight data bits with the lowest first, stop bit high.
  const draw = () => {
    const w = svg.clientWidth, h = svg.clientHeight, code = letter.charCodeAt(0);
    if (!w) return;
    const data = [...Array(8)].map((_, i) => code >> i & 1);
    const bits = [1, 0, ...data, 1, 1], step = w / bits.length, hi = 44, lo = h - 74;
    const y = b => b ? hi : lo;
    let line = `M0 ${y(1)}`, out = '';
    bits.forEach((b, i) => { line += `V${y(b)}H${(i + 1) * step}`; });
    data.forEach((b, i) => {
      const x = (i + 2) * step;
      if (b) out += `<rect x="${x}" y="${hi}" width="${step}" height="${lo - hi}" fill="#ffffff2e"/>`;
      out += `<text class="bit${b ? ' on' : ''}" x="${x + step / 2}" y="${h - 38}">${b}</text>`;
    });
    for (let i = 1; i < bits.length; i++) out += `<path d="M${i * step} ${hi - 14}V${lo + 14}" stroke="#ffffff55" stroke-dasharray="2 5"/>`;
    out += `<path d="${line}" fill="none" stroke="#ffd84d" stroke-width="${w < 520 ? 4 : 6}" stroke-linejoin="round"/>`;
    out += `<text x="${1.5 * step}" y="${h - 38}">start</text><text x="${10.5 * step}" y="${h - 38}">stop</text>`;
    out += `<text x="${6 * step}" y="${h - 8}">8 data bits, lowest first</text>`;
    svg.innerHTML = out;
    const hex = code.toString(16).toUpperCase().padStart(2, '0');
    say.textContent = `= 0x${hex}`;
  };
  box.addEventListener('focus', () => box.select());
  box.addEventListener('input', () => {
    const c = box.value.slice(-1);
    if (c && c.charCodeAt(0) < 256) letter = c;
    else if (c) box.value = letter;
    draw();
  });
  box.addEventListener('blur', () => { box.value = letter; });
  const watch = new ResizeObserver(draw);
  watch.observe(svg);
}
