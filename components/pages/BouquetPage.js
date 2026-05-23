'use client';
import { useState } from 'react';
import { useApp } from '../AppContext';
import { computeAll, calcBouquetProduct } from '../../lib/calculations';
import { fmt, generateWhatsAppQuote } from '../../lib/utils';
import { PackagingLabourSection } from '../PackagingLabourSection';
import { ProfitSummary } from '../ProfitSummary';
import { BusinessOHSection } from '../BusinessOHSection';
import { MarginInput } from '../MarginInput';
import { Modal } from '../Modal';
import { showToast } from '../Toast';

export default function BouquetPage() {
  const { state, dispatch, refresh } = useApp();
  const computed = computeAll(state);
  const { FC, OH } = computed;
  const pricing = calcBouquetProduct(state, computed);
  
  const [showQuote, setShowQuote] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);

  const updateField = (field, value) => 
    dispatch({ type: 'UPDATE_PRODUCT_PAGE', page: 'bouquet', field, value });

  const handleReset = () => {
    if (confirm('Are you sure you want to reset this section? All current bouquet settings will be cleared.')) {
      dispatch({ type: 'RESET_PAGE', page: 'bouquet' });
    }
  };

  const handleRefresh = async () => {
    const ok = await refresh();
    if (ok) showToast('✓ Data synced from cloud');
    else showToast('⚠ Refresh failed', 'error');
  };

  const addPipeRow = () => dispatch({ type: 'ADD_BQ_PIPE_ROW' });
  const removePipeRow = (id) => dispatch({ type: 'REMOVE_BQ_PIPE_ROW', id });
  const updatePipeRow = (id, field, value) => dispatch({ type: 'UPDATE_BQ_PIPE_ROW', id, field, value });

  const addRibbonRow = () => dispatch({ type: 'ADD_BQ_RIBBON_ROW' });
  const removeRibbonRow = (id) => dispatch({ type: 'REMOVE_BQ_RIBBON_ROW', id });
  const updateRibbonRow = (id, value) => dispatch({ type: 'UPDATE_BQ_RIBBON_ROW', id, value });

  const saveTemplate = () => {
    if (!state.bouquet.name) {
      showToast('Please enter a bouquet name first', 'error');
      return;
    }
    dispatch({ type: 'SAVE_BOUQUET_TEMPLATE', payload: state.bouquet });
    showToast('Bouquet template saved');
  };

  const loadTemplate = (id) => {
    dispatch({ type: 'LOAD_BOUQUET_TEMPLATE', id });
    setShowTemplates(false);
    showToast('Template loaded');
  };

  const deleteTemplate = (id) => {
    dispatch({ type: 'DELETE_BOUQUET_TEMPLATE', id });
  };

  const copyQuote = () => {
    const product = {
      name: state.bouquet.name || 'Custom Bouquet',
      category: 'Bouquet',
      sellingPrice: pricing.sell,
      includes: [
        ...state.bouquet.pipeRows.map(r => `${r.qty}x ${state.pipeFlowers.find(f => f.id === r.flowerId)?.name || 'Flower'}`),
        ...state.bouquet.ribbonRows.map(r => `${r.qty}x Ribbon Flower`),
        state.bouquet.paper !== 'none' ? `Wrapping: ${state.bouquet.paper}` : null
      ].filter(Boolean)
    };
    const text = generateWhatsAppQuote(product);
    navigator.clipboard.writeText(text);
    showToast('Quote copied to clipboard');
  };

  return (
    <div>
      <div className="page-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
        <div>
          <div className="page-title">Bouquet Designer</div>
          <div className="page-desc">Flower costs pulled live from Base Prices. All wrapping, packaging, labour & travel included before margin.</div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost" onClick={handleRefresh} title="Refresh Data">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38"/></svg>
            Refresh
          </button>
          <button className="btn btn-ghost" onClick={handleReset} title="Reset Section">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            Reset Studio
          </button>
        </div>
      </div>

      <div className="template-actions">
        <button className="btn btn-primary" onClick={saveTemplate}>💾 Save Bouquet</button>
        <button className="btn btn-secondary" onClick={() => setShowTemplates(true)}>📂 Load Saved ({state.bouquetTemplates.length})</button>
      </div>

      <div className="card">
        <div className="card-head">Bouquet Info</div>
        <div className="card-body">
          <div className="field">
            <label>Bouquet Name</label>
            <input 
              type="text" 
              placeholder="e.g. Mini Rose Bouquet" 
              value={state.bouquet.name} 
              onChange={(e) => updateField('name', e.target.value)} 
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Flower Mix</div>
        <div className="card-body" style={{ padding: 14 }}>
          <div className="bq-section">
            <div className="bq-section-head">
              <span className="bq-section-title">🌸 Pipe Cleaner Flowers</span>
              <button className="btn-add" onClick={addPipeRow}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add Unit
              </button>
            </div>
            {state.bouquet.pipeRows.length === 0 ? (
              <div className="bq-empty">No flowers added — click + Add above</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th className="r">Cost / Flower</th>
                    <th className="r">Qty</th>
                    <th className="r">Subtotal</th>
                    <th style={{ width: 36 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {state.bouquet.pipeRows.map(row => {
                    const cost = FC[row.flowerId] || 0;
                    return (
                      <tr key={row.id}>
                        <td>
                          <select className="bq-type-sel" value={row.flowerId} onChange={(e) => updatePipeRow(row.id, 'flowerId', e.target.value)}>
                            {state.pipeFlowers.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                          </select>
                        </td>
                        <td className="acc">{fmt(cost)}</td>
                        <td className="r">
                          <input className="qty-in" type="number" min="0" value={row.qty} onChange={(e) => updatePipeRow(row.id, 'qty', parseInt(e.target.value) || 0)} />
                        </td>
                        <td className="acc">{fmt(cost * row.qty)}</td>
                        <td style={{ textAlign: 'right', paddingRight: 8 }}>
                          <button className="btn-rm" onClick={() => removePipeRow(row.id)}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div className="bq-section">
            <div className="bq-section-head">
              <span className="bq-section-title">🎀 Ribbon Flowers</span>
              <button className="btn-add" onClick={addRibbonRow}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add Ribbon
              </button>
            </div>
            {state.bouquet.ribbonRows.length === 0 ? (
              <div className="bq-empty">No ribbon flowers added — click + Add above</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th className="r">Cost / Flower</th>
                    <th className="r">Qty</th>
                    <th className="r">Subtotal</th>
                    <th style={{ width: 36 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {state.bouquet.ribbonRows.map(row => {
                    const cost = FC.ribbon || 0;
                    return (
                      <tr key={row.id}>
                        <td>Ribbon Flower</td>
                        <td className="acc">{fmt(cost)}</td>
                        <td className="r">
                          <input className="qty-in" type="number" min="0" value={row.qty} onChange={(e) => updateRibbonRow(row.id, parseInt(e.target.value) || 0)} />
                        </td>
                        <td className="acc">{fmt(cost * row.qty)}</td>
                        <td style={{ textAlign: 'right', paddingRight: 8 }}>
                          <button className="btn-rm" onClick={() => removeRibbonRow(row.id)}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px 4px 2px', fontWeight: 600, fontSize: 13 }}>
            Flower Cost Total: <span style={{ color: '#c94a1a', marginLeft: 10 }}>{fmt(pricing.flowerTotal)}</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Wrapping</div>
        <div className="card-body">
          <div className="sub-label">Wrapping Paper</div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 14 }}>
            <div className="field" style={{ maxWidth: 240, margin: 0 }}>
              <select value={state.bouquet.paper} onChange={(e) => updateField('paper', e.target.value)}>
                <option value="none">No Wrapping Paper</option>
                <option value="premium">Premium (₹350 / 20 sheets)</option>
                <option value="standard">Standard (₹200 / 20 sheets)</option>
              </select>
            </div>
            {state.bouquet.paper !== 'none' && (
              <div className="field" style={{ maxWidth: 100, margin: 0 }}>
                <label style={{ fontSize: 10 }}>No. of Sheets</label>
                <input 
                  type="number" 
                  min="1" 
                  value={state.bouquet.paperSheets} 
                  onChange={(e) => updateField('paperSheets', parseInt(e.target.value) || 1)} 
                />
              </div>
            )}
          </div>
          <div className="sub-label">Wrapping Extras</div>
          <div className="check-grid">
            {[
              { field: 'useThermacol', label: 'Thermacol Sheet', cost: OH.thermacol },
              { field: 'useWTape',     label: 'Wrapping Tape',   cost: OH.wtape },
              { field: 'useWWire',     label: 'Wrapping Wire (×2)', cost: OH.wwire },
              { field: 'useWRibbon',   label: 'Wrapping Ribbon', cost: OH.wribbon },
              { field: 'useWNet',      label: 'Wrapping Net',    cost: OH.wnet },
            ].map(({ field, label, cost }) => (
              <label key={field} className={`check-item${state.bouquet[field] ? ' checked' : ''}`}>
                <input type="checkbox" checked={!!state.bouquet[field]} onChange={(e) => updateField(field, e.target.checked)} />
                <span className="check-label">{label} <span className="check-cost">{fmt(cost)}</span></span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">Packaging & Labour</div>
        <div className="card-body">
          <PackagingLabourSection 
            prefix="bq"
            config={state.bouquet}
            OH={OH}
            onChange={(field, val) => updateField(field, val)}
            boxes={[
              { value: 'none', label: 'No Box' },
              { value: 'small', label: 'Bouquet Small Box (1 flower)' },
              { value: 'med', label: 'Bouquet Med Box (3–5 flowers)' }
            ]}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-head">Pricing & Strategy</div>
        <div className="card-body">
          <div className="grid-2" style={{ marginBottom: 32 }}>
            <MarginInput 
              value={state.bouquet.margin} 
              onChange={(val) => updateField('margin', val)} 
              bizOHPct={pricing.bizOHPct}
            />
            <BusinessOHSection 
              config={state.bouquet}
              onChange={(field, val) => updateField(field, val)}
            />
          </div>

          <div className="cost-summary">
            <div className="cs-row"><span>Material Cost</span><span>{fmt(pricing.flowerTotal + pricing.wrap)}</span></div>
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

          <div className="result-bar c3">
            <div className="rc"><div className="rl">Effective Cost</div><div className="rv">{fmt(pricing.total)}</div></div>
            <div className="rc"><div className="rl">Margin Amount</div><div className="rv">{fmt(pricing.mamt)}</div></div>
            <div className="rc dark"><div className="rl">Selling Price</div><div className="rv">{fmt(pricing.sell)}</div></div>
          </div>

          <ProfitSummary totalCost={pricing.total} sellingPrice={pricing.sell} />
          
          <div style={{ marginTop: 20 }}>
            <button className="btn btn-success" style={{ width: '100%' }} onClick={() => setShowQuote(true)}>📄 Generate Quote</button>
          </div>
        </div>
      </div>

      {showQuote && (
        <Modal title="Customer Quote" onClose={() => setShowQuote(false)} footer={
          <>
            <button className="btn btn-ghost" onClick={() => setShowQuote(false)}>Close</button>
            <button className="btn btn-primary" onClick={copyQuote}>Copy for WhatsApp</button>
          </>
        }>
          <div className="quote-card">
            <div className="quote-brand">Crafts Woman Alley</div>
            <div><strong>Product:</strong> {state.bouquet.name || 'Custom Bouquet'}</div>
            <div className="quote-divider" />
            <div><strong>Includes:</strong></div>
            {[
              ...state.bouquet.pipeRows.map(r => `• ${r.qty}x ${state.pipeFlowers.find(f => f.id === r.flowerId)?.name || 'Flower'}`),
              ...state.bouquet.ribbonRows.map(r => `• ${r.qty}x Ribbon Flower`),
              state.bouquet.paper !== 'none' ? `• Wrapping: ${state.bouquet.paper}` : null
            ].filter(Boolean).map((line, i) => <div key={i}>{line}</div>)}
            <div className="quote-divider" />
            <div style={{ fontSize: 18, fontWeight: 700 }}>Price: {fmt(pricing.sell)}</div>
          </div>
        </Modal>
      )}

      {showTemplates && (
        <Modal title="Saved Bouquet Templates" onClose={() => setShowTemplates(false)}>
          {state.bouquetTemplates.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📂</div>
              <div className="empty-state-title">No templates saved yet</div>
              <div className="empty-state-desc">Save your current bouquet configuration to reuse it later.</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {state.bouquetTemplates.map(t => (
                <div key={t.id} className="card" style={{ marginBottom: 0, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: '#888' }}>
                      {t.pipeRows.length} pipe + {t.ribbonRows.length} ribbon flowers • {new Date(t.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => loadTemplate(t.id)}>Load</button>
                    <button className="btn-rm" onClick={() => deleteTemplate(t.id)}>×</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
