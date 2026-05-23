'use client';
import { useApp } from '../AppContext';
import { computeAll, calcLetterProduct } from '../../lib/calculations';
import { fmt } from '../../lib/utils';
import { PackagingLabourSection } from '../PackagingLabourSection';
import { ProfitSummary } from '../ProfitSummary';
import { BusinessOHSection } from '../BusinessOHSection';
import { MarginInput } from '../MarginInput';

export default function LetterPage() {
  const { state, dispatch } = useApp();
  const computed = computeAll(state);
  const { OH } = computed;
  const pricing = calcLetterProduct(state, computed);

  const updateField = (field, value) => 
    dispatch({ type: 'UPDATE_PRODUCT_PAGE', page: 'letter', field, value });

  const handleReset = () => {
    if (confirm('Are you sure you want to reset this section? All current letter settings will be cleared.')) {
      dispatch({ type: 'RESET_PAGE', page: 'letter' });
    }
  };

  return (
    <div>
      <div className="page-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
        <div>
          <div className="page-title">Scribe Letters</div>
          <div className="page-desc">Enter the cost of every material used per letter. Packaging, labour & travel are pulled from Overheads automatically.</div>
        </div>
        <button className="btn btn-ghost" onClick={handleReset} title="Reset Section">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          Reset Studio
        </button>
      </div>

      <div className="card">
        <div className="card-head">Material Cost</div>
        <div className="card-body">
          <div className="grid-3">
            <div className="field">
              <label>Handmade Sheet (₹)</label>
              <input type="number" step="0.5" value={state.letter.sheet} onChange={(e) => updateField('sheet', parseFloat(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Wooden Stick (₹)</label>
              <input type="number" step="0.5" value={state.letter.wood} onChange={(e) => updateField('wood', parseFloat(e.target.value) || 0)} />
            </div>
            <div className="field">
              <label>Embroidery Thread (₹)</label>
              <input type="number" step="0.5" value={state.letter.thread} onChange={(e) => updateField('thread', parseFloat(e.target.value) || 0)} />
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Packaging & Labour</div>
        <div className="card-body">
          <PackagingLabourSection 
            prefix="lt"
            config={state.letter}
            OH={OH}
            onChange={(field, val) => updateField(field, val)}
            boxes={[{ value: 'none', label: 'No Box' }, { value: 'letter', label: 'Letter Packing Box' }]}
            note="Box rates, packing add-ons, labour rate and travel cost per unit are all set in the Overheads section. Costs below are applied automatically."
          />
        </div>
      </div>

      <div className="card">
        <div className="card-head">Pricing & Strategy</div>
        <div className="card-body">
          <div className="grid-2" style={{ marginBottom: 32 }}>
            <MarginInput 
              value={state.letter.margin} 
              onChange={(val) => updateField('margin', val)} 
              bizOHPct={pricing.bizOHPct}
            />
            <BusinessOHSection 
              config={state.letter}
              onChange={(field, val) => updateField(field, val)}
            />
          </div>

          <div className="cost-summary">
            <div className="cs-row"><span>Material</span><span>{fmt(pricing.mat)}</span></div>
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
