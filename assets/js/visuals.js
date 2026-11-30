/* Interactive visuals. Each ML.vis[name](el) builds a widget inside a .vis container. */
(function () {
    'use strict';
    const V = ML.vis;
    const PAL = ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed', '#db2777', '#0891b2', '#65a30d'];
    const css = n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim();
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const fx = (v, d = 3) => (Math.round(v * 10 ** d) / 10 ** d).toString();

    function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function gauss(r) { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

    /* ---- UI helpers ---- */
    function head(el, title, sub) { el.innerHTML = `<p class="vis-title">${title}</p>${sub ? `<p class="vis-sub">${sub}</p>` : ''}`; }
    function ctrls(el) { const d = document.createElement('div'); d.className = 'ctrls'; el.appendChild(d); return d; }
    function slider(p, label, min, max, step, val, fn, fmt) {
        const l = document.createElement('label');
        l.innerHTML = `<span>${label}</span>`;
        const i = document.createElement('input'); Object.assign(i, { type: 'range', min, max, step, value: val });
        const o = document.createElement('output'); o.style.minWidth = '42px'; o.style.fontFamily = 'JetBrains Mono, monospace';
        const upd = () => { o.textContent = fmt ? fmt(+i.value) : i.value; };
        i.addEventListener('input', () => { upd(); fn(+i.value); });
        upd(); l.append(i, o); p.appendChild(l); return i;
    }
    function button(p, label, fn, primary) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (primary ? ' primary' : ''); b.textContent = label; b.addEventListener('click', fn); p.appendChild(b); return b; }
    function select(p, label, opts, val, fn) {
        const l = document.createElement('label'); l.innerHTML = `<span>${label}</span>`;
        const s = document.createElement('select'); s.className = 'txt';
        opts.forEach(([v, t]) => { const o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o); });
        s.value = val; s.addEventListener('change', () => fn(s.value)); l.appendChild(s); p.appendChild(l); return s;
    }
    function numIn(p, label, val, fn, step = 'any', w = 72) {
        const l = document.createElement('label'); l.innerHTML = `<span>${label}</span>`;
        const i = document.createElement('input'); i.type = 'number'; i.className = 'txt'; i.step = step; i.value = val; i.style.width = w + 'px';
        i.addEventListener('input', () => fn(parseFloat(i.value))); l.appendChild(i); p.appendChild(l); return i;
    }
    function readout(el) { const d = document.createElement('div'); d.className = 'readout'; el.appendChild(d); return d; }
    function box(el, html) { const d = document.createElement('div'); d.innerHTML = html || ''; el.appendChild(d); return d; }
    function canvas(el, w, h) {
        const c = document.createElement('canvas');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        c.width = w * dpr; c.height = h * dpr; c.style.aspectRatio = `${w} / ${h}`;
        const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
        el.appendChild(c);
        return {
            c, ctx, w, h,
            pos(e) { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * w / r.width, y: (e.clientY - r.top) * h / r.height }; },
            clear() { ctx.clearRect(0, 0, w, h); }
        };
    }
    /* axes mapping: returns {X,Y,inv} and draws grid */
    function axes(cv, xr, yr, o = {}) {
        const { ctx, w, h } = cv, m = Object.assign({ l: 40, r: 14, t: 14, b: 28 }, o.m || {});
        const X = x => m.l + (x - xr[0]) / (xr[1] - xr[0]) * (w - m.l - m.r);
        const Y = y => h - m.b - (y - yr[0]) / (yr[1] - yr[0]) * (h - m.t - m.b);
        const ix = px => xr[0] + (px - m.l) / (w - m.l - m.r) * (xr[1] - xr[0]);
        const iy = py => yr[0] + (h - m.b - py) / (h - m.t - m.b) * (yr[1] - yr[0]);
        if (o.grid !== false) {
            ctx.strokeStyle = css('line'); ctx.lineWidth = 1; ctx.fillStyle = css('muted'); ctx.font = '11px Inter, sans-serif';
            const xs = o.xt || ticks(xr), ys = o.yt || ticks(yr);
            xs.forEach(v => { ctx.beginPath(); ctx.moveTo(X(v), m.t); ctx.lineTo(X(v), h - m.b); ctx.stroke(); ctx.textAlign = 'center'; ctx.fillText(fmtT(v), X(v), h - m.b + 16); });
            ys.forEach(v => { ctx.beginPath(); ctx.moveTo(m.l, Y(v)); ctx.lineTo(w - m.r, Y(v)); ctx.stroke(); ctx.textAlign = 'right'; ctx.fillText(fmtT(v), m.l - 6, Y(v) + 4); });
            if (o.xl) { ctx.textAlign = 'right'; ctx.fillText(o.xl, w - m.r, h - m.b - 6); }
            if (o.yl) { ctx.textAlign = 'left'; ctx.fillText(o.yl, m.l + 6, m.t + 10); }
        }
        return { X, Y, ix, iy, m };
    }
    function ticks([a, b]) { const span = b - a, step = Math.pow(10, Math.floor(Math.log10(span / 4))); const n = span / step; const s = n > 20 ? step * 5 : n > 8 ? step * 2 : step; const out = []; for (let v = Math.ceil(a / s) * s; v <= b + 1e-9; v += s) out.push(+v.toFixed(10)); return out; }
    const fmtT = v => Math.abs(v) >= 1000 ? (v / 1000) + 'k' : (+v.toFixed(2)).toString();
    function dot(ctx, x, y, r, fill, stroke) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); } }
    function line(ctx, x1, y1, x2, y2, col, w = 2, dash) { ctx.beginPath(); ctx.setLineDash(dash || []); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]); }
    function text(ctx, s, x, y, col, align = 'left', size = 12, weight = 600) { ctx.fillStyle = col; ctx.textAlign = align; ctx.font = `${weight} ${size}px Inter, sans-serif`; ctx.fillText(s, x, y); }
    function solve(A, b) {
        const n = b.length; A = A.map((r, i) => r.concat([b[i]]));
        for (let c = 0; c < n; c++) {
            let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
            [A[c], A[p]] = [A[p], A[c]];
            if (Math.abs(A[c][c]) < 1e-12) continue;
            for (let r = 0; r < n; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]; }
        }
        return A.map((r, i) => Math.abs(r[i]) < 1e-12 ? 0 : r[n] / r[i]);
    }
    function polyfit(xs, ys, deg, lam = 1e-7) {
        const n = deg + 1, A = Array.from({ length: n }, () => new Array(n).fill(0)), b = new Array(n).fill(0);
        xs.forEach((x, i) => { const p = []; for (let j = 0; j < n; j++) p.push(x ** j); for (let j = 0; j < n; j++) { b[j] += p[j] * ys[i]; for (let k = 0; k < n; k++) A[j][k] += p[j] * p[k]; } });
        for (let j = 0; j < n; j++) A[j][j] += lam;
        return solve(A, b);
    }
    const peval = (c, x) => c.reduce((s, v, j) => s + v * x ** j, 0);
    function matHTML(M, cls = () => '', cols) {
        const n = cols || M[0].length;
        return `<div class="grid-mat" style="grid-template-columns:repeat(${n},auto)">${M.flat().map((v, k) => `<span class="${cls(Math.floor(k / n), k % n)}">${v}</span>`).join('')}</div>`;
    }

    /* =============== Chapter 1: over/underfitting =============== */
    V.fit = el => {
        head(el, 'Overfitting vs underfitting', 'Move the polynomial degree. Blue dots are training data and orange rings are unseen test data. Watch the training and test error move apart.');
        const cv = canvas(el, 640, 300), r = rng(7);
        const f = x => Math.sin(Math.PI * x) * 0.8 + 0.3 * x;
        const tr = Array.from({ length: 14 }, (_, i) => { const x = -0.95 + 1.9 * i / 13 + (r() - .5) * .08; return [x, f(x) + gauss(r) * .18]; });
        const te = Array.from({ length: 30 }, () => { const x = -0.98 + 1.96 * r(); return [x, f(x) + gauss(r) * .18]; });
        const out = readout(el); let deg = 1;
        const c = ctrls(el); slider(c, 'Degree', 1, 13, 1, deg, v => { deg = v; draw(); });
        function mse(co, pts) { return pts.reduce((s, [x, y]) => s + (peval(co, x) - y) ** 2, 0) / pts.length; }
        function draw() {
            cv.clear(); const A = axes(cv, [-1, 1], [-1.6, 1.6], { xl: 'x', yl: 'y' });
            const co = polyfit(tr.map(p => p[0]), tr.map(p => p[1]), deg);
            const ctx = cv.ctx; ctx.beginPath(); ctx.setLineDash([4, 4]);
            for (let i = 0; i <= 200; i++) { const x = -1 + 2 * i / 200; i ? ctx.lineTo(A.X(x), A.Y(f(x))) : ctx.moveTo(A.X(x), A.Y(f(x))); }
            ctx.strokeStyle = css('muted'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
            ctx.save(); ctx.beginPath(); ctx.rect(A.m.l, A.m.t, cv.w - A.m.l - A.m.r, cv.h - A.m.t - A.m.b); ctx.clip();
            ctx.beginPath(); for (let i = 0; i <= 300; i++) { const x = -1 + 2 * i / 300; const y = peval(co, x); i ? ctx.lineTo(A.X(x), A.Y(y)) : ctx.moveTo(A.X(x), A.Y(y)); }
            ctx.strokeStyle = css('c') || '#0284c7'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
            te.forEach(([x, y]) => dot(ctx, A.X(x), A.Y(y), 4.5, null, '#d97706'));
            tr.forEach(([x, y]) => dot(ctx, A.X(x), A.Y(y), 5, '#2563eb'));
            const a = mse(co, tr), b = mse(co, te);
            const verdict = deg <= 2 ? 'UNDERFITTING: too simple, high error on both sets' : deg <= 6 ? 'GOOD FIT: low training and test error' : 'OVERFITTING: training error tiny, test error grows';
            out.textContent = `degree ${deg}   train MSE = ${fx(a)}   test MSE = ${fx(b)}\n${verdict}`;
        }
        draw();
    };

    /* =============== Chapter 2: mean vs median imputation =============== */
    V.impute = el => {
        head(el, 'Mean vs median imputation', 'Product C is missing. Drag product E\'s price to see how one outlier moves the mean but barely moves the median.');
        const cv = canvas(el, 640, 150), out = readout(el); let E = 1000;
        const c = ctrls(el); slider(c, 'Price of E', 100, 3000, 10, E, v => { E = v; draw(); });
        function draw() {
            const vals = [100, 120, 110, E], s = vals.slice().sort((a, b) => a - b);
            const mean = vals.reduce((a, b) => a + b) / 4, med = (s[1] + s[2]) / 2;
            cv.clear(); const A = axes(cv, [0, 3100], [0, 1], { yt: [], m: { l: 20, b: 26 } }); const ctx = cv.ctx;
            [['A', 100], ['B', 120], ['D', 110], ['E', E]].forEach(([n, v], i) => { dot(ctx, A.X(v), A.Y(.45), 7, '#2563eb'); text(ctx, n, A.X(v), A.Y(.45) - (i % 2 ? 16 : -22), css('ink'), 'center'); });
            line(ctx, A.X(mean), A.Y(.95), A.X(mean), A.Y(.05), '#dc2626', 2.5); text(ctx, 'mean ' + fx(mean, 1), A.X(mean) + 6, A.Y(.85), '#dc2626');
            line(ctx, A.X(med), A.Y(.95), A.X(med), A.Y(.05), '#059669', 2.5, [5, 4]); text(ctx, 'median ' + fx(med, 1), A.X(med) + 6, A.Y(.7), '#059669');
            out.textContent = `known prices: 100, 120, 110, ${E}\nmean = ${fx(mean, 2)}   median = ${fx(med, 2)}\n→ impute C with the ${E > 300 ? 'MEDIAN (E is an outlier)' : 'mean or median (no strong outlier)'}`;
        }
        draw();
    };

    /* =============== Chapter 3: skew transforms =============== */
    V.skew = el => {
        head(el, 'Taming right skew with power transforms', 'A synthetic "developer income" sample. Switch the transform and watch the long right tail shrink and the skewness approach 0.');
        const cv = canvas(el, 640, 240), out = readout(el), r = rng(11);
        const data = Array.from({ length: 600 }, () => Math.exp(10.4 + gauss(r) * 0.75));
        let mode = 'raw';
        const c = ctrls(el); select(c, 'Transform', [['raw', 'Raw income'], ['sqrt', 'Box-Cox λ = 0.5'], ['log', 'Log (Box-Cox λ = 0)']], mode, v => { mode = v; draw(); });
        const skew = a => { const n = a.length, m = a.reduce((s, v) => s + v, 0) / n, sd = Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / n); return a.reduce((s, v) => s + ((v - m) / sd) ** 3, 0) / n; };
        function draw() {
            const t = data.map(x => mode === 'log' ? Math.log(x) : mode === 'sqrt' ? (Math.sqrt(x) - 1) / 0.5 : x);
            const lo = Math.min(...t), hi = Math.max(...t), B = 30, bins = new Array(B).fill(0);
            t.forEach(v => bins[Math.min(B - 1, Math.floor((v - lo) / (hi - lo) * B))]++);
            const mx = Math.max(...bins);
            cv.clear(); const A = axes(cv, [lo, hi], [0, mx * 1.1], { m: { l: 40 }, xl: mode === 'raw' ? 'income' : 'transformed', yl: 'count' });
            const bw = (A.X(hi) - A.X(lo)) / B;
            bins.forEach((n, i) => { cv.ctx.fillStyle = (css('c') || '#4f46e5'); cv.ctx.globalAlpha = .8; cv.ctx.fillRect(A.X(lo) + i * bw + 1, A.Y(n), bw - 2, A.Y(0) - A.Y(n)); cv.ctx.globalAlpha = 1; });
            const s = skew(t);
            out.textContent = `skewness = ${fx(s, 2)}   ${Math.abs(s) < .5 ? '≈ symmetric (normal-like)' : s > 0 ? 'right-skewed (long tail of large values)' : 'left-skewed'}`;
        }
        draw();
    };

    /* =============== Chapter 3: categorical encoders =============== */
    V.encoder = el => {
        head(el, 'One-hot vs dummy vs effect coding vs hashing', 'Pick a category and see how each scheme represents it. The reference category is Gen 1.');
        const cats = ['Gen 1', 'Gen 2', 'Gen 3', 'Gen 4'];
        let sel = 'Gen 3';
        const c = ctrls(el); select(c, 'Category', cats.map(x => [x, x]), sel, v => { sel = v; draw(); });
        const host = box(el);
        const hash = s => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 997; return h % 3; };
        function row(name, vec) { return `<tr${name === sel ? ' class="hl"' : ''}><td>${name}</td>${vec.map(v => `<td class="num">${v}</td>`).join('')}</tr>`; }
        function draw() {
            const oh = cats.map(k => cats.map(x => +(x === k)));
            const dm = cats.map(k => cats.slice(1).map(x => +(x === k)));
            const ef = cats.map((k, i) => i === 0 ? [-1, -1, -1] : cats.slice(1).map(x => +(x === k)));
            const hs = cats.map(k => [0, 1, 2].map(b => +(hash(k) === b)));
            const tbl = (title, hdr, M, note) => `<div><p class="small" style="margin:10px 0 4px"><strong>${title}</strong> <span class="muted">· ${note}</span></p><div class="tbl-wrap" style="margin:0"><table class="tbl"><tr><th>Category</th>${hdr.map(h => `<th class="num">${h}</th>`).join('')}</tr>${cats.map((k, i) => row(k, M[i])).join('')}</table></div></div>`;
            host.innerHTML = `<div class="two">${tbl('One-hot', cats, oh, 'm = 4 columns')}${tbl('Dummy', cats.slice(1), dm, 'm − 1 = 3, Gen 1 = all 0')}${tbl('Effect', cats.slice(1), ef, 'm − 1 = 3, Gen 1 = all −1')}${tbl('Feature hashing', ['b0', 'b1', 'b2'], hs, 'fixed k = 3 buckets')}</div>`;
        }
        draw();
    };

    /* =============== Chapter 3: TF-IDF =============== */
    V.tfidf = el => {
        head(el, 'TF-IDF & cosine similarity calculator', 'Edit the three documents. TF-IDF uses idf = log₁₀(N/df). Words found in every document get weight 0.');
        const docs = ['the sky is blue', 'the sun is bright today', 'the sun in the sky is bright'];
        const tas = docs.map((d, i) => { const t = document.createElement('input'); t.className = 'txt'; t.value = d; t.style.width = '100%'; t.style.marginBottom = '6px'; t.setAttribute('aria-label', 'Document ' + (i + 1)); t.addEventListener('input', draw); el.appendChild(t); return t; });
        const host = box(el);
        function draw() {
            const D = tas.map(t => t.value.toLowerCase().match(/[a-z']+/g) || []);
            const vocab = [...new Set(D.flat())].sort(), N = D.length;
            const df = Object.fromEntries(vocab.map(w => [w, D.filter(d => d.includes(w)).length]));
            const idf = Object.fromEntries(vocab.map(w => [w, Math.log10(N / df[w])]));
            const tf = D.map(d => vocab.map(w => d.filter(x => x === w).length));
            const tv = tf.map(r => r.map((v, j) => v * idf[vocab[j]]));
            const cos = (a, b) => { const d = a.reduce((s, v, i) => s + v * b[i], 0), na = Math.hypot(...a), nb = Math.hypot(...b); return na && nb ? d / (na * nb) : 0; };
            let h = `<div class="tbl-wrap"><table class="tbl"><tr><th>term</th><th class="num">df</th><th class="num">idf</th>${D.map((_, i) => `<th class="num">tf-idf d${i + 1}</th>`).join('')}</tr>`;
            vocab.forEach((w, j) => { h += `<tr><td>${esc(w)}</td><td class="num">${df[w]}</td><td class="num">${fx(idf[w])}</td>${tv.map(r => `<td class="num${r[j] > 0 ? ' hl' : ''}">${fx(r[j])}</td>`).join('')}</tr>`; });
            h += `</table></div><p class="small"><strong>Cosine similarity of the TF-IDF vectors:</strong> d1–d2 = ${fx(cos(tv[0], tv[1]))}, d1–d3 = ${fx(cos(tv[0], tv[2]))}, d2–d3 = ${fx(cos(tv[1], tv[2]))}</p>`;
            host.innerHTML = h;
        }
        draw();
    };

    /* =============== Chapter 4: scalers =============== */
    V.scalers = el => {
        head(el, 'Compare the three scalers', 'Edit the values (comma-separated). Notice how one outlier squashes min–max, while robust scaling keeps the normal values spread out.');
        const inp = document.createElement('input'); inp.className = 'txt'; inp.style.width = '100%'; inp.value = '1, 5, 25, 300, 1295, 19000'; inp.setAttribute('aria-label', 'Values'); el.appendChild(inp);
        const host = box(el); inp.addEventListener('input', draw);
        const q = (s, p) => { const k = (s.length - 1) * p, f = Math.floor(k); return s[f] + (s[Math.min(f + 1, s.length - 1)] - s[f]) * (k - f); };
        function draw() {
            const v = inp.value.split(/[,\s]+/).filter(t => t !== '').map(Number).filter(x => isFinite(x));
            if (v.length < 2) { host.innerHTML = '<p class="muted small">Enter at least two numbers.</p>'; return; }
            const n = v.length, mean = v.reduce((a, b) => a + b) / n, sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
            const mn = Math.min(...v), mx = Math.max(...v), s = v.slice().sort((a, b) => a - b), med = q(s, .5), iqr = q(s, .75) - q(s, .25);
            const rows = v.map(x => `<tr><td class="num">${x.toLocaleString()}</td><td class="num">${sd ? fx((x - mean) / sd, 2) : '–'}</td><td class="num">${mx > mn ? fx((x - mn) / (mx - mn), 4) : '–'}</td><td class="num">${iqr ? fx((x - med) / iqr, 2) : '–'}</td></tr>`).join('');
            host.innerHTML = `<div class="tbl-wrap"><table class="tbl"><tr><th class="num">Raw</th><th class="num">StandardScaler (z)</th><th class="num">MinMaxScaler [0,1]</th><th class="num">RobustScaler (IQR)</th></tr>${rows}</table></div>
            <p class="small muted">μ = ${fx(mean, 2)}, σ = ${fx(sd, 2)} (population) · min = ${mn}, max = ${mx} · median = ${fx(med, 2)}, IQR = ${fx(iqr, 2)}</p>`;
        }
        draw();
    };

    /* =============== Chapter 5: linear regression =============== */
    V.linreg = el => {
        head(el, 'Least-squares line & residuals', 'Click to add a point, or click an existing point to remove it. The red lines are residuals. OLS minimises the sum of their squares.');
        const cv = canvas(el, 640, 300), out = readout(el);
        let pts = [[1, 45], [2, 52], [3, 54], [4, 61], [5, 66], [6, 74], [7, 73], [8, 82]];
        const c = ctrls(el); button(c, 'Reset', () => { pts = [[1, 45], [2, 52], [3, 54], [4, 61], [5, 66], [6, 74], [7, 73], [8, 82]]; draw(); }); button(c, 'Clear', () => { pts = []; draw(); });
        let A;
        cv.c.addEventListener('click', e => {
            const p = cv.pos(e); const hit = pts.findIndex(([x, y]) => Math.hypot(A.X(x) - p.x, A.Y(y) - p.y) < 9);
            if (hit >= 0) pts.splice(hit, 1); else pts.push([A.ix(p.x), A.iy(p.y)]); draw();
        });
        function draw() {
            cv.clear(); A = axes(cv, [0, 10], [0, 100], { xl: 'hours studied', yl: 'score' }); const ctx = cv.ctx;
            if (pts.length >= 2) {
                const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
                const sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0), sxy = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0);
                const m = sxx ? sxy / sxx : 0, cc = my - m * mx;
                let sse = 0; pts.forEach(([x, y]) => { const yh = m * x + cc; sse += (y - yh) ** 2; line(ctx, A.X(x), A.Y(y), A.X(x), A.Y(yh), '#dc2626', 1.5); });
                line(ctx, A.X(0), A.Y(cc), A.X(10), A.Y(m * 10 + cc), css('c') || '#0d9488', 3);
                out.textContent = `ŷ = ${fx(m, 2)}x + ${fx(cc, 2)}     SSE = Σ(y − ŷ)² = ${fx(sse, 1)}     n = ${n}\nprediction at x = 6 → ${fx(m * 6 + cc, 1)}`;
            } else out.textContent = 'Add at least two points.';
            pts.forEach(([x, y]) => dot(ctx, A.X(x), A.Y(y), 5.5, '#2563eb'));
        }
        draw();
    };

    /* =============== Chapter 5: sigmoid =============== */
    V.sigmoid = el => {
        head(el, 'The sigmoid turns a score into a probability', 'Slide z = b₀ + b₁x. At z = 0 the probability is exactly 0.5, which is the decision threshold.');
        const cv = canvas(el, 640, 230), out = readout(el); let z = 1.5;
        const c = ctrls(el); slider(c, 'z', -8, 8, 0.1, z, v => { z = v; draw(); }, v => v.toFixed(1));
        function draw() {
            cv.clear(); const A = axes(cv, [-8, 8], [0, 1], { xl: 'z', yl: 'σ(z)' }); const ctx = cv.ctx;
            line(ctx, A.X(-8), A.Y(.5), A.X(8), A.Y(.5), css('muted'), 1, [4, 4]);
            ctx.beginPath(); for (let i = 0; i <= 200; i++) { const x = -8 + 16 * i / 200, y = 1 / (1 + Math.exp(-x)); i ? ctx.lineTo(A.X(x), A.Y(y)) : ctx.moveTo(A.X(x), A.Y(y)); } ctx.strokeStyle = css('c'); ctx.lineWidth = 3; ctx.stroke();
            const p = 1 / (1 + Math.exp(-z)); dot(ctx, A.X(z), A.Y(p), 7, p >= .5 ? '#059669' : '#dc2626');
            out.textContent = `σ(${z.toFixed(1)}) = 1 / (1 + e^${(-z).toFixed(1)}) = ${fx(p, 4)}  →  predict class ${p >= .5 ? '1' : '0'}`;
        }
        draw();
    };

    /* =============== Chapter 5: Gini calculator =============== */
    V.gini = el => {
        head(el, 'Gini split calculator', 'Enter each child node\'s size and the proportion that plays (class = Yes). Presets load the lecture\'s piano example.');
        const st = { n1: 10, p1: .2, n2: 20, p2: .65 };
        const c = ctrls(el);
        const presets = { Gender: [10, .2, 20, .65], 'Other instrument': [12, .42, 18, .56], Class: [14, .43, 16, .56] };
        const ins = {};
        Object.keys(presets).forEach(k => button(c, k, () => { [st.n1, st.p1, st.n2, st.p2] = presets[k]; Object.keys(ins).forEach(key => ins[key].value = st[key]); draw(); }));
        const c2 = ctrls(el);
        ins.n1 = numIn(c2, 'Child 1 size', st.n1, v => { st.n1 = v; draw(); }, 1, 64); ins.p1 = numIn(c2, 'p(Yes)', st.p1, v => { st.p1 = v; draw(); }, .01, 72);
        ins.n2 = numIn(c2, 'Child 2 size', st.n2, v => { st.n2 = v; draw(); }, 1, 64); ins.p2 = numIn(c2, 'p(Yes)', st.p2, v => { st.p2 = v; draw(); }, .01, 72);
        const out = readout(el);
        function draw() {
            const g = p => p * p + (1 - p) ** 2, N = st.n1 + st.n2;
            if (!(N > 0) || [st.p1, st.p2].some(p => !(p >= 0 && p <= 1))) { out.textContent = 'Sizes must be positive and proportions between 0 and 1.'; return; }
            const s1 = g(st.p1), s2 = g(st.p2), w = st.n1 / N * s1 + st.n2 / N * s2;
            out.textContent = `Child 1: Σp² = ${fx(st.p1, 2)}² + ${fx(1 - st.p1, 2)}² = ${fx(s1)}   (impurity ${fx(1 - s1)})\n` +
                `Child 2: Σp² = ${fx(st.p2, 2)}² + ${fx(1 - st.p2, 2)}² = ${fx(s2)}   (impurity ${fx(1 - s2)})\n` +
                `Weighted Gini score = ${st.n1}/${N}·${fx(s1)} + ${st.n2}/${N}·${fx(s2)} = ${fx(w)}\nWeighted Gini impurity = ${fx(1 - w)}   (lower impurity = better split)`;
        }
        draw();
    };

    /* =============== Chapter 5: KNN =============== */
    V.knn = el => {
        head(el, 'K-nearest neighbours playground', 'Click anywhere to move the query point (★). Change k to see how the vote and the shaded decision regions change.');
        const cv = canvas(el, 640, 320), out = readout(el), r = rng(5);
        const pts = [];
        [[3, 3, 0], [7, 6.5, 1], [4.5, 7, 2]].forEach(([cx, cy, k]) => { for (let i = 0; i < 16; i++) pts.push([cx + gauss(r) * 1.1, cy + gauss(r) * 1.1, k]); });
        let q = [5.2, 4.8], k = 3;
        const c = ctrls(el); slider(c, 'k', 1, 15, 2, k, v => { k = v; draw(); });
        let A;
        cv.c.addEventListener('click', e => { const p = cv.pos(e); q = [A.ix(p.x), A.iy(p.y)]; draw(); });
        function classify(x, y) {
            const d = pts.map(p => [Math.hypot(p[0] - x, p[1] - y), p[2]]).sort((a, b) => a[0] - b[0]).slice(0, k);
            const v = [0, 0, 0]; d.forEach(([, c]) => v[c]++); const best = v.indexOf(Math.max(...v)); return { best, v, d };
        }
        function draw() {
            cv.clear(); A = axes(cv, [0, 10], [0, 10], { grid: false }); const ctx = cv.ctx;
            const G = 32; for (let i = 0; i < G; i++) for (let j = 0; j < G * .5; j++) {
                const x = (i + .5) / G * 10, y = (j + .5) / (G * .5) * 10; const { best } = classify(x, y);
                const x0 = Math.round(A.X(i / G * 10)), x1 = Math.round(A.X((i + 1) / G * 10)), y0 = Math.round(A.Y((j + 1) / (G * .5) * 10)), y1 = Math.round(A.Y(j / (G * .5) * 10));
                ctx.fillStyle = PAL[best]; ctx.globalAlpha = .12; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.globalAlpha = 1;
            }
            const res = classify(q[0], q[1]);
            res.d.forEach(([dist]) => { const p = pts.find(pp => Math.abs(Math.hypot(pp[0] - q[0], pp[1] - q[1]) - dist) < 1e-9); if (p) line(ctx, A.X(q[0]), A.Y(q[1]), A.X(p[0]), A.Y(p[1]), css('muted'), 1.2); });
            pts.forEach(([x, y, c]) => dot(ctx, A.X(x), A.Y(y), 5, PAL[c]));
            text(ctx, '★', A.X(q[0]), A.Y(q[1]) + 7, PAL[res.best], 'center', 22, 900);
            const names = ['blue', 'red', 'green'];
            out.textContent = `k = ${k}: votes  blue ${res.v[0]} · red ${res.v[1]} · green ${res.v[2]}  →  predict ${names[res.best].toUpperCase()}\nnearest distance = ${fx(res.d[0][0], 2)}, k-th distance = ${fx(res.d[res.d.length - 1][0], 2)}`;
        }
        draw();
    };

    /* =============== Chapter 5: perceptron / XOR =============== */
    V.neuron = el => {
        head(el, 'A single perceptron: which logic gates can it learn?', 'Output = step(w₁x₁ + w₂x₂ + b). Tune the weights to make AND, OR or NAND. Then try XOR: no setting works, because XOR is not linearly separable.');
        const cv = canvas(el, 640, 260), out = readout(el); const st = { w1: 1, w2: 1, b: -1.5 };
        const c = ctrls(el);
        slider(c, 'w₁', -2, 2, .1, st.w1, v => { st.w1 = v; draw(); }, v => v.toFixed(1));
        slider(c, 'w₂', -2, 2, .1, st.w2, v => { st.w2 = v; draw(); }, v => v.toFixed(1));
        slider(c, 'b', -3, 3, .1, st.b, v => { st.b = v; draw(); }, v => v.toFixed(1));
        const X = [[0, 0], [0, 1], [1, 0], [1, 1]];
        const gates = { AND: [0, 0, 0, 1], OR: [0, 1, 1, 1], NAND: [1, 1, 1, 0], NOR: [1, 0, 0, 0], XOR: [0, 1, 1, 0] };
        function draw() {
            const y = X.map(([a, b]) => +(st.w1 * a + st.w2 * b + st.b >= 0));
            cv.clear(); const A = axes(cv, [-0.5, 1.5], [-0.5, 1.5], { xt: [0, 1], yt: [0, 1], xl: 'x₁', yl: 'x₂' }); const ctx = cv.ctx;
            ctx.save(); ctx.beginPath(); ctx.rect(A.m.l, A.m.t, cv.w - A.m.l - A.m.r, cv.h - A.m.t - A.m.b); ctx.clip();
            if (Math.abs(st.w2) > 1e-6) { const yl = x => -(st.w1 * x + st.b) / st.w2; line(ctx, A.X(-.5), A.Y(yl(-.5)), A.X(1.5), A.Y(yl(1.5)), css('c'), 2.5); }
            else if (Math.abs(st.w1) > 1e-6) { const xv = -st.b / st.w1; line(ctx, A.X(xv), A.Y(-.5), A.X(xv), A.Y(1.5), css('c'), 2.5); }
            ctx.restore();
            X.forEach(([a, b], i) => { dot(ctx, A.X(a), A.Y(b), 11, y[i] ? '#059669' : '#dc2626'); text(ctx, String(y[i]), A.X(a), A.Y(b) + 4, '#fff', 'center', 12, 800); });
            const match = Object.entries(gates).filter(([, g]) => g.every((v, i) => v === y[i])).map(([n]) => n);
            out.textContent = `truth table (x₁x₂ → y): 00→${y[0]}  01→${y[1]}  10→${y[2]}  11→${y[3]}\n${match.length ? 'This perceptron computes ' + match.join(' / ') + '.' : 'Not a standard gate.'}  XOR target: 0 1 1 0 needs a hidden layer (OR and NOT AND).`;
        }
        draw();
    };

    /* =============== Chapter 6: K-means =============== */
    V.kmeans = el => {
        head(el, 'K-means step by step', 'Step alternates between the E-step (assign each point to the nearest centroid) and the M-step (move each centroid to the mean of its points). Large × = centroid.');
        const cv = canvas(el, 640, 320), out = readout(el); let r = rng(3);
        const pts = []; [[2.5, 3], [7, 7], [7.5, 2.5]].forEach(([x, y]) => { for (let i = 0; i < 25; i++) pts.push([x + gauss(r) * 1, y + gauss(r) * 1]); });
        let k = 3, cents, assign, phase, iter, seed = 1;
        const c = ctrls(el);
        slider(c, 'k', 2, 6, 1, k, v => { k = v; reset(); });
        button(c, 'Step', step, true); button(c, 'Run to convergence', () => { for (let i = 0; i < 50 && step(); i++); }); button(c, 'New random start', () => { seed++; reset(); });
        function reset() { const rr = rng(100 + seed); cents = Array.from({ length: k }, () => [1 + rr() * 8, 1 + rr() * 8]); assign = pts.map(() => -1); phase = 'E'; iter = 0; draw('Random centroids placed. Press Step.'); }
        function step() {
            if (phase === 'E') {
                let changed = false;
                pts.forEach((p, i) => { let b = 0, bd = 1e9; cents.forEach((cc, j) => { const d = Math.hypot(p[0] - cc[0], p[1] - cc[1]); if (d < bd) { bd = d; b = j; } }); if (assign[i] !== b) changed = true; assign[i] = b; });
                phase = 'M'; iter++;
                draw(changed ? `Iteration ${iter} · E-step: each point assigned to its nearest centroid.` : `Converged after ${iter - 1} iterations: no assignment changed.`);
                return changed;
            }
            cents = cents.map((cc, j) => { const m = pts.filter((_, i) => assign[i] === j); return m.length ? [m.reduce((s, p) => s + p[0], 0) / m.length, m.reduce((s, p) => s + p[1], 0) / m.length] : cc; });
            phase = 'E'; draw(`Iteration ${iter} · M-step: each centroid moved to the mean of its cluster.`); return true;
        }
        function draw(msg) {
            cv.clear(); const A = axes(cv, [0, 10], [0, 10], { grid: false }); const ctx = cv.ctx;
            pts.forEach((p, i) => dot(ctx, A.X(p[0]), A.Y(p[1]), 5, assign[i] < 0 ? css('muted') : PAL[assign[i]]));
            cents.forEach((cc, j) => { const x = A.X(cc[0]), y = A.Y(cc[1]); line(ctx, x - 9, y - 9, x + 9, y + 9, css('ink'), 5); line(ctx, x - 9, y + 9, x + 9, y - 9, css('ink'), 5); line(ctx, x - 8, y - 8, x + 8, y + 8, PAL[j], 3); line(ctx, x - 8, y + 8, x + 8, y - 8, PAL[j], 3); });
            const wcss = assign[0] < 0 ? null : pts.reduce((s, p, i) => s + (p[0] - cents[assign[i]][0]) ** 2 + (p[1] - cents[assign[i]][1]) ** 2, 0);
            out.textContent = `${msg || ''}\nk = ${k}${wcss != null ? `   within-cluster sum of squares = ${fx(wcss, 1)}` : ''}`;
        }
        reset();
    };

    /* =============== Chapter 6: dendrogram =============== */
    V.dendro = el => {
        head(el, 'Agglomerative clustering & the dendrogram', 'Drag the cut height. The number of vertical lines the cut crosses is the number of clusters. Try different linkage methods.');
        const P = [[1, 1], [1.6, 1.4], [1.2, 2.2], [5, 5], [5.6, 4.5], [6.2, 5.6], [9, 1.5], [8.4, 2.2]], names = 'ABCDEFGH'.split('');
        const cv = canvas(el, 640, 280), out = readout(el); let link = 'single', cut = 2.5, merges, maxH;
        const c = ctrls(el);
        select(c, 'Linkage', [['single', 'Single'], ['complete', 'Complete'], ['average', 'Average']], link, v => { link = v; build(); draw(); });
        const sl = slider(c, 'Cut height', 0, 10, .05, cut, v => { cut = v; draw(); }, v => v.toFixed(2));
        const dist = (a, b) => Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]);
        function build() {
            let cl = P.map((_, i) => ({ id: i, m: [i] })); merges = []; let next = P.length;
            while (cl.length > 1) {
                let best = [0, 1, 1e9];
                for (let i = 0; i < cl.length; i++) for (let j = i + 1; j < cl.length; j++) {
                    const ds = []; cl[i].m.forEach(a => cl[j].m.forEach(b => ds.push(dist(a, b))));
                    const d = link === 'single' ? Math.min(...ds) : link === 'complete' ? Math.max(...ds) : ds.reduce((s, v) => s + v) / ds.length;
                    if (d < best[2]) best = [i, j, d];
                }
                const [i, j, d] = best, nc = { id: next++, m: cl[i].m.concat(cl[j].m), a: cl[i], b: cl[j], h: d };
                merges.push(nc); cl = cl.filter((_, k) => k !== i && k !== j); cl.push(nc);
            }
            maxH = merges[merges.length - 1].h; sl.max = (maxH * 1.1).toFixed(2); if (cut > maxH * 1.1) { cut = maxH * .5; sl.value = cut; sl.dispatchEvent(new Event('input')); }
        }
        function draw() {
            cv.clear(); const ctx = cv.ctx, W = cv.w, H = cv.h;
            // clusters below cut
            const parent = P.map((_, i) => i); const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));
            merges.filter(m => m.h <= cut).forEach(m => m.m.forEach(x => parent[find(x)] = find(m.m[0])));
            const roots = [...new Set(P.map((_, i) => find(i)))], col = i => PAL[roots.indexOf(find(i)) % PAL.length];
            // scatter (left)
            const sx = x => 20 + x / 10 * 220, sy = y => H - 30 - y / 7 * (H - 50);
            P.forEach(([x, y], i) => { dot(ctx, sx(x), sy(y), 7, col(i)); text(ctx, names[i], sx(x) + 10, sy(y) + 4, css('ink')); });
            line(ctx, 262, 10, 262, H - 10, css('line'), 1);
            // dendrogram (right)
            const root = merges[merges.length - 1], order = [];
            (function walk(n) { if (n.a) { walk(n.a); walk(n.b); } else order.push(n.id); })(root);
            const lx = i => 290 + order.indexOf(i) * ((W - 310) / (P.length - 1)), hy = h => H - 30 - h / (maxH * 1.1) * (H - 50);
            const pos = n => n.a ? { x: (pos(n.a).x + pos(n.b).x) / 2, y: hy(n.h) } : { x: lx(n.id), y: H - 30 };
            ctx.lineWidth = 2;
            merges.forEach(m => { const a = pos(m.a), b = pos(m.b), y = hy(m.h), cc = m.h <= cut ? col(m.m[0]) : css('muted'); line(ctx, a.x, a.y, a.x, y, cc); line(ctx, b.x, b.y, b.x, y, cc); line(ctx, a.x, y, b.x, y, cc); });
            P.forEach((_, i) => text(ctx, names[i], lx(i), H - 12, css('ink'), 'center'));
            line(ctx, 280, hy(cut), W - 10, hy(cut), '#dc2626', 2, [6, 4]); text(ctx, 'cut', W - 12, hy(cut) - 6, '#dc2626', 'right');
            out.textContent = `${link} linkage · cut at ${cut.toFixed(2)} → ${roots.length} cluster${roots.length > 1 ? 's' : ''}: ` + roots.map(rt => '{' + P.map((_, i) => i).filter(i => find(i) === rt).map(i => names[i]).join(',') + '}').join(' ');
        }
        build(); draw();
    };

    /* =============== Chapter 6: association rules =============== */
    V.assoc = el => {
        head(el, 'Support · confidence · lift calculator', 'One transaction per line, items separated by commas. Choose a rule A → B.');
        const ta = document.createElement('textarea'); ta.className = 'txt'; ta.rows = 5; ta.style.width = '100%'; ta.style.fontFamily = 'JetBrains Mono, monospace'; ta.style.fontSize = '13px';
        ta.value = 'milk, bread\nbread, diaper, beer, eggs\nmilk, diaper, beer, cola\nbread, milk, diaper, beer\nbread, milk, diaper, cola'; ta.setAttribute('aria-label', 'Transactions'); el.appendChild(ta);
        const c = ctrls(el); let A = 'diaper', B = 'beer'; let sA, sB;
        const out = readout(el);
        function items() { return [...new Set(ta.value.split('\n').flatMap(l => l.split(',').map(s => s.trim().toLowerCase()).filter(Boolean)))].sort(); }
        function rebuild() {
            const it = items(); c.innerHTML = '';
            if (!it.includes(A)) A = it[0]; if (!it.includes(B)) B = it[1] || it[0];
            sA = select(c, 'A (if)', it.map(x => [x, x]), A, v => { A = v; draw(); });
            sB = select(c, 'B (then)', it.map(x => [x, x]), B, v => { B = v; draw(); });
            draw();
        }
        function draw() {
            const T = ta.value.split('\n').map(l => l.split(',').map(s => s.trim().toLowerCase()).filter(Boolean)).filter(t => t.length);
            const N = T.length; if (!N) { out.textContent = 'Add some transactions.'; return; }
            const cA = T.filter(t => t.includes(A)).length, cB = T.filter(t => t.includes(B)).length, cAB = T.filter(t => t.includes(A) && t.includes(B)).length;
            const sa = cA / N, sb = cB / N, sab = cAB / N, conf = cA ? sab / sa : 0, lift = sb ? conf / sb : 0;
            out.textContent = `N = ${N} transactions\nsupp(${A}) = ${cA}/${N} = ${fx(sa)}    supp(${B}) = ${cB}/${N} = ${fx(sb)}    supp(${A} ∪ ${B}) = ${cAB}/${N} = ${fx(sab)}\n` +
                `confidence(${A} → ${B}) = ${fx(sab)} / ${fx(sa)} = ${fx(conf)}\nlift = ${fx(conf)} / ${fx(sb)} = ${fx(lift)}   → ${lift > 1.001 ? 'positive association' : lift < .999 ? 'negative association' : 'independent'}`;
        }
        ta.addEventListener('input', rebuild); rebuild();
    };

    /* =============== Chapter 6: PCA =============== */
    V.pca = el => {
        head(el, 'PCA finds the direction of maximum variance', 'Change the shape of the data cloud. PC1 (solid) follows the longest spread. PC2 (dashed) is perpendicular and uncorrelated with it.');
        const cv = canvas(el, 640, 300), out = readout(el); let ang = 30, ratio = 3.5, proj = false;
        const c = ctrls(el);
        slider(c, 'Angle', 0, 180, 1, ang, v => { ang = v; draw(); }, v => v + '°');
        slider(c, 'Elongation', 1, 6, .1, ratio, v => { ratio = v; draw(); }, v => v.toFixed(1));
        const pb = button(c, 'Project onto PC1', () => { proj = !proj; pb.textContent = proj ? 'Hide projection' : 'Project onto PC1'; draw(); });
        function draw() {
            const r = rng(21), t = ang * Math.PI / 180;
            const pts = Array.from({ length: 120 }, () => { const a = gauss(r) * ratio * .5, b = gauss(r) * .5; return [a * Math.cos(t) - b * Math.sin(t), a * Math.sin(t) + b * Math.cos(t)]; });
            const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
            const sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0) / (n - 1), syy = pts.reduce((s, p) => s + (p[1] - my) ** 2, 0) / (n - 1), sxy = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / (n - 1);
            const tr = sxx + syy, det = sxx * syy - sxy * sxy, l1 = tr / 2 + Math.sqrt(tr * tr / 4 - det), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det));
            let v1 = Math.abs(sxy) > 1e-9 ? [l1 - syy, sxy] : (sxx >= syy ? [1, 0] : [0, 1]); const nn = Math.hypot(...v1); v1 = [v1[0] / nn, v1[1] / nn]; const v2 = [-v1[1], v1[0]];
            cv.clear(); const A = axes(cv, [-6.5, 6.5], [-3.1, 3.1], { grid: true }); const ctx = cv.ctx;
            pts.forEach(([x, y]) => {
                if (proj) { const s = (x - mx) * v1[0] + (y - my) * v1[1], px = mx + s * v1[0], py = my + s * v1[1]; line(ctx, A.X(x), A.Y(y), A.X(px), A.Y(py), css('line'), 1); dot(ctx, A.X(px), A.Y(py), 3, '#d97706'); }
                dot(ctx, A.X(x), A.Y(y), 3.5, '#2563eb');
            });
            const s1 = Math.sqrt(l1) * 2, s2 = Math.sqrt(l2) * 2;
            line(ctx, A.X(mx - v1[0] * s1), A.Y(my - v1[1] * s1), A.X(mx + v1[0] * s1), A.Y(my + v1[1] * s1), css('c'), 3.5);
            line(ctx, A.X(mx - v2[0] * s2), A.Y(my - v2[1] * s2), A.X(mx + v2[0] * s2), A.Y(my + v2[1] * s2), css('c'), 2.5, [6, 4]);
            text(ctx, 'PC1', A.X(mx + v1[0] * s1) + 6, A.Y(my + v1[1] * s1), css('c'), 'left', 13, 800);
            out.textContent = `eigenvalues λ₁ = ${fx(l1, 2)}, λ₂ = ${fx(l2, 2)}\nPC1 explains ${fx(l1 / (l1 + l2) * 100, 1)}% of variance · PC2 explains ${fx(l2 / (l1 + l2) * 100, 1)}%${proj ? '\nOrange = data compressed to 1-D (PC1 only)' : ''}`;
        }
        draw();
    };

    /* =============== Chapter 7: RL loop diagram =============== */
    V.rlloop = el => {
        head(el, 'The agent–environment loop', 'At each time step t the agent observes a state, acts, and receives a reward and a new state.');
        el.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 640 210" style="width:100%;display:block" role="img" aria-label="Agent environment interaction loop">
        <defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
        <g style="color:var(--c)" fill="none" stroke="currentColor" stroke-width="2.5">
          <rect x="60" y="70" width="150" height="70" rx="14" fill="var(--c-soft)"/>
          <rect x="430" y="70" width="150" height="70" rx="14" fill="var(--surface-2)" stroke="var(--muted)"/>
          <path d="M210 92 C 300 40, 340 40, 428 92" marker-end="url(#ah)"/>
          <path d="M430 120 C 340 172, 300 172, 212 120" marker-end="url(#ah)" stroke="var(--good)" style="color:var(--good)"/>
        </g>
        <text x="135" y="104" text-anchor="middle" font-weight="800" font-size="16" fill="var(--ink)">AGENT</text>
        <text x="135" y="124" text-anchor="middle" font-size="12" fill="var(--muted)">policy π(s) → a</text>
        <text x="505" y="104" text-anchor="middle" font-weight="800" font-size="16" fill="var(--ink)">ENVIRONMENT</text>
        <text x="505" y="124" text-anchor="middle" font-size="12" fill="var(--muted)">the world / game</text>
        <text x="320" y="38" text-anchor="middle" font-weight="700" font-size="13" fill="var(--ink)">action aₜ</text>
        <text x="320" y="190" text-anchor="middle" font-weight="700" font-size="13" fill="var(--ink)">reward rₜ₊₁ + new state sₜ₊₁</text></svg>`);
    };

    /* =============== Chapter 7: Q update =============== */
    V.qupdate = el => {
        head(el, 'Q-learning update calculator', 'Change any value and see each step of the update.');
        const st = { a: .9, g: .75, q: 2, r: 5, m: 8 };
        const c = ctrls(el);
        numIn(c, 'α', st.a, v => { st.a = v; draw(); }, .05, 70); numIn(c, 'γ', st.g, v => { st.g = v; draw(); }, .05, 70);
        numIn(c, 'Q(s,a)', st.q, v => { st.q = v; draw(); }, .1, 70); numIn(c, 'r', st.r, v => { st.r = v; draw(); }, .1, 70); numIn(c, 'max Q(s′,·)', st.m, v => { st.m = v; draw(); }, .1, 70);
        const out = readout(el);
        function draw() {
            if (Object.values(st).some(v => !isFinite(v))) { out.textContent = 'Enter numbers in every box.'; return; }
            const tgt = st.r + st.g * st.m, err = tgt - st.q, nq = st.q + st.a * err;
            out.textContent = `TD target = r + γ·maxQ′ = ${st.r} + ${st.g} × ${st.m} = ${fx(tgt, 4)}\nTD error  = target − Q = ${fx(tgt, 4)} − ${st.q} = ${fx(err, 4)}\nnew Q     = Q + α·error = ${st.q} + ${st.a} × ${fx(err, 4)} = ${fx(nq, 4)}` +
                (st.a > 1 || st.a <= 0 ? '\n⚠ α should be in (0, 1]' : '') + (st.g < 0 || st.g > 1 ? '\n⚠ γ should be in [0, 1]' : '');
        }
        draw();
    };

    /* =============== Chapter 7: gridworld =============== */
    V.gridworld = el => {
        head(el, 'Q-learning gridworld', 'S = start, G = goal (+10), P = pit (−10), striped = wall, −1 per step. Train and watch the Q-values and greedy arrows (the policy) emerge.');
        const R = 5, C = 5, layout = ['....G', '.##.P', '.....', '.#.#.', 'S....'];
        const cell = (r, c) => layout[r][c];
        let Q, alpha = .5, gamma = .9, eps = .2, episodes = 0, agent = null, r = rng(9);
        const grid = document.createElement('div'); grid.className = 'qgrid'; grid.style.gridTemplateColumns = `repeat(${C},1fr)`; el.appendChild(grid);
        const c = ctrls(el);
        slider(c, 'α', .05, 1, .05, alpha, v => alpha = v, v => v.toFixed(2));
        slider(c, 'γ', 0, 1, .05, gamma, v => gamma = v, v => v.toFixed(2));
        slider(c, 'ε', 0, 1, .05, eps, v => eps = v, v => v.toFixed(2));
        const c2 = ctrls(el);
        button(c2, 'Train 1 episode', () => { train(1); }, true); button(c2, 'Train 100', () => train(100)); button(c2, 'Show greedy path', walk); button(c2, 'Reset', reset);
        const out = readout(el);
        const moves = [[-1, 0], [0, 1], [1, 0], [0, -1]], arrows = ['↑', '→', '↓', '←'];
        function reset() { Q = Array.from({ length: R * C }, () => [0, 0, 0, 0]); episodes = 0; agent = null; draw('Q-table reset to zeros.'); }
        function stepEnv(s, a) {
            const rr = Math.floor(s / C), cc = s % C; let nr = rr + moves[a][0], nc = cc + moves[a][1];
            if (nr < 0 || nr >= R || nc < 0 || nc >= C || cell(nr, nc) === '#') { nr = rr; nc = cc; }
            const ns = nr * C + nc, t = cell(nr, nc);
            return t === 'G' ? [ns, 10, true] : t === 'P' ? [ns, -10, true] : [ns, -1, false];
        }
        const argmax = a => a.indexOf(Math.max(...a));
        function train(n) {
            let lastSteps = 0, lastRet = 0;
            for (let e = 0; e < n; e++) {
                let s = 4 * C, done = false, steps = 0, ret = 0;
                while (!done && steps < 100) {
                    const a = r() < eps ? Math.floor(r() * 4) : (Q[s].every(v => v === Q[s][0]) ? Math.floor(r() * 4) : argmax(Q[s]));
                    const [ns, rew, d] = stepEnv(s, a);
                    const target = rew + (d ? 0 : gamma * Math.max(...Q[ns]));
                    Q[s][a] += alpha * (target - Q[s][a]);
                    s = ns; done = d; steps++; ret += rew;
                }
                episodes++; lastSteps = steps; lastRet = ret;
            }
            draw(`Episodes trained: ${episodes} · last episode: ${lastSteps} steps, return ${lastRet}`);
        }
        function walk() {
            let s = 4 * C, path = [s], seen = new Set([s]);
            for (let i = 0; i < 25; i++) { const [ns, , d] = stepEnv(s, argmax(Q[s])); s = ns; path.push(s); if (d || seen.has(s)) break; seen.add(s); }
            let i = 0; const tick = () => { agent = path[i]; draw(`Following the greedy policy: step ${i}/${path.length - 1}`); if (++i < path.length) setTimeout(tick, 220); else { const t = cell(Math.floor(agent / C), agent % C); draw(t === 'G' ? 'Greedy policy reaches the goal. 🎉' : t === 'P' ? 'Greedy policy falls in the pit. Train more.' : 'Greedy policy loops or gets stuck. Train more.'); } };
            tick();
        }
        function draw(msg) {
            grid.innerHTML = '';
            for (let s = 0; s < R * C; s++) {
                const rr = Math.floor(s / C), cc = s % C, t = cell(rr, cc), d = document.createElement('div');
                if (t === '#') d.className = 'wall';
                else if (t === 'G') { d.className = 'goal'; d.textContent = 'G +10'; }
                else if (t === 'P') { d.className = 'pit'; d.textContent = 'P −10'; }
                else {
                    const mx = Math.max(...Q[s]), trained = Q[s].some(v => v !== 0);
                    d.innerHTML = `${t === 'S' ? '<b style="position:absolute;top:3px;left:5px;font-size:10px">S</b>' : ''}<span class="arr">${trained ? arrows[argmax(Q[s])] : ''}</span><span style="position:absolute;bottom:3px;font-size:10px">${trained ? mx.toFixed(1) : ''}</span>`;
                    if (trained) d.style.background = mx >= 0 ? `color-mix(in srgb, var(--good) ${Math.min(45, mx * 5 + 5)}%, var(--surface-2))` : `color-mix(in srgb, var(--bad) ${Math.min(40, -mx * 4)}%, var(--surface-2))`;
                }
                if (s === agent) d.classList.add('agent');
                grid.appendChild(d);
            }
            out.textContent = msg || '';
        }
        reset();
    };

    /* =============== Chapter 8: activations =============== */
    V.activations = el => {
        head(el, 'Sigmoid, tanh and ReLU', 'Slide x to compare the outputs.');
        const cv = canvas(el, 640, 240), out = readout(el); let x0 = 1;
        const c = ctrls(el); slider(c, 'x', -5, 5, .1, x0, v => { x0 = v; draw(); }, v => v.toFixed(1));
        const F = [['sigmoid', x => 1 / (1 + Math.exp(-x)), '#2563eb'], ['tanh', Math.tanh, '#d97706'], ['ReLU', x => Math.max(0, x), '#059669']];
        function draw() {
            cv.clear(); const A = axes(cv, [-5, 5], [-1.5, 3], { xl: 'x' }); const ctx = cv.ctx;
            ctx.save(); ctx.beginPath(); ctx.rect(A.m.l, A.m.t, cv.w - A.m.l - A.m.r, cv.h - A.m.t - A.m.b); ctx.clip();
            F.forEach(([n, f, col], k) => { ctx.beginPath(); for (let i = 0; i <= 200; i++) { const x = -5 + 10 * i / 200; i ? ctx.lineTo(A.X(x), A.Y(f(x))) : ctx.moveTo(A.X(x), A.Y(f(x))); } ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); dot(ctx, A.X(x0), A.Y(f(x0)), 5.5, col); text(ctx, n, A.m.l + 10 + k * 80, A.m.t + 14, col, 'left', 13, 800); });
            ctx.restore(); line(ctx, A.X(x0), A.m.t, A.X(x0), cv.h - A.m.b, css('muted'), 1, [4, 4]);
            out.textContent = F.map(([n, f]) => `${n}(${x0.toFixed(1)}) = ${fx(f(x0), 4)}`).join('    ');
        }
        draw();
    };

    /* =============== Chapter 8: LSTM cell =============== */
    V.lstm = el => {
        head(el, 'One LSTM cell step', 'Gate values are in (0,1). The candidate c̃ is in (−1,1). See how forgetting and writing combine into the new memory.');
        const st = { c: .8, f: .9, i: .6, ct: .5, o: .7 };
        const c = ctrls(el);
        slider(c, 'c₍t−1₎', -2, 2, .05, st.c, v => { st.c = v; draw(); }, v => v.toFixed(2));
        slider(c, 'forget f', 0, 1, .05, st.f, v => { st.f = v; draw(); }, v => v.toFixed(2));
        slider(c, 'input i', 0, 1, .05, st.i, v => { st.i = v; draw(); }, v => v.toFixed(2));
        slider(c, 'candidate c̃', -1, 1, .05, st.ct, v => { st.ct = v; draw(); }, v => v.toFixed(2));
        slider(c, 'output o', 0, 1, .05, st.o, v => { st.o = v; draw(); }, v => v.toFixed(2));
        const out = readout(el);
        function draw() {
            const keep = st.f * st.c, add = st.i * st.ct, cn = keep + add, h = st.o * Math.tanh(cn);
            out.textContent = `retain  f × c₍t−1₎ = ${st.f.toFixed(2)} × ${st.c.toFixed(2)} = ${fx(keep)}\nadd     i × c̃      = ${st.i.toFixed(2)} × ${st.ct.toFixed(2)} = ${fx(add)}\n` +
                `cell    cₜ = ${fx(keep)} + ${fx(add)} = ${fx(cn)}\nhidden  hₜ = o × tanh(cₜ) = ${st.o.toFixed(2)} × ${fx(Math.tanh(cn))} = ${fx(h)}` +
                (st.f < .1 ? '\n→ forget gate ≈ 0: old memory is erased' : st.f > .95 && st.i < .05 ? '\n→ memory carried forward almost unchanged' : '');
        }
        draw();
    };

    /* =============== Chapter 8: sliding windows =============== */
    V.window = el => {
        head(el, 'Sliding-window sequence builder', 'Edit the series and window size to see the supervised pairs and the resulting tensor shape.');
        const inp = document.createElement('input'); inp.className = 'txt'; inp.style.width = '100%'; inp.value = '10, 12, 15, 18, 20, 23'; inp.setAttribute('aria-label', 'Series'); el.appendChild(inp);
        let w = 3; const c = ctrls(el); slider(c, 'Window size', 1, 6, 1, w, v => { w = v; draw(); });
        const host = box(el); inp.addEventListener('input', draw);
        function draw() {
            const s = inp.value.split(/[,\s]+/).filter(t => t !== '').map(Number).filter(x => isFinite(x));
            const pairs = []; for (let i = 0; i + w < s.length; i++) pairs.push([s.slice(i, i + w), s[i + w]]);
            host.innerHTML = pairs.length ? `<div class="tbl-wrap"><table class="tbl"><tr><th>#</th><th>Input window</th><th>Target</th></tr>${pairs.map((p, i) => `<tr><td>${i + 1}</td><td>${p[0].join(', ')}</td><td class="hl">${p[1]}</td></tr>`).join('')}</table></div>
                <p class="small">X.shape = (<strong>${pairs.length}</strong> samples, <strong>${w}</strong> time steps, <strong>1</strong> feature) · y.shape = (${pairs.length},)</p>` : '<p class="muted small">The series is too short for this window size.</p>';
        }
        draw();
    };

    /* =============== Chapter 8: convolution =============== */
    V.conv = el => {
        head(el, 'Convolution step by step', 'The kernel slides over the input. At each position it multiplies element-wise and sums the result into one output cell. Change the stride, padding or kernel.');
        const IMG = [[1, 1, 1, 0, 0], [0, 1, 1, 1, 0], [0, 0, 1, 1, 1], [0, 0, 1, 1, 0], [0, 1, 1, 0, 0]];
        const KERNELS = { x: [[1, 0, 1], [0, 1, 0], [1, 0, 1]], edge: [[1, 0, -1], [1, 0, -1], [1, 0, -1]], blur: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] };
        let kn = 'x', S = 1, Pd = 0, pos = 0;
        const c = ctrls(el);
        select(c, 'Kernel', [['x', 'Lecture "X" kernel'], ['edge', 'Vertical edge'], ['blur', 'Box blur (sum)']], kn, v => { kn = v; pos = 0; draw(); });
        select(c, 'Stride', [['1', '1'], ['2', '2']], '1', v => { S = +v; pos = 0; draw(); });
        select(c, 'Padding', [['0', 'VALID (0)'], ['1', 'SAME (1)']], '0', v => { Pd = +v; pos = 0; draw(); });
        const c2 = ctrls(el); let timer = null;
        button(c2, '← Prev', () => { pos = Math.max(0, pos - 1); draw(); }); button(c2, 'Next →', () => { pos++; draw(); }, true);
        const play = button(c2, '▶ Play', () => { if (timer) { clearInterval(timer); timer = null; play.textContent = '▶ Play'; return; } play.textContent = '❚❚ Pause'; timer = setInterval(() => { pos++; draw(); if (!el.isConnected) clearInterval(timer); }, 700); });
        const host = box(el), out = readout(el);
        function draw() {
            const K = KERNELS[kn], n = IMG.length + 2 * Pd;
            const I = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => { const rr = r - Pd, cc = c - Pd; return rr >= 0 && cc >= 0 && rr < 5 && cc < 5 ? IMG[rr][cc] : 0; }));
            const o = Math.floor((n - 3) / S) + 1, total = o * o;
            if (pos >= total) { pos = total - 1; if (timer) { clearInterval(timer); timer = null; play.textContent = '▶ Play'; } }
            const O = Array.from({ length: o }, (_, r) => Array.from({ length: o }, (_, c) => { let s = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += I[r * S + i][c * S + j] * K[i][j]; return s; }));
            const pr = Math.floor(pos / o), pc = pos % o, r0 = pr * S, c0 = pc * S;
            const Ishow = I.map((row, r) => row.map((v, c) => (r < Pd || c < Pd || r >= n - Pd || c >= n - Pd) ? `<i style="opacity:.45">${v}</i>` : v));
            const Oshow = O.map((row, r) => row.map((v, c) => (r * o + c) <= pos ? v : '·'));
            host.innerHTML = `<div class="mat-row" style="margin:8px 0">
                <div><span class="lab">Input ${n}×${n}${Pd ? ' (padded)' : ''}</span>${matHTML(Ishow, (r, c) => r >= r0 && r < r0 + 3 && c >= c0 && c < c0 + 3 ? 'on' : '')}</div>
                <div style="font-size:22px;font-weight:900;color:var(--c)">⊛</div>
                <div><span class="lab">Kernel 3×3</span>${matHTML(K)}</div>
                <div style="font-size:22px;font-weight:900;color:var(--c)">=</div>
                <div><span class="lab">Output ${o}×${o}</span>${matHTML(Oshow, (r, c) => r === pr && c === pc ? 'out' : '')}</div></div>`;
            const terms = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (K[i][j]) terms.push(`${I[r0 + i][c0 + j]}×${K[i][j]}`);
            out.textContent = `position ${pos + 1}/${total} (row ${pr}, col ${pc}): ${terms.join(' + ')} = ${O[pr][pc]}\noutput size = ⌊(5 − 3 + 2·${Pd}) / ${S}⌋ + 1 = ${o}`;
        }
        draw();
    };

    /* =============== Chapter 8: conv size / params calculator =============== */
    V.convcalc = el => {
        head(el, 'CNN layer calculator', 'Output size and parameter count for one conv layer, compared with a dense layer on the same input.');
        const st = { W: 32, F: 3, P: 1, S: 1, K: 32, C: 3 };
        const c = ctrls(el);
        numIn(c, 'Input W', st.W, v => { st.W = v; draw(); }, 1, 66); numIn(c, 'Filter F', st.F, v => { st.F = v; draw(); }, 1, 60); numIn(c, 'Padding P', st.P, v => { st.P = v; draw(); }, 1, 60);
        numIn(c, 'Stride S', st.S, v => { st.S = v; draw(); }, 1, 60); numIn(c, 'Filters K', st.K, v => { st.K = v; draw(); }, 1, 66); numIn(c, 'Channels C', st.C, v => { st.C = v; draw(); }, 1, 60);
        const out = readout(el);
        function draw() {
            const { W, F, P, S, K, C } = st;
            if ([W, F, P, S, K, C].some(v => !isFinite(v)) || S <= 0 || F <= 0) { out.textContent = 'Enter positive whole numbers.'; return; }
            const raw = (W - F + 2 * P) / S + 1, o = Math.floor((W - F + 2 * P) / S) + 1, params = (F * F * C + 1) * K, dense = W * W * C * 100 + 100;
            out.textContent = `output = ⌊(${W} − ${F} + 2·${P}) / ${S}⌋ + 1 = ${o}  →  ${o} × ${o} × ${K}` + (Number.isInteger(raw) ? '' : `\n⚠ (W − F + 2P)/S is not an integer (${fx(raw, 3)}), so the filter doesn't tile the input exactly`) +
                `\nconv parameters = (${F}·${F}·${C} + 1) × ${K} = ${params.toLocaleString()}\nfor comparison, a dense layer of 100 units on ${W}×${W}×${C} = ${dense.toLocaleString()} parameters\nflattened output size = ${(o * o * K).toLocaleString()}`;
        }
        draw();
    };

    /* =============== Chapter 8: pooling =============== */
    V.pool = el => {
        head(el, 'Max vs average pooling', 'Click any output cell to highlight the 2×2 window it summarises (stride 2).');
        const I = [[12, 20, 30, 0], [8, 12, 2, 0], [34, 70, 37, 4], [112, 100, 25, 12]];
        let sel = [0, 0]; const host = box(el), out = readout(el);
        host.addEventListener('click', e => { const s = e.target.closest('[data-pr]'); if (s) { sel = [+s.dataset.pr, +s.dataset.pc]; draw(); } });
        function win(r, c) { return [I[2 * r][2 * c], I[2 * r][2 * c + 1], I[2 * r + 1][2 * c], I[2 * r + 1][2 * c + 1]]; }
        function draw() {
            const mx = [0, 1].map(r => [0, 1].map(c => Math.max(...win(r, c)))), av = [0, 1].map(r => [0, 1].map(c => win(r, c).reduce((a, b) => a + b) / 4));
            const outM = M => `<div class="grid-mat" style="grid-template-columns:repeat(2,auto)">${M.flat().map((v, k) => { const r = k >> 1, c = k & 1; return `<span data-pr="${r}" data-pc="${c}" style="cursor:pointer" class="${r === sel[0] && c === sel[1] ? 'out' : ''}">${v}</span>`; }).join('')}</div>`;
            host.innerHTML = `<div class="mat-row"><div><span class="lab">Input 4×4</span>${matHTML(I, (r, c) => Math.floor(r / 2) === sel[0] && Math.floor(c / 2) === sel[1] ? 'on' : '')}</div>
                <div><span class="lab">Max pool</span>${outM(mx)}</div><div><span class="lab">Average pool</span>${outM(av)}</div></div>`;
            const w = win(...sel);
            out.textContent = `window {${w.join(', ')}}\nmax = ${Math.max(...w)}    average = (${w.join(' + ')}) / 4 = ${w.reduce((a, b) => a + b) / 4}`;
        }
        draw();
    };

    /* =============== Chapter 8: softmax =============== */
    V.softmax = el => {
        head(el, 'Softmax: scores to probabilities', 'Adjust the raw scores (logits). Probabilities always sum to 1. Pick the true class to see the cross-entropy loss.');
        const z = [1, 0.5, 2.5, 0.5, -0.5]; let truth = 2;
        const c = ctrls(el);
        z.forEach((v, i) => slider(c, `z${i + 1}`, -4, 6, .1, v, x => { z[i] = x; draw(); }, x => x.toFixed(1)));
        const c2 = ctrls(el); select(c2, 'True class', z.map((_, i) => [i, 'Class ' + (i + 1)]), truth, v => { truth = +v; draw(); });
        const cv = canvas(el, 640, 200), out = readout(el);
        function draw() {
            const m = Math.max(...z), e = z.map(v => Math.exp(v - m)), s = e.reduce((a, b) => a + b), p = e.map(v => v / s), best = p.indexOf(Math.max(...p));
            cv.clear(); const A = axes(cv, [0, 5], [0, 1], { xt: [], m: { b: 30 } }); const ctx = cv.ctx, bw = (A.X(1) - A.X(0)) * .6;
            p.forEach((v, i) => { const x = A.X(i + .5) - bw / 2; ctx.fillStyle = i === truth ? '#059669' : i === best ? css('c') : css('line-2'); ctx.fillRect(x, A.Y(v), bw, A.Y(0) - A.Y(v)); text(ctx, (v * 100).toFixed(1) + '%', A.X(i + .5), A.Y(v) - 5, css('ink'), 'center', 12, 700); text(ctx, 'Class ' + (i + 1), A.X(i + .5), cv.h - 10, css('muted'), 'center', 11, 600); });
            out.textContent = `Σ p = ${fx(p.reduce((a, b) => a + b), 6)}   predicted: Class ${best + 1}   cross-entropy loss = −ln p(true) = ${fx(-Math.log(p[truth]), 4)}`;
        }
        draw();
    };

    /* =====================================================================
       Widgets added for the lesson-pattern rebuild (calculators + generic drills).
       Each takes (el, cfg); cfg comes from the page file's widget entry when present.
       ===================================================================== */
    const r3 = v => (Number.isFinite(v) ? (Math.round(v * 1000) / 1000).toString() : '–');
    const pct = v => (Number.isFinite(v) ? (Math.round(v * 10000) / 100).toFixed(2) + '%' : '–');
    const nums = s => String(s).split(/[\s,;]+/).filter(Boolean).map(Number).filter(Number.isFinite);
    function textIn(p, label, val, fn, w) {
        const l = document.createElement('label'); l.innerHTML = `<span>${label}</span>`;
        const i = document.createElement('input'); i.className = 'txt'; i.value = val; i.style.width = (w || 220) + 'px';
        i.addEventListener('input', () => fn(i.value)); l.appendChild(i); p.appendChild(l); return i;
    }

    /* ---- Generic: sort each item into the right category ---- */
    V.sorter = (el, cfg) => {
        head(el, cfg.title || 'Sort each item', cfg.sub || 'Pick a category for every item, then press Check.');
        const wrap = box(el); wrap.className = 'sort-items';
        const picks = cfg.items.map(() => null);
        cfg.items.forEach(([txt], i) => {
            const d = document.createElement('div'); d.className = 'sort-item';
            d.innerHTML = `<span class="it">${txt}</span><div class="opts-row">${cfg.cats.map((c, k) => `<button type="button" data-k="${k}">${c}</button>`).join('')}</div><span class="why" hidden></span>`;
            d.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
                picks[i] = +b.dataset.k; d.classList.remove('ok', 'no'); d.querySelector('.why').hidden = true;
                d.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
            }));
            wrap.appendChild(d);
        });
        const c = ctrls(el), out = readout(el); out.textContent = `${cfg.items.length} items. Choose a category for each.`;
        button(c, 'Check', () => {
            let ok = 0, done = 0;
            [...wrap.children].forEach((d, i) => {
                const [, ans, why] = cfg.items[i];
                if (picks[i] == null) return; done++;
                const good = picks[i] === ans; if (good) ok++;
                d.classList.toggle('ok', good); d.classList.toggle('no', !good);
                const w = d.querySelector('.why'); w.hidden = false;
                w.innerHTML = (good ? '✓ ' : `✗ It is <strong>${cfg.cats[ans]}</strong>. `) + (why || '');
            });
            out.textContent = `${ok} / ${cfg.items.length} correct` + (done < cfg.items.length ? ` (${cfg.items.length - done} not answered yet)` : ok === cfg.items.length ? '. All correct!' : '');
        }, true);
        button(c, 'Reset', () => { picks.fill(null); [...wrap.children].forEach(d => { d.classList.remove('ok', 'no'); d.querySelector('.why').hidden = true; d.querySelectorAll('button').forEach(x => x.classList.remove('on')); }); out.textContent = `${cfg.items.length} items. Choose a category for each.`; });
    };

    /* ---- Generic: put the steps in the right order ---- */
    V.sequence = (el, cfg) => {
        head(el, cfg.title || 'Put the steps in order', cfg.sub || 'Use ↑ and ↓ to reorder, then press Check.');
        const r = rng(cfg.seed || 3);
        let order = cfg.steps.map((_, i) => i);
        do { order.sort(() => r() - .5); } while (order.every((v, i) => v === i));
        const ol = document.createElement('ol'); ol.className = 'seq-list'; el.appendChild(ol);
        const c = ctrls(el), out = readout(el);
        function draw(mark) {
            ol.innerHTML = order.map((s, i) => `<li class="${mark ? (s === i ? 'ok' : 'no') : ''}"><span>${cfg.steps[s]}</span><button type="button" data-u="${i}" aria-label="Move up">↑</button><button type="button" data-d="${i}" aria-label="Move down">↓</button></li>`).join('');
            ol.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
                const i = +(b.dataset.u ?? b.dataset.d), j = b.dataset.u != null ? i - 1 : i + 1;
                if (j < 0 || j >= order.length) return;
                [order[i], order[j]] = [order[j], order[i]]; draw();
            }));
        }
        draw(); out.textContent = 'Reorder the steps, then check.';
        button(c, 'Check', () => { const ok = order.filter((s, i) => s === i).length; draw(true); out.textContent = ok === order.length ? '✓ Correct order. ' + (cfg.explain || '') : `${ok} / ${order.length} in the right place. Green = correct position.`; }, true);
        button(c, 'Show answer', () => { order = cfg.steps.map((_, i) => i); draw(true); out.textContent = cfg.explain || 'This is the correct order.'; });
    };

    /* ---- Naive Bayes calculator (frequency table -> priors, likelihoods, posteriors) ---- */
    V.nbayes = (el, cfg) => {
        cfg = cfg || {};
        head(el, 'Naïve Bayes calculator', 'Edit the counts. Each feature column holds how many customers in that class had the observed value. The calculator multiplies the prior by every likelihood, exactly as you would on paper.');
        const st = cfg.data || { classes: ['Buy = Yes', 'Buy = No'], totals: [6, 4], feats: ['Promotion = Yes', 'Weekend = Yes'], counts: [[5, 4], [1, 3]] };
        let laplace = false, kvals = 2;
        const tbl = box(el); tbl.className = 'mtx';
        const c = ctrls(el);
        const lb = document.createElement('label'); lb.innerHTML = '<input type="checkbox"> <span>Laplace smoothing (+1)</span>'; c.appendChild(lb);
        lb.querySelector('input').addEventListener('change', e => { laplace = e.target.checked; calc(); });
        numIn(c, 'values per feature (k)', kvals, v => { kvals = v || 2; calc(); }, 1, 56);
        const out = readout(el);
        function build() {
            tbl.innerHTML = `<table class="mini"><tr><th>Class</th><th>Total</th>${st.feats.map(f => `<th>${esc(f)}</th>`).join('')}</tr>` +
                st.classes.map((cl, i) => `<tr><th>${esc(cl)}</th><td><input data-t="${i}" value="${st.totals[i]}"></td>${st.feats.map((_, j) => `<td><input data-i="${i}" data-j="${j}" value="${st.counts[i][j]}"></td>`).join('')}</tr>`).join('') + '</table>';
            tbl.querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => {
                const v = parseFloat(inp.value) || 0;
                if (inp.dataset.t != null) st.totals[+inp.dataset.t] = v; else st.counts[+inp.dataset.i][+inp.dataset.j] = v;
                calc();
            }));
        }
        function calc() {
            const N = st.totals.reduce((a, b) => a + b, 0);
            const lines = [], scores = [];
            st.classes.forEach((cl, i) => {
                const prior = st.totals[i] / N;
                const likes = st.feats.map((_, j) => laplace ? (st.counts[i][j] + 1) / (st.totals[i] + kvals) : st.counts[i][j] / st.totals[i]);
                const fr = st.feats.map((_, j) => laplace ? `(${st.counts[i][j]}+1)/(${st.totals[i]}+${kvals})` : `${st.counts[i][j]}/${st.totals[i]}`);
                const s = likes.reduce((a, b) => a * b, prior); scores.push(s);
                lines.push(`${cl}\n  prior P = ${st.totals[i]}/${N} = ${r3(prior)}\n  likelihoods: ${fr.join(' × ')} = ${likes.map(r3).join(' × ')}\n  score = ${r3(prior)} × ${likes.map(r3).join(' × ')} = ${fx(s, 5)}`);
            });
            const tot = scores.reduce((a, b) => a + b, 0), best = scores.indexOf(Math.max(...scores));
            lines.push(`\nNormalised: ${st.classes.map((cl, i) => `P(${cl} | X) = ${pct(scores[i] / tot)}`).join('   ')}\nPrediction → ${st.classes[best]}`);
            out.textContent = lines.join('\n');
        }
        build(); calc();
    };

    /* ---- Multi-layer perceptron forward pass (2 inputs, 2 hidden, 1 output) ---- */
    V.mlp = (el, cfg) => {
        head(el, 'MLP forward pass, step by step', 'Default values are from a past final (FIGURE Q2: two inputs, two hidden neurons, one output). Change any weight, bias or input; every intermediate value updates.');
        const st = Object.assign({ x1: 0.5, x2: 0.8, w11: -4.8, w12: 4.6, w21: 5.1, w22: -5.2, b1: -2.6, b2: -3.2, v1: 5.9, v2: 5.2, bo: -2.7, act: 'sigmoid', sign: '+' }, cfg || {});
        const cv = canvas(el, 640, 250);
        const c1 = ctrls(el), c2 = ctrls(el), c3 = ctrls(el);
        [['x1', 'x₁'], ['x2', 'x₂']].forEach(([k, l]) => numIn(c1, l, st[k], v => { st[k] = v; draw(); }, 'any', 64));
        select(c1, 'activation', [['sigmoid', 'sigmoid'], ['relu', 'ReLU'], ['tanh', 'tanh'], ['step', 'step (≥0 → 1)']], st.act, v => { st.act = v; draw(); });
        select(c1, 'net =', [['+', 'Σwx + θ'], ['-', 'Σwx − θ']], st.sign, v => { st.sign = v; draw(); });
        [['w11', 'x₁→H₁'], ['w21', 'x₂→H₁'], ['b1', 'θH₁'], ['w12', 'x₁→H₂'], ['w22', 'x₂→H₂'], ['b2', 'θH₂']].forEach(([k, l]) => numIn(c2, l, st[k], v => { st[k] = v; draw(); }, 'any', 80));
        [['v1', 'H₁→y'], ['v2', 'H₂→y'], ['bo', 'θy']].forEach(([k, l]) => numIn(c3, l, st[k], v => { st[k] = v; draw(); }, 'any', 80));
        const out = readout(el);
        const F = { sigmoid: z => 1 / (1 + Math.exp(-z)), relu: z => Math.max(0, z), tanh: Math.tanh, step: z => (z >= 0 ? 1 : 0) };
        function draw() {
            const f = F[st.act], sg = st.sign === '+' ? 1 : -1, s = sg > 0 ? '+' : '−';
            const n1 = st.x1 * st.w11 + st.x2 * st.w21 + sg * st.b1, h1 = f(n1);
            const n2 = st.x1 * st.w12 + st.x2 * st.w22 + sg * st.b2, h2 = f(n2);
            const no = h1 * st.v1 + h2 * st.v2 + sg * st.bo, y = f(no);
            const { ctx } = cv; cv.clear();
            const P = { x1: [80, 70], x2: [80, 190], h1: [320, 70], h2: [320, 190], y: [560, 130] };
            const ed = [['x1', 'h1', st.w11], ['x2', 'h1', st.w21], ['x1', 'h2', st.w12], ['x2', 'h2', st.w22], ['h1', 'y', st.v1], ['h2', 'y', st.v2]];
            ed.forEach(([a, b, w]) => { line(ctx, P[a][0], P[a][1], P[b][0], P[b][1], w >= 0 ? PAL[0] : PAL[1], 1 + Math.min(4, Math.abs(w) / 1.5)); const mx = P[a][0] * .62 + P[b][0] * .38, my = P[a][1] * .62 + P[b][1] * .38; text(ctx, String(w), mx, my - 6, css('ink'), 'center', 11, 700); });
            const node = (k, lab, val) => { dot(ctx, P[k][0], P[k][1], 26, css('surface'), css('ink-2') || css('muted')); text(ctx, lab, P[k][0], P[k][1] - 2, css('ink'), 'center', 13, 800); text(ctx, r3(val), P[k][0], P[k][1] + 14, PAL[2], 'center', 11, 700); };
            node('x1', 'x₁', st.x1); node('x2', 'x₂', st.x2); node('h1', 'H₁', h1); node('h2', 'H₂', h2); node('y', 'y', y);
            out.textContent =
                `H₁: net = (${st.x1})(${st.w11}) + (${st.x2})(${st.w21}) ${s} ${st.b1 < 0 ? '(' + st.b1 + ')' : st.b1} = ${r3(n1)}   →  ${st.act}(${r3(n1)}) = ${fx(h1, 4)}\n` +
                `H₂: net = (${st.x1})(${st.w12}) + (${st.x2})(${st.w22}) ${s} ${st.b2 < 0 ? '(' + st.b2 + ')' : st.b2} = ${r3(n2)}   →  ${st.act}(${r3(n2)}) = ${fx(h2, 4)}\n` +
                `y : net = (${fx(h1, 4)})(${st.v1}) + (${fx(h2, 4)})(${st.v2}) ${s} ${st.bo < 0 ? '(' + st.bo + ')' : st.bo} = ${r3(no)}   →  ${st.act}(${r3(no)}) = ${fx(y, 4)}` +
                (st.act === 'sigmoid' ? `\nOutput y = ${fx(y, 4)}  (${y >= 0.5 ? '≥' : '<'} 0.5 → class ${y >= 0.5 ? 1 : 0} if used as a classifier)` : '');
        }
        draw();
    };

    /* ---- KNN by hand: distance table, k nearest, vote ---- */
    V.knncalc = (el, cfg) => {
        head(el, 'KNN by hand: distance table', 'Default data is Test 2 Q12 (study hours, practice quizzes → Pass/Fail). Edit the rows (x1, x2, label per line), the query point and k.');
        const ta = document.createElement('textarea'); ta.className = 'txt'; ta.rows = 5; ta.style.width = '100%'; ta.style.fontFamily = 'JetBrains Mono, monospace'; ta.style.fontSize = '13px';
        ta.value = (cfg && cfg.rows) || 'P1: 1, 2, Fail\nP2: 4, 4, Pass\nP3: 2, 3, Fail\nP4: 6, 5, Pass\nP5: 3, 5, Pass'; ta.setAttribute('aria-label', 'Training rows'); el.appendChild(ta);
        const c = ctrls(el); let q = (cfg && cfg.q) || [3, 3], k = (cfg && cfg.k) || 3, metric = 'euclid';
        textIn(c, 'query X =', q.join(', '), v => { const n = nums(v); if (n.length >= 2) { q = n; calc(); } }, 90);
        numIn(c, 'k', k, v => { k = Math.max(1, v | 0); calc(); }, 1, 56);
        select(c, 'distance', [['euclid', 'Euclidean'], ['manhattan', 'Manhattan']], metric, v => { metric = v; calc(); });
        ta.addEventListener('input', calc);
        const tb = box(el); tb.className = 'mtx'; const out = readout(el);
        function calc() {
            const rows = ta.value.split('\n').map(l => l.trim()).filter(Boolean).map((l, i) => {
                let name = 'R' + (i + 1), rest = l; const m = l.match(/^([^:]+):(.*)$/); if (m) { name = m[1].trim(); rest = m[2]; }
                const parts = rest.split(',').map(s => s.trim()); const lab = parts.pop(); const x = parts.map(Number);
                return { name, x, lab };
            }).filter(r => r.x.length === q.length && r.x.every(Number.isFinite));
            rows.forEach(r => {
                const diffs = r.x.map((v, j) => v - q[j]);
                r.d = metric === 'euclid' ? Math.sqrt(diffs.reduce((a, b) => a + b * b, 0)) : diffs.reduce((a, b) => a + Math.abs(b), 0);
                r.work = metric === 'euclid' ? `√(${diffs.map(d => `(${d})²`).join(' + ')}) = √${r3(diffs.reduce((a, b) => a + b * b, 0))}` : diffs.map(d => `|${d}|`).join(' + ');
            });
            const sorted = rows.slice().sort((a, b) => a.d - b.d), near = sorted.slice(0, k);
            tb.innerHTML = `<table class="mini"><tr><th>Row</th><th>Features</th><th>Label</th><th>Working</th><th>Distance</th><th>Rank</th></tr>${rows.map(r => { const rk = sorted.indexOf(r) + 1; return `<tr><td>${esc(r.name)}</td><td>(${r.x.join(', ')})</td><td>${esc(r.lab)}</td><td style="text-align:left">${r.work}</td><td class="${rk <= k ? 'hit' : ''}">${r3(r.d)}</td><td>${rk}</td></tr>`; }).join('')}</table>`;
            const votes = {}; near.forEach(r => { votes[r.lab] = (votes[r.lab] || 0) + 1; });
            const top = Object.entries(votes).sort((a, b) => b[1] - a[1]);
            const tie = top.length > 1 && top[0][1] === top[1][1];
            out.textContent = `k = ${k} nearest: ${near.map(r => `${r.name} (${r3(r.d)}, ${r.lab})`).join(', ')}\nVotes: ${top.map(([l, n]) => `${l} ${n}`).join(' · ')}  →  predict ${tie ? 'TIE (use odd k or distance weighting)' : top[0][0].toUpperCase()}`;
        }
        calc();
    };

    /* ---- Binary confusion matrix -> every metric ---- */
    V.cmatrix = (el, cfg) => {
        head(el, 'Confusion-matrix metric calculator', 'Type the four counts. Default is the Lecture 11 fraud example (positive = fraud).');
        const st = Object.assign({ tp: 30, fn: 10, fp: 5, tn: 55 }, cfg || {});
        const tb = box(el); tb.className = 'mtx';
        tb.innerHTML = `<table class="mini"><tr><th></th><th>Predicted +</th><th>Predicted −</th></tr>
            <tr><th>Actual +</th><td>TP <input data-k="tp" value="${st.tp}"></td><td>FN <input data-k="fn" value="${st.fn}"></td></tr>
            <tr><th>Actual −</th><td>FP <input data-k="fp" value="${st.fp}"></td><td>TN <input data-k="tn" value="${st.tn}"></td></tr></table>`;
        tb.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = parseFloat(i.value) || 0; calc(); }));
        const out = readout(el);
        function calc() {
            const { tp, fn, fp, tn } = st, N = tp + fn + fp + tn;
            const acc = (tp + tn) / N, P = tp / (tp + fp), R = tp / (tp + fn), sp = tn / (tn + fp), npv = tn / (tn + fn), f1 = 2 * tp / (2 * tp + fp + fn), fpr = fp / (fp + tn);
            out.textContent =
                `N = ${N}   actual positives = ${tp + fn}   actual negatives = ${fp + tn}${(tp + fn) / N < 0.2 || (tp + fn) / N > 0.8 ? '   ⚠ imbalanced' : ''}\n` +
                `Accuracy    = (TP+TN)/N        = (${tp}+${tn})/${N} = ${pct(acc)}\n` +
                `Precision   = TP/(TP+FP)       = ${tp}/${tp + fp} = ${pct(P)}\n` +
                `Recall/TPR  = TP/(TP+FN)       = ${tp}/${tp + fn} = ${pct(R)}\n` +
                `Specificity = TN/(TN+FP)       = ${tn}/${tn + fp} = ${pct(sp)}\n` +
                `FPR         = FP/(FP+TN)       = ${fp}/${fp + tn} = ${pct(fpr)}\n` +
                `NPV         = TN/(TN+FN)       = ${tn}/${tn + fn} = ${pct(npv)}\n` +
                `F1          = 2TP/(2TP+FP+FN)  = ${2 * tp}/${2 * tp + fp + fn} = ${pct(f1)}`;
        }
        calc();
    };

    /* ---- Multi-class confusion matrix ---- */
    V.cm3 = (el, cfg) => {
        head(el, 'Multi-class confusion matrix', 'Rows = actual, columns = predicted. Default is a past final (TABLE Q5: Horse / Zebra / Dog). Diagonal cells are correct predictions.');
        const st = cfg || { labels: ['Horse', 'Zebra', 'Dog'], m: [[14, 5, 2], [1, 15, 5], [1, 0, 20]] };
        const tb = box(el); tb.className = 'mtx'; const out = readout(el);
        function build() {
            tb.innerHTML = `<table class="mini"><tr><th>Actual ↓ / Pred →</th>${st.labels.map(l => `<th>${esc(l)}</th>`).join('')}<th>Row total</th></tr>` +
                st.labels.map((l, i) => `<tr><th>${esc(l)}</th>${st.labels.map((_, j) => `<td class="${i === j ? 'hit' : ''}"><input data-i="${i}" data-j="${j}" value="${st.m[i][j]}"></td>`).join('')}<td data-row="${i}"></td></tr>`).join('') + `</table>`;
            tb.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st.m[+i.dataset.i][+i.dataset.j] = parseFloat(i.value) || 0; calc(); }));
        }
        function calc() {
            const n = st.labels.length, rows = st.m.map(r => r.reduce((a, b) => a + b, 0)), cols = st.labels.map((_, j) => st.m.reduce((a, r) => a + r[j], 0));
            const N = rows.reduce((a, b) => a + b, 0), diag = st.m.reduce((a, r, i) => a + r[i], 0);
            rows.forEach((v, i) => { tb.querySelector(`[data-row="${i}"]`).textContent = v; });
            const spread = Math.max(...rows) / Math.max(1, Math.min(...rows));
            let s = `Accuracy = (${st.m.map((r, i) => r[i]).join(' + ')}) / ${N} = ${diag}/${N} = ${pct(diag / N)}\n`;
            s += `Class sizes (actual): ${st.labels.map((l, i) => `${l} ${rows[i]}`).join(', ')}  →  ${spread <= 1.5 ? 'roughly BALANCED' : 'IMBALANCED'} (largest/smallest = ${r3(spread)})\n\nPer class (one-vs-rest):`;
            let mf = 0;
            st.labels.forEach((l, i) => {
                const tp = st.m[i][i], P = tp / cols[i], R = tp / rows[i], F = 2 * P * R / (P + R); mf += F / n;
                s += `\n  ${l.padEnd(8)} precision = ${tp}/${cols[i]} = ${pct(P)}   recall = ${tp}/${rows[i]} = ${pct(R)}   F1 = ${pct(F)}`;
            });
            out.textContent = s + `\n  Macro-average F1 = ${pct(mf)}`;
        }
        build(); calc();
    };

    /* ---- ROC curve from scored examples ---- */
    V.roc = (el, cfg) => {
        head(el, 'Build the ROC curve from scores', 'Each line: score, actual (1 = positive, 0 = negative). Default is the Lecture 11 example. Slide the threshold: every example with score ≥ threshold is predicted positive.');
        const ta = document.createElement('textarea'); ta.className = 'txt'; ta.rows = 3; ta.style.width = '100%'; ta.style.fontFamily = 'JetBrains Mono, monospace'; ta.style.fontSize = '13px';
        ta.value = (cfg && cfg.data) || '0.95, 1\n0.80, 0\n0.70, 1\n0.30, 0\n0.20, 1'; ta.setAttribute('aria-label', 'Scores and labels'); el.appendChild(ta);
        const cv = canvas(el, 640, 300), c = ctrls(el), out = readout(el);
        let th = 0.5;
        slider(c, 'threshold', 0, 1, 0.01, th, v => { th = v; draw(); }, v => v.toFixed(2));
        ta.addEventListener('input', draw);
        function draw() {
            const ex = ta.value.split('\n').map(nums).filter(a => a.length >= 2).map(([s, y]) => ({ s, y: y ? 1 : 0 })).sort((a, b) => b.s - a.s);
            const P = ex.filter(e => e.y).length, Nn = ex.length - P;
            const pts = [[0, 0]]; let tp = 0, fp = 0;
            ex.forEach(e => { if (e.y) tp++; else fp++; pts.push([Nn ? fp / Nn : 0, P ? tp / P : 0]); });
            let auc = 0; for (let i = 1; i < pts.length; i++) auc += (pts[i][0] - pts[i - 1][0]) * (pts[i][1] + pts[i - 1][1]) / 2;
            const TP = ex.filter(e => e.s >= th && e.y).length, FP = ex.filter(e => e.s >= th && !e.y).length;
            const cur = [Nn ? FP / Nn : 0, P ? TP / P : 0];
            cv.clear(); const A = axes(cv, [0, 1], [0, 1], { xl: 'FPR', yl: 'TPR', m: { l: 44, r: 200 } }); const { ctx } = cv;
            line(ctx, A.X(0), A.Y(0), A.X(1), A.Y(1), css('muted'), 1.2, [5, 5]);
            ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(A.X(x), A.Y(y)) : ctx.moveTo(A.X(x), A.Y(y))); ctx.strokeStyle = PAL[0]; ctx.lineWidth = 2.5; ctx.stroke();
            pts.forEach(([x, y]) => dot(ctx, A.X(x), A.Y(y), 3.5, PAL[0]));
            dot(ctx, A.X(cur[0]), A.Y(cur[1]), 7, null, PAL[1]);
            ex.forEach((e, i) => text(ctx, `${e.s.toFixed(2)}  ${e.y ? 'Pos' : 'Neg'}  ${e.s >= th ? '→ +' : '→ −'}`, cv.w - 190, 24 + i * 17, e.s >= th ? PAL[1] : css('muted'), 'left', 12, 700));
            out.textContent = `ROC points (FPR, TPR) in score order: ${pts.map(p => `(${r3(p[0])}, ${r3(p[1])})`).join(' ')}\n` +
                `At threshold ${th.toFixed(2)}: TP = ${TP}, FP = ${FP}  →  TPR = ${TP}/${P} = ${r3(cur[1])}, FPR = ${FP}/${Nn} = ${r3(cur[0])}  (red ring)\n` +
                `AUC (trapezoids) = ${r3(auc)}   ${auc >= 0.9 ? 'excellent' : auc >= 0.7 ? 'good' : auc > 0.5 ? 'weak' : 'no better than chance'}`;
        }
        draw();
    };

    /* ---- Regression metrics ---- */
    V.regmetrics = (el, cfg) => {
        head(el, 'Regression metrics calculator', 'Enter actual and predicted values (same length). Default is the Lecture 11 practice question.');
        const c = ctrls(el); let ys = nums((cfg && cfg.y) || '10, 20, 30'), ps = nums((cfg && cfg.p) || '12, 18, 33');
        textIn(c, 'actual y', ys.join(', '), v => { ys = nums(v); calc(); });
        textIn(c, 'predicted ŷ', ps.join(', '), v => { ps = nums(v); calc(); });
        const tb = box(el); tb.className = 'mtx'; const out = readout(el);
        function calc() {
            const n = Math.min(ys.length, ps.length); if (!n) { out.textContent = 'Enter numbers.'; tb.innerHTML = ''; return; }
            const y = ys.slice(0, n), p = ps.slice(0, n), mean = y.reduce((a, b) => a + b, 0) / n;
            const e = y.map((v, i) => v - p[i]);
            const sse = e.reduce((a, b) => a + b * b, 0), sst = y.reduce((a, v) => a + (v - mean) ** 2, 0);
            const mae = e.reduce((a, b) => a + Math.abs(b), 0) / n, mse = sse / n;
            const mape = y.some(v => v === 0) ? NaN : y.reduce((a, v, i) => a + Math.abs(e[i] / v), 0) / n * 100;
            tb.innerHTML = `<table class="mini"><tr><th>y</th><th>ŷ</th><th>e = y − ŷ</th><th>|e|</th><th>e²</th><th>|e/y|</th><th>(y − ȳ)²</th></tr>${y.map((v, i) => `<tr><td>${v}</td><td>${p[i]}</td><td>${r3(e[i])}</td><td>${r3(Math.abs(e[i]))}</td><td>${r3(e[i] ** 2)}</td><td>${v ? pct(Math.abs(e[i] / v)) : '÷0'}</td><td>${r3((v - mean) ** 2)}</td></tr>`).join('')}
                <tr><th colspan="3">Σ</th><th>${r3(e.reduce((a, b) => a + Math.abs(b), 0))}</th><th>${r3(sse)}</th><th></th><th>${r3(sst)}</th></tr></table>`;
            out.textContent = `ȳ = ${r3(mean)}\nMAE  = Σ|e|/n = ${r3(mae)}\nMSE  = Σe²/n = ${r3(sse)}/${n} = ${r3(mse)}\nRMSE = √MSE = ${r3(Math.sqrt(mse))}\nMAPE = mean|e/y| × 100 = ${Number.isFinite(mape) ? mape.toFixed(2) + '%' : 'undefined (an actual value is 0)'}\nR²   = 1 − SSE/SST = 1 − ${r3(sse)}/${r3(sst)} = ${sst ? r3(1 - sse / sst) : 'undefined (all y equal)'}`;
        }
        calc();
    };

    /* ---- Cluster validation: silhouette and V-measure ---- */
    V.clustereval = el => {
        head(el, 'Cluster validation calculator', 'Silhouette for one sample (internal, no labels needed) and V-measure (external, needs true labels).');
        const c1 = ctrls(el), o1 = readout(el), c2 = ctrls(el), o2 = readout(el);
        let a = 2, b = 5, H = 0.9, C = 0.8;
        slider(c1, 'a (own cluster)', 0, 10, 0.1, a, v => { a = v; s1(); }, v => v.toFixed(1));
        slider(c1, 'b (nearest other)', 0, 10, 0.1, b, v => { b = v; s1(); }, v => v.toFixed(1));
        slider(c2, 'homogeneity H', 0, 1, 0.01, H, v => { H = v; s2(); }, v => v.toFixed(2));
        slider(c2, 'completeness C', 0, 1, 0.01, C, v => { C = v; s2(); }, v => v.toFixed(2));
        function s1() { const m = Math.max(a, b), s = m ? (b - a) / m : 0; o1.textContent = `s = (b − a) / max(a, b) = (${b.toFixed(1)} − ${a.toFixed(1)}) / ${m.toFixed(1)} = ${r3(s)}\n${s > 0.5 ? 'well placed: much closer to its own cluster' : s > 0 ? 'placed correctly but near a boundary' : s === 0 ? 'on the boundary between two clusters' : 'probably in the WRONG cluster (closer to another one)'}`; }
        function s2() { const v = H + C ? 2 * H * C / (H + C) : 0; o2.textContent = `V = 2HC / (H + C) = 2(${H.toFixed(2)})(${C.toFixed(2)}) / (${H.toFixed(2)} + ${C.toFixed(2)}) = ${r3(v)}\nHigh H only: every cluster is pure (one point per cluster gets H = 1).\nHigh C only: every class sits in one cluster (one giant cluster gets C = 1). V needs both.`; }
        s1(); s2();
    };

    /* ---- Hold-out, k-fold and LOOCV ---- */
    V.kfold = el => {
        head(el, 'Hold-out vs k-fold vs leave-one-out', 'Choose the strategy and sizes. Each row is one training run: blue = train, orange = validation.');
        const st = { n: 20, k: 5, mode: 'kfold', hold: 0.2 };
        const c = ctrls(el);
        select(c, 'strategy', [['holdout', 'Hold-out'], ['kfold', 'K-fold'], ['loo', 'Leave-one-out']], st.mode, v => { st.mode = v; draw(); });
        slider(c, 'samples n', 6, 30, 1, st.n, v => { st.n = v; draw(); });
        slider(c, 'k', 2, 10, 1, st.k, v => { st.k = v; draw(); });
        slider(c, 'hold-out %', 10, 40, 5, st.hold * 100, v => { st.hold = v / 100; draw(); });
        const cv = canvas(el, 640, 250), out = readout(el);
        function draw() {
            const n = st.n, runs = st.mode === 'holdout' ? 1 : st.mode === 'loo' ? n : Math.min(st.k, n);
            cv.clear(); const { ctx } = cv; const cw = (cv.w - 90) / n, rh = Math.min(40, (cv.h - 20) / runs - 3);
            for (let r = 0; r < runs; r++) {
                for (let i = 0; i < n; i++) {
                    let val;
                    if (st.mode === 'holdout') val = i >= Math.round(n * (1 - st.hold));
                    else if (st.mode === 'loo') val = i === r;
                    else { const size = Math.floor(n / runs), extra = n % runs; const start = r * size + Math.min(r, extra), end = start + size + (r < extra ? 1 : 0); val = i >= start && i < end; }
                    ctx.fillStyle = val ? PAL[3] : PAL[0]; ctx.globalAlpha = val ? 1 : .55;
                    ctx.fillRect(80 + i * cw + 1, 10 + r * (rh + 3), cw - 2, rh); ctx.globalAlpha = 1;
                }
                if (rh >= 9) text(ctx, st.mode === 'holdout' ? 'single split' : `run ${r + 1}`, 72, 10 + r * (rh + 3) + rh * .7, css('muted'), 'right', 11, 700);
            }
            const msg = {
                holdout: `Hold-out: train once on ${Math.round(n * (1 - st.hold))} samples, validate on ${n - Math.round(n * (1 - st.hold))}. Fast, but the score depends on which rows happened to land in the validation set.`,
                kfold: `${runs}-fold: ${runs} training runs. Every sample is used for validation exactly once and for training ${runs - 1} times. Report the MEAN (and spread) of the ${runs} validation scores.`,
                loo: `Leave-one-out = k-fold with k = n = ${n}: ${n} training runs, each validating on ONE sample. Nearly unbiased and uses almost all the data, but very expensive for large n.`
            }[st.mode];
            out.textContent = msg;
        }
        draw();
    };

    /* ---- Bias-variance trade-off ---- */
    V.biasvar = el => {
        head(el, 'Bias–variance trade-off', 'Move model complexity. Training error keeps falling; validation error is U-shaped. The best model sits at the bottom of the U.');
        const cv = canvas(el, 640, 290), c = ctrls(el), out = readout(el); let cx = 0.5;
        slider(c, 'model complexity', 0, 1, 0.01, cx, v => { cx = v; draw(); }, v => v.toFixed(2));
        const bias = x => 0.9 * Math.exp(-3.2 * x) + 0.05, vari = x => 0.04 + 0.85 * x ** 3, noise = 0.08;
        const train = x => 0.95 * Math.exp(-3.6 * x) + 0.02, val = x => bias(x) + vari(x) + noise;
        function draw() {
            cv.clear(); const A = axes(cv, [0, 1], [0, 1.2], { xl: 'complexity →', xt: [0, 0.5, 1], yt: [0, 0.5, 1] }); const { ctx } = cv;
            const curve = (f, col, w, dash) => { ctx.beginPath(); for (let i = 0; i <= 100; i++) { const x = i / 100; i ? ctx.lineTo(A.X(x), A.Y(f(x))) : ctx.moveTo(A.X(x), A.Y(f(x))); } ctx.setLineDash(dash || []); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]); };
            let best = 0, bv = 9; for (let i = 0; i <= 100; i++) { const v = val(i / 100); if (v < bv) { bv = v; best = i / 100; } }
            ctx.fillStyle = PAL[0]; ctx.globalAlpha = .07; ctx.fillRect(A.X(0), A.Y(1.2), A.X(best) - A.X(0), A.Y(0) - A.Y(1.2)); ctx.fillStyle = PAL[1]; ctx.fillRect(A.X(best), A.Y(1.2), A.X(1) - A.X(best), A.Y(0) - A.Y(1.2)); ctx.globalAlpha = 1;
            text(ctx, 'UNDERFIT · high bias, low variance', A.X(0.02), A.Y(1.12), PAL[0], 'left', 11, 800);
            text(ctx, 'OVERFIT · low bias, high variance', A.X(0.98), A.Y(1.12), PAL[1], 'right', 11, 800);
            curve(bias, PAL[4], 1.5, [4, 4]); curve(vari, PAL[3], 1.5, [4, 4]);
            curve(train, PAL[2], 2.5); curve(val, PAL[1], 2.5);
            line(ctx, A.X(cx), A.Y(0), A.X(cx), A.Y(1.2), css('ink'), 1.2);
            [[train, PAL[2]], [val, PAL[1]]].forEach(([f, col]) => dot(ctx, A.X(cx), A.Y(f(cx)), 5, col));
            text(ctx, 'training error', A.X(0.75), A.Y(train(0.75)) + 16, PAL[2], 'center', 11, 700);
            text(ctx, 'validation error', A.X(0.84), A.Y(val(0.84)) - 8, PAL[1], 'right', 11, 700);
            text(ctx, 'bias²', A.X(0.12), A.Y(bias(0.12)) - 6, PAL[4], 'left', 11, 700);
            text(ctx, 'variance', A.X(0.9), A.Y(vari(0.9)) + 14, PAL[3], 'right', 11, 700);
            const gap = val(cx) - train(cx);
            const zone = cx < best - 0.08 ? 'UNDERFITTING: both errors high and close together → high bias. Fix: more complex model, more/better features, train longer, less regularisation.' : cx > best + 0.08 ? 'OVERFITTING: training error low, validation error rising, big gap → high variance. Fix: more data, regularisation, dropout, early stopping, simpler model, feature selection, cross-validation.' : 'SWEET SPOT: lowest validation error. Bias and variance are balanced.';
            out.textContent = `training error = ${r3(train(cx))}   validation error = ${r3(val(cx))}   gap = ${r3(gap)}\nbias² = ${r3(bias(cx))}   variance = ${r3(vari(cx))}   irreducible noise = ${noise}\n${zone}`;
        }
        draw();
    };

    /* ---- Epsilon-greedy on a 3-armed bandit ---- */
    V.egreedy = el => {
        head(el, 'ε-greedy: explore vs exploit', 'Three slot machines with hidden average rewards 0.3, 0.5 and 0.8. With probability ε the agent explores (random arm); otherwise it exploits its current best estimate.');
        const cv = canvas(el, 640, 220), c = ctrls(el), out = readout(el);
        let eps = 0.1, seed = 1, steps = 300;
        slider(c, 'ε', 0, 1, 0.01, eps, v => { eps = v; run(); }, v => v.toFixed(2));
        slider(c, 'steps', 20, 1000, 10, steps, v => { steps = v; run(); });
        button(c, 'New random run', () => { seed++; run(); });
        const TRUE = [0.3, 0.5, 0.8];
        function run() {
            const r = rng(seed * 97), Q = [0, 0, 0], N = [0, 0, 0]; let explore = 0, total = 0; const avg = [];
            for (let t = 0; t < steps; t++) {
                let a; if (r() < eps) { a = Math.floor(r() * 3); explore++; } else { const m = Math.max(...Q); const ties = [0, 1, 2].filter(i => Q[i] === m); a = ties[Math.floor(r() * ties.length)]; }
                const rew = r() < TRUE[a] ? 1 : 0; N[a]++; Q[a] += (rew - Q[a]) / N[a]; total += rew; avg.push(total / (t + 1));
            }
            cv.clear(); const A = axes(cv, [0, steps], [0, 1], { xl: 'step', yl: 'average reward' }); const { ctx } = cv;
            line(ctx, A.X(0), A.Y(0.8), A.X(steps), A.Y(0.8), PAL[2], 1, [5, 4]); text(ctx, 'best possible 0.8', A.X(steps) - 4, A.Y(0.8) - 5, PAL[2], 'right', 11, 700);
            ctx.beginPath(); avg.forEach((v, i) => i ? ctx.lineTo(A.X(i), A.Y(v)) : ctx.moveTo(A.X(i), A.Y(v))); ctx.strokeStyle = PAL[0]; ctx.lineWidth = 2; ctx.stroke();
            out.textContent = `explored ${explore} times, exploited ${steps - explore} times\nestimated Q = [${Q.map(v => v.toFixed(2)).join(', ')}]  (true [0.3, 0.5, 0.8])   pulls = [${N.join(', ')}]\naverage reward = ${(total / steps).toFixed(3)}   ${eps === 0 ? '← ε = 0 can lock onto a poor arm forever' : eps > 0.5 ? '← too much exploring wastes pulls on bad arms' : ''}`;
        }
        run();
    };

    /* ---- Random forest: bootstrap + vote ---- */
    V.forest = el => {
        head(el, 'Random forest: bootstrap samples and the vote', 'Each tree trains on a bootstrap sample (n rows drawn WITH replacement) and a random subset of features. Rows never drawn are that tree\'s out-of-bag (OOB) rows.');
        const c = ctrls(el), out = readout(el); let seed = 4, T = 5;
        slider(c, 'trees', 1, 15, 2, T, v => { T = v; run(); });
        button(c, 'Resample', () => { seed++; run(); }, true);
        const feats = ['temp', 'humidity', 'density', 'rain', 'mentions'];
        function run() {
            const r = rng(seed * 31), n = 10, lines = []; const votes = { Outbreak: 0, Normal: 0 };
            for (let t = 0; t < T; t++) {
                const s = Array.from({ length: n }, () => 1 + Math.floor(r() * n));
                const oob = Array.from({ length: n }, (_, i) => i + 1).filter(i => !s.includes(i));
                const fs = feats.slice().sort(() => r() - .5).slice(0, 2);
                const v = r() < 0.64 ? 'Outbreak' : 'Normal'; votes[v]++;
                lines.push(`Tree ${String(t + 1).padStart(2)}: rows [${s.sort((a, b) => a - b).join(',')}]  OOB [${oob.join(',') || '–'}]  features {${fs.join(', ')}}  → votes ${v}`);
            }
            const win = votes.Outbreak >= votes.Normal ? 'Outbreak' : 'Normal';
            out.textContent = lines.join('\n') + `\n\nMajority vote: Outbreak ${votes.Outbreak}, Normal ${votes.Normal}  →  ${win.toUpperCase()}\n(For regression, the forest AVERAGES the trees' numeric predictions instead.)`;
        }
        run();
    };

    /* ---- SVM: margin of a separating line ---- */
    V.svm = el => {
        head(el, 'Maximum-margin hyperplane', 'Rotate and shift the line. The margin is the distance from the line to the closest point of either class. SVM picks the line with the WIDEST margin; the closest points are the support vectors.');
        const cv = canvas(el, 640, 300), c = ctrls(el), out = readout(el);
        const A0 = [[2, 6.5], [3, 8], [1.5, 8.5], [2.5, 4.8], [1, 6], [3.6, 6.8]], B0 = [[6.5, 3], [7.5, 4.5], [8, 2], [6, 1.5], [8.5, 5.5], [5.6, 4]];
        let ang = 45, off = 0;
        slider(c, 'angle', 0, 179, 1, ang, v => { ang = v; draw(); }, v => v + '°');
        slider(c, 'shift', -3, 3, 0.05, off, v => { off = v; draw(); }, v => v.toFixed(2));
        button(c, 'Find max margin', () => {
            let best = [-1, 0, 0];
            for (let a = 0; a < 180; a += 0.5) for (let o = -3; o <= 3; o += 0.02) { const m = margin(a, o); if (m.ok && m.m > best[0]) best = [m.m, a, o]; }
            ang = best[1]; off = best[2]; el.querySelectorAll('input[type=range]')[0].value = ang; el.querySelectorAll('input[type=range]')[1].value = off;
            el.querySelectorAll('.ctrls output')[0].textContent = ang + '°'; el.querySelectorAll('.ctrls output')[1].textContent = off.toFixed(2); draw();
        }, true);
        function margin(a, o) {
            const t = a * Math.PI / 180, nx = -Math.sin(t), ny = Math.cos(t), c0 = nx * 5 + ny * 5 + o;
            const dA = A0.map(([x, y]) => nx * x + ny * y - c0), dB = B0.map(([x, y]) => nx * x + ny * y - c0);
            const ok = (dA.every(d => d > 0) && dB.every(d => d < 0)) || (dA.every(d => d < 0) && dB.every(d => d > 0));
            const all = dA.concat(dB).map(Math.abs); return { ok, m: Math.min(...all), nx, ny, c0, all };
        }
        function draw() {
            cv.clear(); const A = axes(cv, [0, 10], [0, 10], { grid: false }); const { ctx } = cv;
            const m = margin(ang, off), t = ang * Math.PI / 180, dx = Math.cos(t), dy = Math.sin(t);
            const px = m.nx * m.c0, py = m.ny * m.c0;
            const seg = (s, col, w, dash) => line(ctx, A.X(px + m.nx * s - dx * 20), A.Y(py + m.ny * s - dy * 20), A.X(px + m.nx * s + dx * 20), A.Y(py + m.ny * s + dy * 20), col, w, dash);
            if (m.ok) { seg(m.m, css('muted'), 1.2, [5, 5]); seg(-m.m, css('muted'), 1.2, [5, 5]); }
            seg(0, m.ok ? PAL[2] : PAL[1], 2.5);
            const all = A0.concat(B0);
            all.forEach(([x, y], i) => { const sv = m.ok && Math.abs(m.all[i] - m.m) < 0.03; dot(ctx, A.X(x), A.Y(y), 6, i < A0.length ? PAL[0] : PAL[3], sv ? css('ink') : null); });
            out.textContent = m.ok ? `Separates the classes. Margin (half-width) = ${r3(m.m)} → full street width = ${r3(2 * m.m)}. Ringed points are the support vectors.` : 'This line misclassifies at least one point (not a valid hard-margin separator). A soft-margin SVM would allow it with a penalty C.';
        }
        draw();
    };

    /* ---- Date-time feature extraction ---- */
    V.datefeat = el => {
        head(el, 'Date & time feature extractor', 'Type a timestamp. These are the features you would engineer from one date-time column.');
        const c = ctrls(el); let v = '2026-04-19 09:30';
        textIn(c, 'timestamp', v, x => { v = x; calc(); }, 170);
        const out = readout(el);
        function calc() {
            const d = new Date(v.replace(' ', 'T'));
            if (isNaN(d)) { out.textContent = 'Use the form YYYY-MM-DD HH:MM'; return; }
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const h = d.getHours(), start = new Date(d.getFullYear(), 0, 1), doy = Math.floor((d - start) / 864e5) + 1;
            const part = h < 6 ? 'night' : h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
            const utc = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), h, d.getMinutes());
            out.textContent = `DATE-BASED\n  year = ${d.getFullYear()}   month = ${d.getMonth() + 1}   day = ${d.getDate()}   quarter = Q${Math.floor(d.getMonth() / 3) + 1}\n  day of week = ${(d.getDay() + 6) % 7} (${days[d.getDay()]}, Mon = 0)   weekend = ${d.getDay() === 0 || d.getDay() === 6}   day of year = ${doy}\n` +
                `TIME-BASED\n  hour = ${h}   minute = ${d.getMinutes()}   part of day (binned) = ${part}\n` +
                `CONTINUOUS\n  epoch seconds (as UTC) = ${utc / 1000}   Gregorian ordinal ≈ ${Math.floor(utc / 864e5) + 719163}\n` +
                `CYCLICAL (optional)\n  hour_sin = ${r3(Math.sin(2 * Math.PI * h / 24))}   hour_cos = ${r3(Math.cos(2 * Math.PI * h / 24))}   (23:00 and 00:00 end up close together)`;
        }
        calc();
    };

    /* ---- RGB -> grayscale ---- */
    V.grayscale = el => {
        head(el, 'RGB pixel → grayscale intensity', 'One pixel has three channel values (0–1). Grayscale keeps a single weighted intensity: Y = 0.2125 R + 0.7154 G + 0.0721 B (the weights used in the lecture).');
        const c = ctrls(el), sw = box(el), out = readout(el); const st = { r: 0.8, g: 0.4, b: 0.1 };
        sw.style.cssText = 'display:flex;gap:12px;margin-top:10px';
        ['r', 'g', 'b'].forEach(k => slider(c, k.toUpperCase(), 0, 1, 0.01, st[k], v => { st[k] = v; calc(); }, v => v.toFixed(2)));
        function calc() {
            const Y = 0.2125 * st.r + 0.7154 * st.g + 0.0721 * st.b, to = v => Math.round(v * 255);
            sw.innerHTML = `<div style="flex:1;height:54px;border-radius:10px;background:rgb(${to(st.r)},${to(st.g)},${to(st.b)});display:grid;place-items:center;color:#fff;font-weight:800;text-shadow:0 1px 2px #000">colour</div><div style="flex:1;height:54px;border-radius:10px;background:rgb(${to(Y)},${to(Y)},${to(Y)});display:grid;place-items:center;color:${Y > .5 ? '#000' : '#fff'};font-weight:800">grayscale</div>`;
            out.textContent = `Y = 0.2125(${st.r.toFixed(2)}) + 0.7154(${st.g.toFixed(2)}) + 0.0721(${st.b.toFixed(2)}) = ${r3(Y)}\nShape change: (H, W, 3) → (H, W). A 32×32×3 image (3,072 values) becomes 32×32 (1,024 values).`;
        }
        calc();
    };

    /* ---- Taxi-v3 state encoder ---- */
    V.taxienc = el => {
        head(el, 'Taxi-v3 state encoder', 'state = ((row × 5 + col) × 5 + passenger) × 4 + destination. Locations: R = 0, G = 1, Y = 2, B = 3; passenger index 4 means "in the taxi".');
        const c = ctrls(el), out = readout(el); const st = { row: 3, col: 1, p: 2, d: 0 };
        slider(c, 'taxi row', 0, 4, 1, st.row, v => { st.row = v; calc(); });
        slider(c, 'taxi col', 0, 4, 1, st.col, v => { st.col = v; calc(); });
        slider(c, 'passenger', 0, 4, 1, st.p, v => { st.p = v; calc(); }, v => ['R', 'G', 'Y', 'B', 'in taxi'][v]);
        slider(c, 'destination', 0, 3, 1, st.d, v => { st.d = v; calc(); }, v => 'RGYB'[v]);
        function calc() {
            const a = st.row * 5 + st.col, b = a * 5 + st.p, s = b * 4 + st.d;
            out.textContent = `((${st.row} × 5 + ${st.col}) × 5 + ${st.p}) × 4 + ${st.d}\n= (${a} × 5 + ${st.p}) × 4 + ${st.d}\n= ${b} × 4 + ${st.d}\n= state ${s}   (one of 5 × 5 × 5 × 4 = 500 states; this is the row index in the 500 × 6 Q-table)`;
        }
        calc();
    };

    /* ---- Variance threshold filter ---- */
    V.variance = el => {
        head(el, 'Variance-threshold filter', 'Each line is one feature: name: values. Features whose variance is below the threshold carry almost no information and are dropped (an unsupervised filter method).');
        const ta = document.createElement('textarea'); ta.className = 'txt'; ta.rows = 4; ta.style.width = '100%'; ta.style.fontFamily = 'JetBrains Mono, monospace'; ta.style.fontSize = '13px';
        ta.value = 'is_member: 1, 1, 1, 1, 1, 0\nhas_promo: 0, 1, 0, 1, 1, 0\nvisits: 3, 8, 2, 9, 5, 4\ncountry_MY: 1, 1, 1, 1, 1, 1'; el.appendChild(ta);
        const c = ctrls(el), out = readout(el); let th = 0.15;
        slider(c, 'threshold', 0, 1, 0.01, th, v => { th = v; calc(); }, v => v.toFixed(2)); ta.addEventListener('input', calc);
        function calc() {
            const rows = ta.value.split('\n').map(l => l.split(':')).filter(p => p.length === 2).map(([n, v]) => { const x = nums(v), m = x.reduce((a, b) => a + b, 0) / x.length; return { n: n.trim(), m, v: x.reduce((a, b) => a + (b - m) ** 2, 0) / x.length }; });
            out.textContent = rows.map(r => `${r.n.padEnd(12)} mean ${r3(r.m).padStart(6)}   variance ${r3(r.v).padStart(7)}   ${r.v > th ? 'KEEP' : 'DROP'}`).join('\n') + `\n(population variance, as VarianceThreshold uses. A binary feature has variance p(1 − p).)`;
        }
        calc();
    };

    /* ---- Apriori: itemset supports, frequent itemsets and rule confidence ---- */
    V.apriori = (el, cfg) => {
        head(el, 'Itemsets, support and confidence (Apriori)', 'One transaction per line. Default is a past final (TABLE Q4: {A,C,D}, {B,C,D}, {A,B,C,D}, {B,D}, {A,B,C,D}). Move the minimum support to see which itemsets are frequent.');
        const ta = document.createElement('textarea'); ta.className = 'txt'; ta.rows = 5; ta.style.width = '100%'; ta.style.fontFamily = 'JetBrains Mono, monospace'; ta.style.fontSize = '13px';
        ta.value = (cfg && cfg.data) || 'A, C, D\nB, C, D\nA, B, C, D\nB, D\nA, B, C, D'; el.appendChild(ta);
        const c = ctrls(el); let ms = 0.4, mc = 0.6;
        slider(c, 'min support', 0.05, 1, 0.05, ms, v => { ms = v; calc(); }, v => Math.round(v * 100) + '%');
        slider(c, 'min confidence', 0.05, 1, 0.05, mc, v => { mc = v; calc(); }, v => Math.round(v * 100) + '%');
        ta.addEventListener('input', calc);
        const tb = box(el); tb.className = 'mtx'; const out = readout(el);
        function calc() {
            const T = ta.value.split('\n').map(l => [...new Set(l.split(/[,{}]/).map(s => s.trim()).filter(Boolean))]).filter(t => t.length);
            const items = [...new Set(T.flat())].sort(), N = T.length;
            const sup = s => T.filter(t => s.every(i => t.includes(i))).length;
            const sets = []; const n = items.length; if (n > 10) { out.textContent = 'Use at most 10 distinct items.'; return; }
            for (let m = 1; m < (1 << n); m++) { const s = items.filter((_, i) => m & (1 << i)); const k = sup(s); if (k) sets.push({ s, k }); }
            sets.sort((a, b) => a.s.length - b.s.length || b.k - a.k);
            tb.innerHTML = `<table class="mini"><tr><th>Itemset</th><th>Count</th><th>Support</th><th>Frequent?</th></tr>${sets.map(x => `<tr><td>{${x.s.join(', ')}}</td><td>${x.k}</td><td>${x.k}/${N} = ${Math.round(x.k / N * 100)}%</td><td class="${x.k / N >= ms - 1e-9 ? 'hit' : 'miss'}">${x.k / N >= ms - 1e-9 ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
            const freq = sets.filter(x => x.k / N >= ms - 1e-9 && x.s.length >= 2), rules = [];
            freq.forEach(({ s, k }) => { for (let m = 1; m < (1 << s.length) - 1; m++) { const A = s.filter((_, i) => m & (1 << i)), B = s.filter((_, i) => !(m & (1 << i))); const cf = k / sup(A), lift = cf / (sup(B) / N); rules.push(`{${A.join(',')}} → {${B.join(',')}}   conf = ${k}/${sup(A)} = ${pct(cf)}   lift = ${r3(lift)}${cf >= mc - 1e-9 ? '   ✓ strong' : ''}`); } });
            out.textContent = `${N} transactions, ${items.length} items, ${sets.length} itemsets that occur at least once (by size: ${[1, 2, 3, 4, 5].map(z => sets.filter(x => x.s.length === z).length).filter(Boolean).join(' / ')}).\nFrequent at ≥ ${Math.round(ms * 100)}%: ${sets.filter(x => x.k / N >= ms - 1e-9).map(x => '{' + x.s.join(',') + '}').join(' ')}\n\nRules from frequent itemsets (confidence = supp(A∪B)/supp(A)):\n` + (rules.join('\n') || '(no frequent itemsets with 2+ items)');
        }
        calc();
    };

    /* ---- Grid search vs random search ---- */
    V.gridsearch = el => {
        head(el, 'Grid search vs random search', 'Each square is one hyperparameter combination (C × γ for an SVM); colour = cross-validated accuracy (darker = better). Grid search tries every listed value; random search samples a fixed budget of combinations.');
        const cv = canvas(el, 640, 300), c = ctrls(el), out = readout(el); let mode = 'grid', budget = 9, seed = 2, G = 5;
        select(c, 'method', [['grid', 'Grid search'], ['random', 'Random search']], mode, v => { mode = v; draw(); });
        slider(c, 'grid values per axis', 2, 8, 1, G, v => { G = v; draw(); });
        slider(c, 'random budget', 3, 30, 1, budget, v => { budget = v; draw(); });
        button(c, 'Resample', () => { seed++; draw(); });
        const score = (x, y) => 0.6 + 0.33 * Math.exp(-((x - 0.62) ** 2 / 0.02 + (y - 0.3) ** 2 / 0.05));
        function draw() {
            cv.clear(); const A = axes(cv, [0, 1], [0, 1], { xl: 'log C', yl: 'log γ', xt: [0, 0.5, 1], yt: [0, 0.5, 1] }); const { ctx } = cv;
            for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const s = score((i + .5) / 40, (j + .5) / 40); ctx.fillStyle = PAL[4]; ctx.globalAlpha = (s - 0.6) * 2.4; ctx.fillRect(A.X(i / 40), A.Y((j + 1) / 40), A.X(1 / 40) - A.X(0) + 1, A.Y(0) - A.Y(1 / 40) + 1); } ctx.globalAlpha = 1;
            let pts = [];
            if (mode === 'grid') for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) pts.push([(i + .5) / G, (j + .5) / G]);
            else { const r = rng(seed * 13); for (let i = 0; i < budget; i++) pts.push([r(), r()]); }
            let best = pts[0]; pts.forEach(p => { if (score(...p) > score(...best)) best = p; dot(ctx, A.X(p[0]), A.Y(p[1]), 4.5, css('surface'), css('ink')); });
            dot(ctx, A.X(best[0]), A.Y(best[1]), 8, null, PAL[1]);
            out.textContent = `${mode === 'grid' ? `Grid search: ${G} × ${G} = ${pts.length} combinations, each trained with k-fold CV (5-fold → ${pts.length * 5} fits).` : `Random search: ${pts.length} random combinations (5-fold → ${pts.length * 5} fits).`}\nBest found: accuracy ${r3(score(...best))} (true optimum 0.930). ${mode === 'grid' ? 'Exhaustive but cost grows as values^parameters, and it can miss an optimum between grid lines.' : 'Same budget explores more distinct values of each parameter; usually finds a near-optimum faster when few parameters matter.'}`;
        }
        draw();
    };

    /* ---- Min-max and z-score for one value (Test 2 Q11 style) ---- */
    V.scale1 = el => {
        head(el, 'Scale one value by hand', 'Default is Test 2 Q11: training values 20, 30, 40, 50, 60 and a new x = 45. The scaler is FIT on training data only, then applied to x.');
        const c = ctrls(el), out = readout(el); let xs = [20, 30, 40, 50, 60], x = 45, sd = 'pop';
        textIn(c, 'training values', xs.join(', '), v => { xs = nums(v); calc(); }, 200);
        numIn(c, 'x', x, v => { x = v; calc(); }, 'any', 70);
        select(c, 'std', [['pop', 'population (÷n)'], ['samp', 'sample (÷n−1)']], sd, v => { sd = v; calc(); });
        function calc() {
            if (xs.length < 2) { out.textContent = 'Enter at least two values.'; return; }
            const n = xs.length, mn = Math.min(...xs), mx = Math.max(...xs), m = xs.reduce((a, b) => a + b, 0) / n;
            const s = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (sd === 'pop' ? n : n - 1));
            const so = xs.slice().sort((a, b) => a - b), q = p => { const k = (n - 1) * p, f = Math.floor(k); return so[f] + (so[Math.min(f + 1, n - 1)] - so[f]) * (k - f); };
            const med = q(0.5), iqr = q(0.75) - q(0.25);
            out.textContent = `min = ${mn}, max = ${mx}, mean μ = ${r3(m)}, std σ = ${r3(s)} (${sd === 'pop' ? 'population' : 'sample'})\n` +
                `Min-max  x' = (x − min)/(max − min) = (${x} − ${mn})/(${mx} − ${mn}) = ${r3((x - mn) / (mx - mn))}\n` +
                `Z-score  z  = (x − μ)/σ = (${x} − ${r3(m)})/${r3(s)} = ${r3((x - m) / s)}\n` +
                `Robust   x' = (x − median)/IQR = (${x} − ${r3(med)})/${r3(iqr)} = ${r3((x - med) / iqr)}   ← use this when there are extreme outliers`;
        }
        calc();
    };

    /* ---- Gini for a split (Test 2 Q14 style) ---- */
    V.ginisplit = el => {
        head(el, 'Compare two candidate splits by weighted Gini', 'Default is Test 2 Q14. Enter (Pass, Fail) counts for the left and right child of each split.');
        const st = { A: [[5, 1], [1, 3]], B: [[4, 1], [2, 3]] };
        const tb = box(el); tb.className = 'mtx'; const out = readout(el);
        tb.innerHTML = `<table class="mini"><tr><th>Split</th><th>Left (Pass, Fail)</th><th>Right (Pass, Fail)</th></tr>${['A', 'B'].map(s => `<tr><th>${s}</th>${[0, 1].map(ch => `<td><input data-s="${s}" data-c="${ch}" data-k="0" value="${st[s][ch][0]}" style="width:46px"> , <input data-s="${s}" data-c="${ch}" data-k="1" value="${st[s][ch][1]}" style="width:46px"></td>`).join('')}</tr>`).join('')}</table>`;
        tb.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st[i.dataset.s][+i.dataset.c][+i.dataset.k] = parseFloat(i.value) || 0; calc(); }));
        const g = ([a, b]) => { const n = a + b; return n ? 1 - (a / n) ** 2 - (b / n) ** 2 : 0; };
        function calc() {
            const res = {}; let s = '';
            ['A', 'B'].forEach(k => {
                const [L, R] = st[k], nL = L[0] + L[1], nR = R[0] + R[1], N = nL + nR;
                const w = nL / N * g(L) + nR / N * g(R); res[k] = w;
                s += `Split ${k}: Gini(L) = 1 − (${L[0]}/${nL})² − (${L[1]}/${nL})² = ${r3(g(L))};  Gini(R) = 1 − (${R[0]}/${nR})² − (${R[1]}/${nR})² = ${r3(g(R))}\n         weighted = ${nL}/${N} × ${r3(g(L))} + ${nR}/${N} × ${r3(g(R))} = ${r3(w)}\n`;
            });
            const best = res.A <= res.B ? 'A' : 'B';
            out.textContent = s + `\nPrefer split ${best}: lower weighted Gini (${r3(res[best])}) means purer child nodes.`;
        }
        calc();
    };

})();
