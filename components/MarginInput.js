'use client';

export function MarginInput({ value, onChange, bizOHPct = 0 }) {
  return (
    <div className="field" style={{ 
      gridColumn: 'span 2', 
      padding: '24px', 
      background: '#fff', 
      border: '1.5px solid var(--border)', 
      borderRadius: 'var(--radius-sm)',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: '32px',
      marginBottom: '16px'
    }}>
      <div style={{ flex: 1 }}>
        <label style={{ display: 'block', marginBottom: 12, color: 'var(--brand)', fontSize: 13 }}>
          Profit Margin Goal (%)
        </label>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input 
            type="number" 
            value={value} 
            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
            style={{ 
              height: '60px', 
              fontSize: '28px', 
              fontWeight: 700, 
              color: 'var(--brand)', 
              fontFamily: 'Playfair Display, serif',
              paddingRight: '40px',
              width: '100%'
            }}
          />
          <span style={{ 
            position: 'absolute', 
            right: '20px', 
            fontSize: '24px', 
            fontWeight: 700, 
            color: 'var(--gold)' 
          }}>%</span>
        </div>
      </div>

      <div style={{ 
        width: '1px', 
        height: '60px', 
        background: 'var(--border-light)' 
      }} />

      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Effective Multiplier
          </span>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>
            {(1 + value / 100).toFixed(2)}x
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>
            Added to base cost after {bizOHPct.toFixed(1)}% operational overhead.
          </div>
        </div>
      </div>
    </div>
  );
}
