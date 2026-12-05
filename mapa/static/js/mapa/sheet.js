import { Actions } from './editor/action.js';

const MOBILE = window.matchMedia('(max-width: 700px)');
const PEEK_PX = 150;
const OPEN_RATIO = 0.6, OPEN_MAX_PX = 520;   // same as --sheet-height in the CSS
const THRESHOLD_PX = 8;
const PROJECT_MS = 180;                       // how far a fling "carries" the sheet

const root = document.documentElement;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const viewH = () => window.visualViewport?.height ?? window.innerHeight;
const heights = () => ({
    small: PEEK_PX,
    open: Math.min(viewH() * OPEN_RATIO, OPEN_MAX_PX),
    full: viewH(),
});

let el, banner;
let state = 'closed';
let drag = null;

function show(next) {
    state = next;
    const h = heights()[next];
    el.dataset.sheet = next;
    root.dataset.sheet = next;
    el.style.setProperty('--sheet-h', h + 'px');
    root.style.setProperty('--sheet-visible', h + 'px');
}

function onStart(e) {
    if (!MOBILE.matches || el.classList.contains('hidden') || e.touches.length !== 1) return;
    const t = e.touches[0];
    drag = {
        y0: t.clientY, yLast: t.clientY,
        h0: el.getBoundingClientRect().height,
        samples: [{ y: t.clientY, t: e.timeStamp }],
        target: e.target,
        fromGrabber: !!e.target.closest('.sheet-grabber'),
        mode: null,                         // 'sheet' | 'scroll'
    };
}

function onMove(e) {
    if (!drag) return;
    if (e.touches.length !== 1) { cancelDrag(); return; }   // second finger: leave it alone

    const y = e.touches[0].clientY;
    const dy = y - drag.y0;

    if (!drag.mode) {
        if (dy === 0) return;
        // inside the full sheet, scrolling the text wins, unless it is at the top and being pulled down
        const sheetGesture = state !== 'full' || drag.fromGrabber || (dy > 0 && banner.scrollTop <= 0);
        drag.mode = sheetGesture ? 'sheet' : 'scroll';
        if (sheetGesture) el.classList.add('dragging');
    }
    if (drag.mode !== 'sheet') return;

    e.preventDefault();                     // keeps the browser from scrolling / pulling to refresh
    drag.yLast = y;
    drag.samples.push({ y, t: e.timeStamp });
    if (drag.samples.length > 5) drag.samples.shift();

    el.style.setProperty('--sheet-h', clamp(drag.h0 - dy, 0, viewH()) + 'px');
}

function onEnd() {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (d.mode !== 'sheet') return;
    el.classList.remove('dragging');

    const dy = d.yLast - d.y0;

    // tap, not drag
    if (Math.abs(dy) < THRESHOLD_PX) {
        show(state);
        if (state === 'small' && !d.target.closest('button, a, input, textarea')) show('open');
        return;
    }

    // velocity (px/ms, positive = downward) from the last ~100 ms
    const last = d.samples[d.samples.length - 1];
    const first = d.samples.find((s) => last.t - s.t <= 100) ?? last;
    const v = last.t > first.t ? (last.y - first.y) / (last.t - first.t) : 0;

    const projected = clamp(d.h0 - dy, 0, viewH()) - v * PROJECT_MS;

    const hs = { closed: 0, ...heights() };
    const best = Object.keys(hs).reduce((a, b) =>
        Math.abs(hs[b] - projected) < Math.abs(hs[a] - projected) ? b : a);

    if (best === 'closed') Actions.closeBanner();   // the class observer below does the rest
    else show(best);
}

function cancelDrag() {
    if (!drag) return;
    const wasSheet = drag.mode === 'sheet';
    drag = null;
    if (wasSheet) { el.classList.remove('dragging'); show(state); }
}

export function init() {
    el = document.getElementById('screen-ui');
    banner = document.getElementById('banner');
    if (!el || !banner) return;

    const grabber = document.createElement('div');
    grabber.className = 'sheet-grabber';
    grabber.setAttribute('aria-hidden', 'true');
    el.prepend(grabber);

    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchmove', onMove, { passive: false });
    el.addEventListener('touchend', onEnd);
    el.addEventListener('touchcancel', cancelDrag);

    // openBanner/closeBanner only toggle `.hidden`; this keeps the sheet state in sync with it
    let wasHidden = el.classList.contains('hidden');
    new MutationObserver(() => {
        const hidden = el.classList.contains('hidden');
        if (hidden === wasHidden) return;
        wasHidden = hidden;

        if (hidden) {
            state = 'closed';
            el.dataset.sheet = 'closed';
            root.dataset.sheet = 'closed';
            root.style.setProperty('--sheet-visible', '0px');
        } else if (MOBILE.matches) {
            // opens at the default height without animating the height (only the slide)
            el.classList.add('no-h-anim');
            show('open');
            void el.offsetHeight;
            el.classList.remove('no-h-anim');
        }
    }).observe(el, { attributes: true, attributeFilter: ['class'] });

    const refit = () => {
        if (drag || el.classList.contains('hidden')) return;
        if (MOBILE.matches) show(state === 'closed' ? 'open' : state);
    };
    window.visualViewport?.addEventListener('resize', refit);
    MOBILE.addEventListener('change', () => {
        if (!MOBILE.matches) {
            el.style.removeProperty('--sheet-h');
            delete el.dataset.sheet;
            delete root.dataset.sheet;
            root.style.removeProperty('--sheet-visible');
        } else refit();
    });
}