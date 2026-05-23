'use client';
import { useApp } from './AppContext';

/**
 * Component to select granular business overheads for a specific product.
 */
export function BusinessOHSection({ config, onChange }) {
  const { state } = useApp();
  const g = state.businessOverhead;

  if (!g.enabled) return null;

  const items = [
    { key: 'useMarketing', label: 'Marketing', val: g.marketing },
    { key: 'useWastage',   label: 'Wastage',   val: g.wastage },
    { key: 'usePlatform',  label: 'Platform',  val: g.platform },
    { key: 'useMisc',      label: 'Misc',      val: g.misc },
  ];

  return (
    <div className="card" style={{ 
      gridColumn: 'span 2', 
      marginTop: 24, 
      background: '#fffcf9', 
      border: '1.5px solid var(--gold-light)',
      boxShadow: 'none'
    }}>
      <div className="card-head" style={{ 
        padding: '12px 20px', 
        background: 'transparent', 
        borderBottomColor: 'var(--gold-light)' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 16 }}>📊</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Applied Operational Margins
          </span>
        </div>
        <label className="toggle-switch">
          <input 
            type="checkbox" 
            checked={!!config.useBusinessOverhead} 
            onChange={(e) => onChange('useBusinessOverhead', e.target.checked)} 
          />
          <span className="toggle-slider"></span>
        </label>
      </div>
      <div className={`card-body ${!config.useBusinessOverhead ? 'inactive' : ''}`} style={{ padding: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {items.map(item => (
            <label key={item.key} className={`check-item ${config[item.key] ? 'checked' : ''}`} style={{ 
              padding: '16px 12px',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center'
            }}>
              <input 
                type="checkbox" 
                checked={!!config[item.key]} 
                disabled={!config.useBusinessOverhead}
                onChange={(e) => onChange(item.key, e.target.checked)} 
                style={{ marginBottom: 8 }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: config[item.key] ? '#fff' : 'var(--text-muted)', textTransform: 'uppercase' }}>{item.label}</span>
                <span style={{ fontSize: 16, fontWeight: 800, color: config[item.key] ? '#fff' : 'var(--brand)' }}>{item.val}%</span>
              </div>
            </label>
          ))}
        </div>
        {config.useBusinessOverhead && (
          <div style={{ marginTop: 16, fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', fontStyle: 'italic' }}>
            Selective business overheads are added to the base cost before your final margin is applied.
          </div>
        )}
      </div>
    </div>
  );
}
