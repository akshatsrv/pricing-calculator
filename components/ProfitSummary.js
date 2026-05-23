'use client';
import { fmt, calcProfit, calcMarginPct, calcSafeDiscount, getProfitHealth } from '../lib/utils';

/**
 * Profit visibility metrics card — shown under each product's pricing section.
 */
export function ProfitSummary({ totalCost, sellingPrice }) {
  const profit = calcProfit(totalCost, sellingPrice);
  const marginPct = calcMarginPct(profit, sellingPrice);
  const health = getProfitHealth(marginPct);
  const safeDiscount = calcSafeDiscount(totalCost);

  return (
    <div className="profit-summary" style={{ marginTop: 40 }}>
      <div className="card" style={{ 
        marginBottom: 0, 
        borderStyle: 'solid', 
        borderWidth: '1.5px',
        borderColor: 'var(--brand-border)',
        background: '#fff' 
      }}>
        <div className="card-body" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--brand-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                💎
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Profitability Intelligence
              </span>
            </div>
            <span className={`health-indicator ${health.cls}`} style={{ fontSize: 13, padding: '6px 16px', borderRadius: '12px' }}>
              {health.label} {marginPct.toFixed(1)}%
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
            <div style={{ borderLeft: '4px solid var(--accent-rose)', paddingLeft: 20 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: 8, letterSpacing: '0.05em' }}>Net Gross Profit</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: profit >= 0 ? 'var(--brand)' : '#ef4444', fontFamily: 'Playfair Display, serif' }}>
                {fmt(profit)}
              </div>
            </div>
            <div style={{ borderLeft: '4px solid var(--gold)', paddingLeft: 20 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: 8, letterSpacing: '0.05em' }}>Break-even Base</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'Playfair Display, serif' }}>
                {fmt(totalCost)}
              </div>
            </div>
          </div>

          <div style={{ 
            marginTop: 32, 
            paddingTop: 24, 
            borderTop: '1.5px solid var(--border-light)', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 14 }}>🛡️</span>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>Safe Discount Threshold (Base Unit Cost)</span>
            </div>
            <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--brand)', fontFamily: 'Playfair Display, serif' }}>{fmt(safeDiscount)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
