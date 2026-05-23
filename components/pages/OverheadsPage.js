'use client';
import { useApp } from '../AppContext';
import { computeAll } from '../../lib/calculations';
import { fmt } from '../../lib/utils';

export default function OverheadsPage() {
  const { state, dispatch } = useApp();
  const computed = computeAll(state);
  const { OH } = computed;

  const updateWrapping = (key, field, value) => 
    dispatch({ type: 'UPDATE_OH_WRAPPING', key, field, value: parseFloat(value) || 0 });

  const updatePacking = (key, field, value) => 
    dispatch({ type: 'UPDATE_OH_PACKING_ITEM', key, field, value: parseFloat(value) || 0 });

  const updateLabour = (field, value) => 
    dispatch({ type: 'UPDATE_OH_LABOUR', field, value: parseFloat(value) || 0 });

  const updateBusinessOH = (key, value) => 
    dispatch({ type: 'UPDATE_BUSINESS_OVERHEAD', key, value: parseFloat(value) || 0 });

  const totalBusinessOH = Object.values(state.businessOverhead).reduce((a, b) => a + b, 0);

  return (
    <div>
      <div className="page-title">Business Overheads</div>
      <div className="page-desc">Manage hidden costs and business rates. These updates apply globally to all product calculations.</div>

      {/* ── Business Overhead % ── */}
      <div className={`card${!state.businessOverhead.enabled ? ' disabled-card' : ''}`} style={{ border: '1px solid var(--gold)', background: 'var(--brand-light)' }}>
        <div className="card-head" style={{ borderBottomColor: 'var(--gold-light)' }}>
          <span style={{ color: 'var(--brand)' }}>Operational Margins</span>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={state.businessOverhead.enabled} 
              onChange={(e) => updateBusinessOH('enabled', e.target.checked)} 
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="card-body">
          <div className="overhead-pct-grid">
            {[
              { key: 'marketing', label: 'Marketing', useKey: 'useMarketing' },
              { key: 'wastage',   label: 'Wastage',   useKey: 'useWastage' },
              { key: 'platform',  label: 'Platform Fees',  useKey: 'usePlatform' },
              { key: 'misc',      label: 'Misc / Buffer',      useKey: 'useMisc' },
            ].map(({ key, label, useKey }) => (
              <div key={key} className={`oh-pct-card ${!state.businessOverhead[useKey] ? 'inactive' : ''}`} style={{ border: '1px solid var(--brand-border)', background: '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{label}</div>
                  <input 
                    type="checkbox" 
                    checked={state.businessOverhead[useKey]} 
                    onChange={(e) => updateBusinessOH(useKey, e.target.checked)}
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input 
                    type="number" 
                    className="tin" 
                    disabled={!state.businessOverhead[useKey]}
                    style={{ textAlign: 'center', width: '100%', fontSize: 24, height: 48, fontWeight: 700, color: 'var(--brand)', fontFamily: 'Playfair Display, serif' }}
                    value={state.businessOverhead[key]} 
                    onChange={(e) => updateBusinessOH(key, e.target.value)}
                  />
                  <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--gold)' }}>%</span>
                </div>
              </div>
            ))}
          </div>
          <div className="oh-pct-total-bar" style={{ marginTop: 24, padding: '16px 20px', background: 'var(--brand)', color: 'var(--gold)', borderRadius: 12 }}>
            <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: 11 }}>Total Applied Business Overhead</span>
            <strong style={{ fontSize: 24, fontFamily: 'Playfair Display, serif' }}>{state.businessOverhead.enabled ? OH.biz_oh_pct.toFixed(1) : '0.0'}%</strong>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* ── Wrapping Materials ── */}
        <div className="card">
          <div className="card-head">Wrapping Materials</div>
          <div className="card-body" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr><th>Material</th><th className="r">Unit Price</th></tr>
              </thead>
              <tbody>
                {[
                  { key: 'wpaper_prem', name: 'Premium Wrap Paper' },
                  { key: 'wpaper_std',  name: 'Standard Wrap Paper' },
                  { key: 'thermacol',   name: 'Thermacol Support' },
                  { key: 'wtape',       name: 'Adhesive Tape' },
                  { key: 'wwire',       name: 'Floral Wire' },
                  { key: 'wribbon',     name: 'Satin Ribbon' },
                  { key: 'wnet',        name: 'Decorative Net' },
                ].map(({ key, name }) => (
                  <tr key={key}>
                    <td style={{ fontSize: 13 }}>{name}</td>
                    <td className="acc">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
                        <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>{state.oh_wrapping[key].pack}/{state.oh_wrapping[key].qty}</div>
                        <input className="tin" type="number" value={state.oh_wrapping[key].pack} onChange={(e) => updateWrapping(key, 'pack', e.target.value)} style={{ width: 60 }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Packing Costs ── */}
        <div className="card">
          <div className="card-head">Shipping & Logistics</div>
          <div className="card-body" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr><th>Item</th><th className="r">Unit Cost</th></tr>
              </thead>
              <tbody>
                {[
                  { key: 'box_bq_small', name: 'Bouquet Box (S)', single: true },
                  { key: 'box_bq_med',   name: 'Bouquet Box (M)',   single: true },
                  { key: 'box_letter',   name: 'Letter Parcel Box', single: true },
                  { key: 'box_candle',   name: 'Candle Box (S)',  single: true },
                  { key: 'label',   name: 'Address Label', ohKey: 'label' },
                  { key: 'amz',     name: 'Branded Tape', ohKey: 'amz' },
                  { key: 'bubble',  name: 'Bubble Protection', ohKey: 'bubble' },
                ].map(({ key, name, single }) => (
                  <tr key={key}>
                    <td style={{ fontSize: 13 }}>{name}</td>
                    <td className="acc">
                      <input 
                        className="tin" 
                        type="number" 
                        value={single ? state.oh_packing[key] : state.oh_packing[key].pack} 
                        onChange={(e) => updatePacking(key, single ? null : 'pack', e.target.value)} 
                        style={{ width: 70 }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Labour & Logistics ── */}
      <div className="card" style={{ borderLeft: '4px solid var(--gold)' }}>
        <div className="card-head">Workforce & Monthly Logistics</div>
        <div className="card-body">
          <div className="grid-3">
            <div className="field">
              <label>Artist Hourly Rate</label>
              <input type="number" value={state.oh_labour.rate} onChange={(e) => updateLabour('rate', e.target.value)} />
            </div>
            <div className="field">
              <label>Monthly Travel Budget</label>
              <input type="number" value={state.oh_labour.travelMonthly} onChange={(e) => updateLabour('travelMonthly', e.target.value)} />
            </div>
            <div className="field">
              <label>Estimated Sales / Month</label>
              <input type="number" value={state.oh_labour.travelUnits} onChange={(e) => updateLabour('travelUnits', e.target.value)} />
            </div>
          </div>
          <div className="result-bar" style={{ marginTop: 24, gridTemplateColumns: '1fr 1fr' }}>
            <div className="rc" style={{ borderRight: '1px solid var(--border-light)' }}>
              <div className="rl">Labour Cost Base</div>
              <div className="rv">{fmt(state.oh_labour.rate)}<span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-muted)' }}>/hr</span></div>
            </div>
            <div className="rc dark">
              <div className="rl">Applied Travel / Unit</div>
              <div className="rv">{fmt(OH.travel_per_unit)}</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
