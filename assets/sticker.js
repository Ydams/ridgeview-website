const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const STY = { modern: { bg: '#fff3e4', line: '#f5dcb4', r: 24 }, playful: { bg: '#ffe9a8', line: '#f6cf62', r: 40 }, minimal: { bg: '#ffffff', line: '#e2e8f0', r: 14 } };
const COLORS = [['#3b63f6', 'Blue'], ['#101a33', 'Navy'], ['#1bb89c', 'Teal'], ['#ff6b6b', 'Coral'], ['#fbc81a', 'Yellow'], ['#ffffff', 'White']];
const TITLES = [
  ['', ''],
  ['Create your business sticker', "Tell us about your business and we'll create professional advertising stickers for your brand."],
  ['Your sticker is being created', 'Our AI is turning your business details into a professional sticker design. This usually takes a few moments.'],
  ['Review your sticker design', 'Your sticker is ready! Review the design and make any changes before downloading.'],
  ['Your sticker is ready!', 'Your design is ready to download. Choose your preferred format and export settings below.']
];
const STATUS = ['Reading your business details..', 'Preparing your brand colours and sticker layout..', 'Designing your sticker concepts..', 'Adding the finishing touches..'];
let S = {}, step = 1, timer = 0, swatch = '#3b63f6';

const up = s => s.trim().toUpperCase();
const cut = (s, n) => { s = s.trim(); return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, ''); };

// Turns the brief into sticker copy with simple rules (a stand-in for real AI generation).
function compose() {
  const f = id => $('#f-' + id).value.trim(), msg = f('msg'), pc = msg.match(/(\d+\s*%)\s*off/i);
  const rest = msg.split(/(?<=[.!?])\s+/).filter(p => !/\d+\s*%\s*off/i.test(p));
  const sty = document.querySelector('input[name=sty]:checked').value;
  return {
    name: up(cut(f('name'), 40)),
    head: up(cut(rest[rest.length - 1] || f('prod'), 40)),
    desc: cut(f('desc').split(/(?<=[.!?])\s/)[0] || `Discover ${f('prod').toLowerCase()}.`, 80),
    badge: pc ? up(pc[1]).replace(/\s/g, '') + ' OFF' : 'TOP PICK',
    sty, acc: '#3b63f6', bg: STY[sty].bg
  };
}

function wrap(x, t, mw) {
  const l = []; let c = '';
  for (const w of t.split(/\s+/).filter(Boolean)) {
    const n = c ? c + ' ' + w : w;
    if (x.measureText(n).width > mw && c) { l.push(c); c = w; } else c = n;
  }
  if (c) l.push(c);
  return l;
}

