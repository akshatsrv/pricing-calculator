'use client';
import { useApp } from '../AppContext';
import { computeAll } from '../../lib/calculations';
import { fmt, safeDivide } from '../../lib/utils';
import { DEFAULT_STATE } from '../../lib/defaultState';

import { showToast } from '../Toast';

export default function BasePricesPage() {
  const { state, dispatch, refresh } = useApp();
  const computed = computeAll(state);
  const { U, pcUnit, dep } = computed;

  const updateConsumable = (key, field, value) =>
    dispatch({ type: 'UPDATE_CONSUMABLE', key, field, value: parseFloat(value) || 0 });

  const updateAsset = (key, field, value) =>
    dispatch({ type: 'UPDATE_ASSET', key, field, value: parseFloat(value) || 0 });

  const updatePipeFixed = (key, value) =>
    dispatch({ type: 'UPDATE_PIPE_FIXED', key, value: parseFloat(value) || 0 });

  const updatePipeCleaner = (field, value) =>
    dispatch({ type: 'UPDATE_PIPE_CLEANER', field, value: parseFloat(value) || 0 });

  const addPipeFlower = () => dispatch({ type: 'ADD_PIPE_FLOWER' });
  const removePipeFlower = (id) => dispatch({ type: 'REMOVE_PIPE_FLOWER', id });
  const updatePipeFlower = (id, field, value) =>
    dispatch({ type: 'UPDATE_PIPE_FLOWER', id, field, value });

  const handleRefresh = async () => {
    const ok = await refresh();
    if (ok) showToast('✓ Base prices synced from cloud');
    else showToast('⚠ Refresh failed', 'error');
  };

  const handleResetAll = () => {
    if (confirm('DANGER: This will reset ALL inventory and asset prices to factory defaults. Continue?')) {
      dispatch({ type: 'LOAD_STATE', payload: DEFAULT_STATE });
      showToast('All base prices reset');
    }
  };

  const { consumables: C, pipeFixed, pipeFlowers, assets: A } = state;

  const consumableRows = [
    { key: 'glue',   name: 'Glue Stick',   unit: U.glue },
    { key: 'ribbon', name: 'Ribbon',        unit: U.ribbon },
    { key: 'wood',   name: 'Wooden Stick',  unit: U.wood },
    { key: 'tape',   name: 'Green Tape',    unit: U.tape },
    { key: 'gypsy',  name: 'Gypsy',         unit: U.gypsy },
    { key: 'fevi',   name: 'Fevicol',        unit: U.fevi },
    { key: 'wire',   name: 'Wire',           unit: U.wire },
    { key: 'leaf',   name: 'Leaf',           unit: U.leaf },
  ];

  const assetRows = [
    { key: 'gluegun', name: 'Glue Gun',          badge: 'b-a', badgeLabel: 'All' },
    { key: 'cmould',  name: 'Candle Moulds',      badge: 'b-c', badgeLabel: 'Candle' },
    { key: 'ccon',    name: 'Candle Containers',  badge: 'b-c', badgeLabel: 'Candle' },
    { key: 'cmach',   name: 'Candle Machine',     badge: 'b-c', badgeLabel: 'Candle' },
    { key: 'vmould',  name: 'Concrete Moulds',    badge: 'b-v', badgeLabel: 'Vase' },
  ];

  return (
    <div>
      <div className="page-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
        <div>
          <div className="page-title">Base Prices</div>
          <div className="page-desc">Edit pack costs, quantities, and asset costs here. All product prices update automatically.</div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-ghost" onClick={handleRefresh} title="Refresh Data">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38"/></svg>
            Refresh
          </button>
          <button className="btn btn-ghost btn-danger" onClick={handleResetAll} title="Reset All Data">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8 }}><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            Factory Reset
          </button>
        </div>
      </div>

      {/* ── Consumables ── */}
      <div className="card">
        <div className="card-head">
          <div className="card-head-left">Consumables <span className="tag-edit">editable</span></div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th className="r">Pack Cost (₹)</th>
                <th className="r">Qty in Pack</th>
                <th className="r">Unit Cost (₹)</th>
              </tr>
            </thead>
            <tbody>
              {consumableRows.map(({ key, name, unit }) => (
                <tr key={key}>
                  <td>{name}</td>
                  <td className="r">
                    <input
                      className="tin" type="number" min="0"
                      value={C[key].pack}
                      onChange={(e) => updateConsumable(key, 'pack', e.target.value)}
                      id={`base-${key}-pack`}
                    />
                  </td>
                  <td className="r">
                    <input
                      className="tin" type="number" min="1"
                      value={C[key].qty}
                      onChange={(e) => updateConsumable(key, 'qty', e.target.value)}
                      id={`base-${key}-qty`}
                    />
                  </td>
                  <td className="acc" id={`base-${key}-unit`}>{fmt(unit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Pipe Cleaner ── */}
      <div className="card">
        <div className="card-head">
          <div className="card-head-left">Pipe Cleaner <span className="tag-edit">editable</span></div>
        </div>
        <div className="card-body">
          <div className="grid-3">
            <div className="field">
              <label>Pack Cost (₹)</label>
              <input type="number" min="0" value={state.pipeCleaner.pack}
                onChange={(e) => updatePipeCleaner('pack', e.target.value)} id="base-pc-pack" />
            </div>
            <div className="field">
              <label>Qty in Pack (pcs)</label>
              <input type="number" min="1" value={state.pipeCleaner.qty}
                onChange={(e) => updatePipeCleaner('qty', e.target.value)} id="base-pc-qty" />
            </div>
            <div className="field">
              <label>Cost per Pipe (₹)</label>
              <input type="number" value={pcUnit.toFixed(4)} readOnly id="base-pc-unit" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Pipe Flower Fixed Costs ── */}
      <div className="card">
        <div className="card-head">
          <div className="card-head-left">Pipe Flower Fixed Costs <span className="tag-edit">editable</span></div>
        </div>
        <div className="card-body">
          <div className="grid-4">
            {['wire','glue','tape','fevi'].map((k) => (
              <div className="field" key={k}>
                <label>{k.charAt(0).toUpperCase()+k.slice(1)} / Flower (₹)</label>
                <input type="number" step="0.01" min="0"
                  value={pipeFixed[k]}
                  onChange={(e) => updatePipeFixed(k, e.target.value)}
                  id={`base-pf-${k}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Pipe Cleaners per Flower ── */}
      <div className="card">
        <div className="card-head">
          <div className="card-head-left">Pipe Cleaners per Flower <span className="tag-edit">editable</span></div>
          <button className="btn-add" onClick={addPipeFlower} id="add-pipe-flower-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Flower Type
          </button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Flower Name</th>
                <th className="r">Pipes (pcs)</th>
                <th className="r">Pollan (₹)</th>
                <th style={{ width: 36 }}></th>
              </tr>
            </thead>
            <tbody>
              {pipeFlowers.map((f) => (
                <tr key={f.id}>
                  <td>
                    {f.builtin
                      ? f.name
                      : <input className="tin-name" type="text" value={f.name}
                          placeholder="Name"
                          onChange={(e) => updatePipeFlower(f.id, 'name', e.target.value)}
                          id={`pf-name-${f.id}`}
                        />
                    }
                  </td>
                  <td className="r">
                    <input className="tin" type="number" min="1"
                      value={f.pipes}
                      onChange={(e) => updatePipeFlower(f.id, 'pipes', parseInt(e.target.value) || 1)}
                      id={`pf-pipes-${f.id}`}
                    />
                  </td>
                  <td className="r">
                    <input className="tin" type="number" min="0" step="0.01"
                      value={f.pollan}
                      onChange={(e) => updatePipeFlower(f.id, 'pollan', parseFloat(e.target.value) || 0)}
                      id={`pf-pollan-${f.id}`}
                    />
                  </td>
                  <td style={{ textAlign: 'right', paddingRight: 8 }}>
                    {!f.builtin && (
                      <button className="btn-rm" onClick={() => removePipeFlower(f.id)} id={`pf-rm-${f.id}`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note" style={{ padding: '8px 14px' }}>
            Pollan cost is per flower. Wire, Glue, Tape, Fevicol come from Fixed Costs above.
          </p>
        </div>
      </div>

      {/* ── Assets ── */}
      <div className="card">
        <div className="card-head">
          <div className="card-head-left">Assets <span className="tag-edit">editable</span></div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>Asset</th><th>Category</th>
                <th className="r">Cost (₹)</th>
                <th className="r">Life (yrs)</th>
                <th className="r">Annual Dep. (₹)</th>
              </tr>
            </thead>
            <tbody>
              {assetRows.map(({ key, name, badge, badgeLabel }) => (
                <tr key={key}>
                  <td>{name}</td>
                  <td><span className={`badge ${badge}`}>{badgeLabel}</span></td>
                  <td className="r">
                    <input className="tin" type="number" min="0"
                      value={A[key].cost}
                      onChange={(e) => updateAsset(key, 'cost', e.target.value)}
                      id={`asset-${key}-cost`}
                    />
                  </td>
                  <td className="r">
                    <input className="tin" type="number" step="0.5" min="0.1"
                      value={A[key].life}
                      onChange={(e) => updateAsset(key, 'life', e.target.value)}
                      id={`asset-${key}-life`}
                    />
                  </td>
                  <td className="acc" id={`asset-${key}-dep`}>{fmt(dep[key] || 0)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={4}>Total Annual Depreciation</td>
                <td className="acc" style={{ textAlign: 'right' }} id="asset-total-dep">{fmt(dep.total || 0)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
