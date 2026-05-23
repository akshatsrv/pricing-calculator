'use client';
import { useApp } from '../AppContext';
import { computeAll, calcFlowerProduct } from '../../lib/calculations';
import { fmt } from '../../lib/utils';
import { PackagingLabourSection } from '../PackagingLabourSection';
import { ProfitSummary } from '../ProfitSummary';
import { BusinessOHSection } from '../BusinessOHSection';
import { MarginInput } from '../MarginInput';
import { showToast } from '../Toast';

export default function FlowersPage() {
  const { state, dispatch, refresh } = useApp();
  const computed = computeAll(state);
  const { FC, OH } = computed;
  const pricing = calcFlowerProduct(state, computed);

  const updateField = (field, value) => 
    dispatch({ type: 'UPDATE_PRODUCT_PAGE', page: 'flower', field, value });

  const handleReset = () => {
    if (confirm('Are you sure you want to reset this section? All current flower settings will be cleared.')) {
      dispatch({ type: 'RESET_PAGE', page: 'flower' });
    }
  };

  const handleRefresh = async () => {
    const ok = await refresh();
    if (ok) showToast('✓ Data synced from cloud');
    else showToast('⚠ Refresh failed', 'error');
  };

  return (
    <div>
      <div className="page-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
        <div>
          <div className="page-title">Floral Units</div>
          <div className="page-desc">Costs auto-calculated from Base Prices.</div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost" onClick={handleRefresh} title="Refresh Data">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38"/>
            </svg>
            Refresh
          </button>
          <button className="btn btn-ghost" onClick={handleReset} title="Reset Section">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}>
              <path d="M23 4v6h-6"/>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
            Reset Studio
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Pipe Cleaner Flowers</div>
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Flower</th>
                <th className="r">Pipes</th>
                <th className="r">Pipe Cost</th>
                <th className="r">Fixed Costs*</th>
                <th className="r">Total / Flower</th>
              </tr>
            </thead>
            <tbody>
              {state.pipeFlowers.map((f) => {
                const pcCost = f.pipes * computed.pcUnit;
                const fixed = state.pipeFixed.wire + state.pipeFixed.glue + state.pipeFixed.tape + state.pipeFixed.fevi;
                return (
                  <tr key={f.id}>
                    <td>{f.name}</td>
                    <td className="r">{f.pipes}</td>
                    <td className="r">{fmt(pcCost)}</td>
                    <td className="r">{fmt(fixed + f.pollan)}</td>
                    <td className="acc">{fmt(FC[f.id])}</td>
                  </tr>
                );
              })}
              <tr>
                <td>Ribbon Flower</td>
                <td className="r">—</td>
                <td className="r">—</td>
                <td className="r">—</td>
                <td className="acc">{fmt(FC.ribbon)}</td>
              </tr>
            </tbody>
          </table>
          <p className="note" style={{ padding: '8px 14px' }}>*Fixed costs include Wire, Glue, Tape, Fevicol and Pollan.</p>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Flower Selection & Machine</div>
        <div className="card-body">
          <div className="grid-2">
            <div className="field">
              <label>Flower Type</label>
              <select value={state.flower.typeId} onChange={(e) => updateField('typeId', e.target.value)}>
                {state.pipeFlowers.map(f => (
                  <option key={f.id} value={f.id}>{f.name} — {fmt(FC[f.id])}</option>
                ))}
                <option value="ribbon">Ribbon Flower — {fmt(FC.ribbon)}</option>
              </select>
            </div>
            <div className="field">
              <label>Machine Cost / Unit (₹)</label>
              <input type="number" step="0.01" value={state.flower.machCost} onChange={(e) => updateField('machCost', parseFloat(e.target.value) || 0)} />
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Packaging & Labour</div>
        <div className="card-body">
          <PackagingLabourSection 
            prefix="fl"
            config={state.flower}
            OH={OH}
            onChange={(field, val) => updateField(field, val)}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-head">Pricing & Strategy</div>
        <div className="card-body">
          <div className="grid-2" style={{ marginBottom: 32 }}>
            <MarginInput 
              value={state.flower.margin} 
              onChange={(val) => updateField('margin', val)} 
              bizOHPct={pricing.bizOHPct}
            />
            <BusinessOHSection 
              config={state.flower}
              onChange={(field, val) => updateField(field, val)}
            />
          </div>

          <div className="cost-summary">
            <div className="cs-row"><span>Material</span><span>{fmt(pricing.mat)}</span></div>
            <div className="cs-row"><span>Machine</span><span>{fmt(pricing.mach)}</span></div>
            <div className="cs-row"><span>Packaging</span><span>{fmt(pricing.pack)}</span></div>
            <div className="cs-row"><span>Labour</span><span>{fmt(pricing.labour)}</span></div>
            <div className="cs-row"><span>Travel / Unit</span><span>{fmt(pricing.travel)}</span></div>
            <div className="cs-row cs-base" style={{ borderTop: '1px solid #eee', marginTop: 4, paddingTop: 4 }}>
              <strong>Base Cost</strong><strong>{fmt(pricing.base)}</strong>
            </div>
            <div className="cs-row" style={{ color: '#666' }}>
              <span>Business Overhead ({pricing.bizOHPct.toFixed(1)}%)</span><span>{fmt(pricing.ohAmt)}</span>
            </div>
            <div className="cs-row cs-total" style={{ borderTop: '2px solid #333', marginTop: 4, paddingTop: 4 }}>
              <span>Total Effective Cost</span><span>{fmt(pricing.total)}</span>
            </div>
          </div>

          <div className="result-bar c2">
            <div className="rc"><div className="rl">Effective Cost</div><div className="rv">{fmt(pricing.total)}</div></div>
            <div className="rc dark"><div className="rl">Selling Price</div><div className="rv">{fmt(pricing.sell)}</div></div>
          </div>

          <ProfitSummary totalCost={pricing.total} sellingPrice={pricing.sell} />
        </div>
      </div>
    </div>
  );
}
