const layers = [];       // order = priority: first one open gets closed first
let sentinel = false;
let ignore = 0;          // popstates we caused ourselves with history.back()

export function sync() {
    const any = layers.some((l) => l.isOpen());
    if (any && !sentinel) {
        history.pushState({ ui: true }, '');   // same URL, no navigation
        sentinel = true;
    } else if (!any && sentinel) {
        sentinel = false;                       // closed by tap/button: consume our entry
        ignore++;
        history.back();
    }
}

export function register({ isOpen, close, watch = [] }) {
    layers.push({ isOpen, close });
    const mo = new MutationObserver(sync);
    for (const node of watch) {
        mo.observe(node, { attributes: true, attributeFilter: ['class', 'hidden'], childList: true, subtree: true });
        node.addEventListener('focusin', sync);
        node.addEventListener('focusout', () => setTimeout(sync, 0));
    }
}

export function init() {
    window.addEventListener('popstate', () => {
        if (ignore) { ignore--; return; }
        if (!sentinel) return;                  // a real navigation: let it happen

        sentinel = false;                       // the user just consumed it
        layers.find((l) => l.isOpen())?.close();
        sync();                                 // another layer still open? push again
    });
}