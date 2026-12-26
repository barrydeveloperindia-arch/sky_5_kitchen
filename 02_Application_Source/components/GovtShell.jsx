import { useEffect, useState } from 'react';
import Logo from './Logo';
import { HOTEL_NAME_HI, HOTEL_NAME_EN, readTextSize, saveTextSize, applyTextSize, tabLabel } from '../lib/govtShell';

const dateFmt = { day: '2-digit', month: 'short', year: 'numeric' };

/** Slim top strip + identity row + breadcrumb (govt portal style). Styles: styles/govt.css. */
export function GovtHeader({ section = 'Operations Portal', page, onHome }) {
    const [size, setSize] = useState(() => readTextSize());
    useEffect(() => { applyTextSize(size); saveTextSize(size); }, [size]);
    const [today] = useState(() => new Date());

    const sizeBtn = (s, label, text) => (
        <button type="button" className="gv-size" aria-label={label} aria-pressed={size === s} onClick={() => setSize(s)}>{text}</button>
    );

    return (
        <div className="gv-header" data-testid="govt-header">
            <div className="gv-strip">
                <div className="gv-strip-l">
                    <a href="#main-content" className="gv-skip">Skip to main content</a>
                    <span className="gv-strip-owner">Hotel Sky 5 · {section}</span>
                </div>
                <div className="gv-strip-r" role="group" aria-label="Text size">
                    <span className="gv-strip-date">{today.toLocaleDateString('en-GB', dateFmt)}</span>
                    {sizeBtn('s', 'Smaller text', 'A-')}
                    {sizeBtn('m', 'Normal text', 'A')}
                    {sizeBtn('l', 'Larger text', 'A+')}
                </div>
            </div>
            <div className="gv-id">
                <div className="gv-brand">
                    <Logo size={44} noBorder />
                    <div className="gv-brand-text">
                        <span className="gv-hi" lang="hi">{HOTEL_NAME_HI}</span>
                        <span className="gv-en">{HOTEL_NAME_EN}</span>
                        <span className="gv-sub">{section} · Panchkula, Haryana</span>
                    </div>
                </div>
                {page !== undefined && (
                    <nav aria-label="Breadcrumb" className="gv-crumb">
                        {onHome ? <button type="button" className="gv-crumb-home" onClick={onHome}>Home</button> : <span>Home</span>}
                        <span aria-hidden="true" className="gv-crumb-sep">›</span>
                        <span aria-current="page" className="gv-crumb-page">{tabLabel(page)}</span>
                    </nav>
                )}
            </div>
        </div>
    );
}

export function GovtFooter() {
    return (
        <footer className="gv-footer" data-testid="govt-footer">
            <div className="gv-footer-main">
                <div>
                    <div className="gv-footer-title">Hotel Sky 5</div>
                    <div>Panchkula, Haryana · Content owned and managed by Hotel Sky 5.</div>
                </div>
                <div className="gv-footer-meta">Saved live to the hotel database · Best viewed in Chrome / Edge</div>
            </div>
            <div className="gv-footer-bottom">© {new Date().getFullYear()} Hotel Sky 5</div>
        </footer>
    );
}
