'use client';
import { fmt } from '../lib/utils';

/**
 * Shared packaging & labour section used by Flower, Candle, Vase, Crochet, Letter pages.
 */
export function PackagingLabourSection({ prefix, config, OH, onChange, boxes, note }) {
  const boxOptions = boxes || [
    { value: 'none', label: 'No Box' },
    { value: 'candle', label: 'Candle Box' },
    { value: 'small', label: 'Small Box' },
    { value: 'med', label: 'Medium Box' },
    { value: 'letter', label: 'Letter Box' },
  ];

  const boxKey = config.box === 'none' ? 'none' : config.box;

  return (
    <div className="packaging-section">
      {note && (
        <div className="oh-ref-note" style={{ marginBottom: 20 }}>
          <span>ℹ️</span>
          <div>{note}</div>
        </div>
      )}

      <div className="sub-label" style={{ marginBottom: 12 }}>Packaging Box</div>
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="field">
          <select value={config.box} onChange={(e) => onChange('box', e.target.value)}>
            {boxOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <input type="text" value={fmt(OH[`box_${boxKey}`] || 0)} readOnly />
        </div>
      </div>

      <div className="sub-label" style={{ marginBottom: 12 }}>Packing Add-ons</div>
      <div className="check-grid" style={{ marginBottom: 24 }}>
        {[
          { key: 'useLabel',    label: 'Address Label', ohKey: 'label' },
          { key: 'useAmzTape',  label: 'Amazon Tape',   ohKey: 'amz' },
          { key: 'useFragTape', label: 'Fragile Tape',  ohKey: 'frag' },
          { key: 'useBubble',   label: 'Bubble Wrap',   ohKey: 'bubble' },
        ].map(item => (
          <label key={item.key} className={`check-item ${config[item.key] ? 'checked' : ''}`}>
            <input 
              type="checkbox" 
              checked={!!config[item.key]} 
              onChange={(e) => onChange(item.key, e.target.checked)} 
            />
            <span className="check-label">
              {item.label}
              <span className="check-cost">{fmt(OH[item.ohKey])}</span>
            </span>
          </label>
        ))}
      </div>

      <div className="sub-label" style={{ marginBottom: 12 }}>Branding & Promotional</div>
      <div className="check-grid" style={{ marginBottom: 24 }}>
        {[
          { key: 'useTag',      label: 'Brand Tag',      ohKey: 'tag' },
          { key: 'useSticker',  label: 'Seal Sticker',   ohKey: 'sticker' },
          { key: 'usePamphlet', label: 'Pamphlet',       ohKey: 'pamphlet' },
          { key: 'useCard',     label: 'Greeting Card',  ohKey: 'card' },
        ].map(item => (
          <label key={item.key} className={`check-item ${config[item.key] ? 'checked' : ''}`}>
            <input 
              type="checkbox" 
              checked={!!config[item.key]} 
              onChange={(e) => onChange(item.key, e.target.checked)} 
            />
            <span className="check-label">
              {item.label}
              <span className="check-cost">{fmt(OH[item.ohKey])}</span>
            </span>
          </label>
        ))}
      </div>

      <div className="sub-label" style={{ marginBottom: 16 }}>Labour & Logistics</div>
      <div className="grid-2">
        <div className="field">
          <label>Labour Time Spent (Hrs)</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input 
              type="number" 
              step="0.1" 
              min="0"
              value={config.labourHrs} 
              onChange={(e) => onChange('labourHrs', parseFloat(e.target.value) || 0)} 
              style={{ paddingRight: '44px', width: '100%' }}
            />
            <span style={{ position: 'absolute', right: '14px', fontSize: '11px', fontWeight: 700, color: 'var(--text-faint)' }}>HRS</span>
          </div>
        </div>
        <div className="field">
          <label>Travel Allocation</label>
          <input type="text" value={fmt(OH.travel_per_unit || 0)} readOnly />
        </div>
      </div>
    </div>
  );
}
