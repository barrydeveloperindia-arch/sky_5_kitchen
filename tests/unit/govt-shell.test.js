import { describe, it, expect } from 'vitest';
import { readTextSize, saveTextSize, nextTextSizes, tabLabel, HOTEL_NAME_HI, HOTEL_NAME_EN } from '../../02_Application_Source/lib/govtShell';

const memStore = () => { const m = new Map(); return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; };

describe('govt-style shell (26-12-2026)', () => {
    it('text size: default normal, remembers s / m / l, ignores bad values and blocked storage', () => {
        const s = memStore();
        expect(readTextSize(s)).toBe('m');
        saveTextSize('l', s);
        expect(readTextSize(s)).toBe('l');
        s.setItem('sky5.textSize', 'huge');
        expect(readTextSize(s)).toBe('m');
        const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
        expect(readTextSize(blocked)).toBe('m');
        expect(() => saveTextSize('s', blocked)).not.toThrow();
    });
    it('the three text sizes map to page font sizes', () => {
        expect(nextTextSizes).toEqual({ s: '93.75%', m: '100%', l: '112.5%' });
    });
    it('breadcrumb label for every OPS tab', () => {
        expect(tabLabel('Today')).toBe('Today');
        expect(tabLabel('Checkouts')).toBe('Room Checkouts');
        expect(tabLabel('Menu Config')).toBe('Menu Config');
        expect(tabLabel(undefined)).toBe('Operations');
    });
    it('hotel name in Hindi and English', () => {
        expect(HOTEL_NAME_HI).toBe('होटल स्काई 5');
        expect(HOTEL_NAME_EN).toBe('HOTEL SKY 5');
    });
});
