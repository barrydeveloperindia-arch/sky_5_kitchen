// Government-portal style shell for the OPS Center and staff pages (26-12-2026, Gaurav: "govt app jaisa").
// Patterns from UX4G (NeGD / MeitY) and GIGW 3.0: skip link, text-size control, owner identity in header
// and footer, breadcrumb, navy + saffron. Hotel Sky 5 is a private business: no National Emblem / GoI marks.

export const HOTEL_NAME_HI = 'होटल स्काई 5';
export const HOTEL_NAME_EN = 'HOTEL SKY 5';

const KEY = 'sky5.textSize';
const store = () => (typeof window !== 'undefined' ? window.localStorage : null);

/** Page font size for each text-size button. */
export const nextTextSizes = { s: '93.75%', m: '100%', l: '112.5%' };

export function readTextSize(storage = store()) {
    try {
        const v = storage?.getItem(KEY);
        return v === 's' || v === 'm' || v === 'l' ? v : 'm';
    } catch { return 'm'; }
}

export function saveTextSize(size, storage = store()) {
    try { storage?.setItem(KEY, size); } catch { /* storage blocked: size still applies for this visit */ }
}

/** Puts the size on <html> so every rem-based size follows. */
export function applyTextSize(size) {
    if (typeof document === 'undefined') return;
    document.documentElement.style.fontSize = nextTextSizes[size] || '100%';
    document.documentElement.setAttribute('data-text-size', size);
}

const TAB_LABELS = { Checkouts: 'Room Checkouts' };

/** Breadcrumb name for an OPS Center tab. */
export function tabLabel(tab) {
    if (!tab) return 'Operations';
    return TAB_LABELS[tab] || tab;
}
