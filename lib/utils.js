// ── Formatting ──────────────────────────────────────────────
export const fmt = (n) =>
  '₹' + Number(n || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export const pct = (n) => Number(n || 0).toFixed(1) + '%';

// ── Parsing ─────────────────────────────────────────────────
export const num = (v, fallback = 0) => {
  const n = parseFloat(v);
  return isNaN(n) ? fallback : n;
};

export const safeDivide = (a, b) => (b && b !== 0 ? a / b : 0);

// ── Profit calculations ──────────────────────────────────────
export const calcProfit = (totalCost, sellingPrice) =>
  sellingPrice - totalCost;

export const calcMarginPct = (profit, sellingPrice) =>
  sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;

export const calcSellingPrice = (cost, marginPct) =>
  cost * (1 + marginPct / 100);

export const calcSafeDiscount = (cost, discountPct = 10) =>
  cost * (1 + discountPct / 100);

export const getProfitHealth = (marginPct) => {
  if (marginPct >= 40) return { label: '🟢 Healthy', cls: 'health-high' };
  if (marginPct >= 20) return { label: '🟡 Medium', cls: 'health-mid' };
  return { label: '🔴 Low', cls: 'health-low' };
};

// ── Business Overhead % ──────────────────────────────────────
export const calcBusinessOverhead = (baseCost, overheadPct) =>
  baseCost * (overheadPct / 100);

// ── Quote Generator ──────────────────────────────────────────
export const generateWhatsAppQuote = (product) => {
  const lines = [
    `🌸 *Crafts Woman Alley*`,
    ``,
    `📦 *Product:* ${product.name}`,
    product.category ? `🏷 *Category:* ${product.category}` : '',
    ``,
    product.includes?.length
      ? `*Includes:*\n${product.includes.map((i) => `• ${i}`).join('\n')}\n`
      : '',
    `💰 *Price:* ${fmt(product.sellingPrice)}`,
    ``,
    `_Thank you for shopping with us! 💕_`,
  ]
    .filter((l) => l !== undefined)
    .join('\n');
  return lines;
};

// ── LocalStorage ─────────────────────────────────────────────
export const STORAGE_KEY = 'cwa_v5';

export const saveToStorage = (payload) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ _v: 5, ...payload }));
    return true;
  } catch {
    return false;
  }
};

export const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (d._v !== 5) return null;
    return d;
  } catch {
    return null;
  }
};
