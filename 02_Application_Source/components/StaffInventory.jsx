import InventoryView from './InventoryView';
import { GovtHeader, GovtFooter } from './GovtShell';

// Standalone staff page (share link: /inventory). No access to the rest of the OPS Center.
function StaffInventory() {
    return (
        <div className="gv-page" style={{ minHeight: '100vh', background: '#f3f5f9', display: 'flex', flexDirection: 'column' }}>
            <GovtHeader section="Staff Stock Entry" />
            <header style={{ padding: '6px 20px 0', maxWidth: '1400px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
                <h1 style={{ margin: 0, color: '#0f2547', fontWeight: 700, fontSize: '1.35rem', fontFamily: '"Noto Sans", Inter, sans-serif' }}>Inventory</h1>
                <div style={{ color: '#4b5563', fontSize: '0.8rem', fontFamily: '"Noto Sans", Inter, sans-serif' }}>Hotel Sky 5 · Staff stock entry</div>
            </header>
            <main id="main-content" tabIndex={-1} style={{ padding: '16px', maxWidth: '1400px', width: '100%', margin: '0 auto', flex: 1, boxSizing: 'border-box', outline: 'none' }}>
                <InventoryView variant="staff" />
            </main>
            <GovtFooter />
        </div>
    );
}

export default StaffInventory;