// One routine draws every preview and every export, so downloads always match the screen.
function draw(cv, W, d, o = {}) {
  const k = W / 410, x = cv.getContext('2d'), m = STY[d.sty], ff = 'Inter, system-ui, sans-serif', cx = W / 2, mw = 330 * k;
  cv.width = cv.height = W;
  x.clearRect(0, 0, W, W);
  if (o.jpg) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, W); }
  if (!o.clear) {
    x.fillStyle = d.bg; x.beginPath(); x.roundRect(k, k, W - 2 * k, W - 2 * k, m.r * k); x.fill();
    x.strokeStyle = d.bg === '#ffffff' ? '#e2e8f0' : m.line; x.lineWidth = 2 * k; x.stroke();
  }
  x.textAlign = 'center'; x.textBaseline = 'top';
  x.font = `800 ${22 * k}px ${ff}`; const nl = wrap(x, d.name, mw);
  x.font = `800 ${28 * k}px ${ff}`; const hl = wrap(x, d.head, mw);
  x.font = `400 ${15 * k}px ${ff}`; const dl = wrap(x, d.desc, mw).slice(0, 2);
  const nh = nl.length * 27 * k, hh = hl.length * 34 * k, dh = dl.length * 22 * k;
  let y = (W - (nh + 22 * k + hh + 12 * k + dh + 28 * k + 90 * k + 26 * k + 42 * k)) / 2;
  x.fillStyle = '#101a33'; x.font = `800 ${22 * k}px ${ff}`; nl.forEach((t, i) => x.fillText(t, cx, y + i * 27 * k)); y += nh + 22 * k;
  x.fillStyle = d.acc; x.font = `800 ${28 * k}px ${ff}`; hl.forEach((t, i) => x.fillText(t, cx, y + i * 34 * k)); y += hh + 12 * k;
  x.fillStyle = '#667085'; x.font = `400 ${15 * k}px ${ff}`; dl.forEach((t, i) => x.fillText(t, cx, y + i * 22 * k)); y += dh + 28 * k;
  x.fillStyle = d.acc; x.beginPath(); x.arc(cx, y + 45 * k, 45 * k, 0, 7); x.fill();
  let fs = 17 * k; x.font = `800 ${fs}px ${ff}`;
  while (x.measureText(d.badge).width > 74 * k && fs > 8 * k) { fs -= k; x.font = `800 ${fs}px ${ff}`; }
  x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(d.badge, cx, y + 45 * k); y += 116 * k;
  x.fillStyle = '#101a33'; x.beginPath(); x.roundRect(cx - 110 * k, y, 220 * k, 42 * k, 8 * k); x.fill();
  x.fillStyle = '#fff'; x.font = `700 ${15 * k}px ${ff}`; x.fillText('SHOP NOW', cx, y + 21 * k);
}

const ready = Promise.all(['400', '700', '800'].map(w => document.fonts.load(`${w} 20px Inter`).catch(() => 0)));
const paint = (id, o) => ready.then(() => draw($(id), 820, S, o));

function setStep(n) {
  step = n;
  $('#t').textContent = TITLES[n][0]; $('#st').textContent = TITLES[n][1];
  $$('main > section').forEach(e => e.hidden = +e.dataset.s !== n);
  $$('#steps button').forEach(b => {
    const i = +b.dataset.n;
    b.className = i < n ? 'done' : i === n ? 'cur' : '';
    b.disabled = i >= n || i === 2;
    b.setAttribute('aria-current', i === n ? 'step' : 'false');
  });
  window.scrollTo(0, 0); $('#t').focus({ preventScroll: true });
  if (n === 3) enterEdit();
  if (n === 4) enterFinal();
}

/* Step 1 */
['name', 'prod', 'msg'].forEach(k => $('#f-' + k).addEventListener('input', e => { $('#e-' + k).textContent = ''; e.target.removeAttribute('aria-invalid'); }));
$('#gen').onclick = () => {
  const need = [['name', 'Enter your business name.'], ['prod', 'Enter your product or service.'], ['msg', 'Enter the message your sticker should communicate.']];
  let first = null;
  need.forEach(([k, m]) => { const bad = !$('#f-' + k).value.trim(); $('#e-' + k).textContent = bad ? m : ''; $('#f-' + k).setAttribute('aria-invalid', bad); if (bad && !first) first = k; });
  if (first) return $('#f-' + first).focus();
  S = compose(); swatch = '#3b63f6'; generate();
};

/* Step 2 */
function generate() {
  setStep(2);
  const t0 = performance.now(), D = 3400, pf = $('#pf'), pb = $('#pb');
  cancelAnimationFrame(timer);
  const tick = now => {
    const p = Math.min(1, (now - t0) / D), v = Math.round(p * 100);
    pf.style.width = v + '%'; pb.setAttribute('aria-valuenow', v);
    $('#pp').textContent = v + '% complete';
    $('#ps').textContent = STATUS[Math.min(3, Math.floor(p * 4))];
    p < 1 ? timer = requestAnimationFrame(tick) : ready.then(() => setStep(3));
  };
  timer = requestAnimationFrame(tick);
}

