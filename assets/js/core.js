/* Core namespace shared by the manifest, page files, visuals and the app.
   manifest.js fills ML.chapters (metadata only). Each page lives in its own file
   under assets/pages/ and registers itself with ML.page(id, data) when it is loaded. */
window.ML = {
    chapters: [],
    vis: {},
    pages: {},
    chapter(id) { return this.chapters.find(c => c.id === Number(id)); },

    /* Called by every file in assets/pages/. */
    page(id, data) {
        this.pages[id] = data;
        const w = this._waiting[id];
        if (w) { delete this._waiting[id]; w.resolve(data); }
    },
    _waiting: {},
    _scripts: {},

    /* Load a script once; resolves when it has run. */
    loadScript(src) {
        if (!this._scripts[src]) this._scripts[src] = new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = src; s.async = true;
            s.onload = () => resolve();
            s.onerror = () => { delete this._scripts[src]; reject(new Error('Could not load ' + src)); };
            document.head.appendChild(s);
        });
        return this._scripts[src];
    },

    /* Load one page file on demand: assets/pages/<id>.js. */
    loadPage(id) {
        if (this.pages[id]) return Promise.resolve(this.pages[id]);
        return new Promise((resolve, reject) => {
            this._waiting[id] = { resolve };
            this.loadScript('assets/pages/' + id + '.js').then(() => {
                if (this.pages[id]) resolve(this.pages[id]);
                else { delete this._waiting[id]; reject(new Error('Page file did not register: ' + id)); }
            }, err => { delete this._waiting[id]; reject(err); });
        });
    }
};

/* Safe localStorage wrapper: storage can be unavailable (private mode, blocked cookies). */
ML.store = {
    key: 'ml-study-hub-v1',
    _mem: null,
    load() {
        if (this._mem) return this._mem;
        let data = {};
        try { data = JSON.parse(localStorage.getItem(this.key) || '{}') || {}; } catch (e) { data = {}; }
        data.learned = data.learned || {};
        data.quiz = data.quiz || {};
        data.mistakes = data.mistakes || {};
        data.answers = data.answers || {};
        this._mem = data;
        return data;
    },
    save() {
        try { localStorage.setItem(this.key, JSON.stringify(this._mem || {})); } catch (e) { /* ignore */ }
    },
    reset() {
        this._mem = { learned: {}, quiz: {}, mistakes: {}, answers: {} };
        try { localStorage.removeItem(this.key); } catch (e) { /* ignore */ }
    },
    pref(name, value) {
        try {
            if (value === undefined) return localStorage.getItem('ml-pref-' + name);
            localStorage.setItem('ml-pref-' + name, value);
        } catch (e) { return null; }
    }
};
