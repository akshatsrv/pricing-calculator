'use client';
import { useApp } from '../AppContext';
import { computeAll, calcCandleProduct } from '../../lib/calculations';
import { fmt } from '../../lib/utils';
import { PackagingLabourSection } from '../PackagingLabourSection';
import { ProfitSummary } from '../ProfitSummary';
import { BusinessOHSection } from '../BusinessOHSection';
import { MarginInput } from '../MarginInput';
import { showToast } from '../Toast';

export default function CandlesPage() {
  const { state, dispatch, refresh } = useApp();
  const computed = computeAll(state);
  const { OH, dep } = computed;
  const pricing = calcCandleProduct(state, computed);

  const updateField = (field, value) => 
    dispatch({ type: 'UPDATE_PRODUCT_PAGE', page: 'candle', field, value });

  const handleReset = () => {
    if (confirm('Are you sure you want to reset this section? All current candle settings will be cleared.')) {
      dispatch({ type: 'RESET_PAGE', page: 'candle' });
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
          <div className="page-title">Candle Studio</div>
          <div className="page-desc">All hidden costs (packaging, labour, travel) are included before margin.</div>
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
        <div className="card-head">Material Cost</div>
        <div className="card-body">
          <div className="grid-3">
            <div className="field">
              <label>Wax (₹)</label>
              <input type="number" value={state.candle.wax} onChange={(e) => updateField('wax', parseFloat(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Wick (₹)</label>
              <input type="number" value={state.candle.wick} onChange={(e) => updateField('wick', parseFloat(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Fragrance (₹)</label>
              <input type="number" value={state.candle.frag} onChange={(e) => updateField('frag', parseFloat(e.target.value) || 0)} />
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Machine Cost (Depreciation)</div>
        <div className="card-body">
          <div className="grid-3">
            <div className="field">
              <label>Depreciation / yr (₹)</label>
              <input type="number" value={dep.candle.toFixed(2)} readOnly />
            </div>
            <div className="field">
              <label>Units / Year</label>
              <input type="number" value={state.candle.units} onChange={(e) => updateField('units', parseFloat(e.target.value) || 1)} />
            </div>
            <div className="field">
              <label>Cost / Unit (₹)</label>
              <input type="number" value={pricing.mach.toFixed(4)} readOnly />
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Packaging & Labour</div>
        <div className="card-body">
          <PackagingLabourSection 
            prefix="c"
            config={state.candle}
            OH={OH}
            onChange={(field, val) => updateField(field, val)}
            boxes={[{ value: 'none', label: 'No Box' }, { value: 'candle', label: 'Candle Small Box' }]}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-head">Pricing & Strategy</div>
        <div className="card-body">
          <div className="grid-2" style={{ marginBottom: 32 }}>
            <MarginInput 
              value={state.candle.margin} 
              onChange={(val) => updateField('margin', val)} 
              bizOHPct={pricing.bizOHPct}
            />
            <BusinessOHSection 
              config={state.candle}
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