/* Step 3 */
function enterEdit() {
  $('#e-n').value = S.name; $('#e-h').value = S.head; $('#e-d').value = S.desc; $('#ap').textContent = '';
  $('#sw').innerHTML = '';
  COLORS.forEach(([c, n]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', n); b.setAttribute('aria-pressed', c === swatch);
    b.onclick = () => { swatch = c; $$('#sw button').forEach(o => o.setAttribute('aria-pressed', o === b)); };
    $('#sw').append(b);
  });
  paint('#ecv');
}
$('#apply').onclick = () => {
  S.name = up($('#e-n').value.replace(/\.$/, '')) || S.name; S.head = up($('#e-h').value) || S.head; S.desc = $('#e-d').value.trim() || S.desc;
  const white = swatch === '#ffffff';
  S.acc = white ? '#101a33' : swatch; S.bg = white ? '#ffffff' : STY[S.sty].bg;
  paint('#ecv'); $('#ap').textContent = '✓ Changes applied.';
};

/* Step 4 */
function enterFinal() { $('#ok').textContent = '✓ Your sticker is ready to export.'; paintFinal(); }
function paintFinal() {
  const f = $('#ff').value, png = f === 'png';
  $('#tr').disabled = !png; $('#trl').classList.toggle('off', !png);
  const clear = png && $('#tr').checked;
  $('#fwrap').classList.toggle('chk', clear);
  $('#fn').textContent = `Your file will be saved in ${f.toUpperCase()} format.`;
  paint('#fcv', { clear });
}
$('#ff').onchange = paintFinal; $('#tr').onchange = paintFinal;

function pdf(cv, dpi) {
  const enc = s => new TextEncoder().encode(s), parts = [], off = [];
  let len = 0;
  const add = b => { parts.push(b); len += b.length; };
  const jpg = Uint8Array.from(atob(cv.toDataURL('image/jpeg', .95).split(',')[1]), c => c.charCodeAt(0));
  const w = +(cv.width / dpi * 72).toFixed(2), content = `q ${w} 0 0 ${w} 0 0 cm /I Do Q`;
  add(enc('%PDF-1.4\n'));
  off[1] = len; add(enc('1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n'));
  off[2] = len; add(enc('2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n'));
  off[3] = len; add(enc(`3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${w}]/Contents 4 0 R/Resources<</XObject<</I 5 0 R>>>>>>endobj\n`));
  off[4] = len; add(enc(`4 0 obj<</Length ${content.length}>>stream\n${content}\nendstream endobj\n`));
  off[5] = len; add(enc(`5 0 obj<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n`)); add(jpg); add(enc('\nendstream endobj\n'));
  const xr = len; let t = 'xref\n0 6\n0000000000 65535 f \n';
  for (let i = 1; i <= 5; i++) t += String(off[i]).padStart(10, '0') + ' 00000 n \n';
  add(enc(t + `trailer<</Size 6/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`));
  return new Blob(parts, { type: 'application/pdf' });
}

// The sticker prints at 4 x 4 inches, so the resolution setting sets the pixel size.
$('#dl').onclick = async () => {
  const f = $('#ff').value, dpi = +$('#dpi').value, cv = document.createElement('canvas');
  await ready;
  draw(cv, dpi * 4, S, { clear: f === 'png' && $('#tr').checked, jpg: f !== 'png' });
  const blob = f === 'png' ? await new Promise(r => cv.toBlob(r, 'image/png'))
    : f === 'jpg' ? await new Promise(r => cv.toBlob(r, 'image/jpeg', .92)) : pdf(cv, dpi);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'sticker.' + f; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  $('#ok').textContent = '✓ Your sticker has been downloaded.';
};

/* Navigation */
$$('[data-go]').forEach(b => b.onclick = () => setStep(+b.dataset.go));
$$('#steps button').forEach(b => b.onclick = () => { if (+b.dataset.n < step) setStep(+b.dataset.n); });
setStep(1);