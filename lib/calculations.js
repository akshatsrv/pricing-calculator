import { safeDivide, num } from './utils';

/**
 * Computes all derived unit costs from the state.
 * Returns { U, pcUnit, FC, dep, OH }
 */
export function computeAll(state) {
  const { consumables, pipeCleaner, pipeFixed, pipeFlowers, assets, oh_wrapping, oh_packing, oh_promotion, oh_labour, businessOverhead } = state;

  // ── Unit costs from consumables ──────────────────────
  const U = {
    glue:   safeDivide(consumables.glue.pack,   consumables.glue.qty),
    ribbon: safeDivide(consumables.ribbon.pack, consumables.ribbon.qty),
    wood:   safeDivide(consumables.wood.pack,   consumables.wood.qty),
    tape:   safeDivide(consumables.tape.pack,   consumables.tape.qty),
    gypsy:  safeDivide(consumables.gypsy.pack,  consumables.gypsy.qty),
    fevi:   safeDivide(consumables.fevi.pack,   consumables.fevi.qty),
    wire:   safeDivide(consumables.wire.pack,   consumables.wire.qty),
    leaf:   safeDivide(consumables.leaf.pack,   consumables.leaf.qty),
  };

  // ── Pipe cleaner unit cost ───────────────────────────
  const pcUnit = safeDivide(pipeCleaner.pack, pipeCleaner.qty);

  // ── Flower costs (per flower) ────────────────────────
  const FC = {};
  pipeFlowers.forEach((f) => {
    FC[f.id] =
      f.pipes * pcUnit +
      num(pipeFixed.wire) +
      num(pipeFixed.glue) +
      f.pollan +
      num(pipeFixed.tape) +
      num(pipeFixed.fevi);
  });
  // Ribbon flower cost
  FC.ribbon = U.ribbon + U.glue / 2 + U.wood + U.tape + U.gypsy + 0.5 + U.wire + U.leaf + 2;

  // ── Asset depreciation ───────────────────────────────
  const dep = {
    gluegun: safeDivide(assets.gluegun.cost, assets.gluegun.life),
    cmould:  safeDivide(assets.cmould.cost,  assets.cmould.life),
    ccon:    safeDivide(assets.ccon.cost,    assets.ccon.life),
    cmach:   safeDivide(assets.cmach.cost,   assets.cmach.life),
    vmould:  safeDivide(assets.vmould.cost,  assets.vmould.life),
  };
  dep.total = dep.gluegun + dep.cmould + dep.ccon + dep.cmach + dep.vmould;
  dep.candle = dep.cmould + dep.ccon + dep.cmach + dep.gluegun;
  dep.vase = dep.vmould;

  // ── Overhead unit costs ──────────────────────────────
  const OH = {
    wpaper_prem: safeDivide(oh_wrapping.wpaper_prem.pack, oh_wrapping.wpaper_prem.qty),
    wpaper_std:  safeDivide(oh_wrapping.wpaper_std.pack,  oh_wrapping.wpaper_std.qty),
    thermacol:   safeDivide(oh_wrapping.thermacol.pack,   oh_wrapping.thermacol.qty),
    wtape:       safeDivide(oh_wrapping.wtape.pack,       oh_wrapping.wtape.qty),
    wwire:       safeDivide(oh_wrapping.wwire.pack,       oh_wrapping.wwire.qty) * 2,
    wribbon:     safeDivide(oh_wrapping.wribbon.pack,     oh_wrapping.wribbon.qty),
    wnet:        safeDivide(oh_wrapping.wnet.pack,        oh_wrapping.wnet.qty),
    box_bq_small: oh_packing.box_bq_small,
    box_bq_med:   oh_packing.box_bq_med,
    box_letter:   oh_packing.box_letter,
    box_candle:   oh_packing.box_candle,
    label:  safeDivide(oh_packing.label.pack,  oh_packing.label.qty),
    amz:    safeDivide(oh_packing.amz.pack,    oh_packing.amz.qty),
    frag:   safeDivide(oh_packing.frag.pack,   oh_packing.frag.qty),
    bubble: safeDivide(oh_packing.bubble.pack, oh_packing.bubble.qty),
    tag:      safeDivide(oh_promotion.tag.pack,      oh_promotion.tag.qty),
    sticker:  safeDivide(oh_promotion.sticker.pack,  oh_promotion.sticker.qty),
    pamphlet: safeDivide(oh_promotion.pamphlet.pack, oh_promotion.pamphlet.qty),
    card:     safeDivide(oh_promotion.card.pack,     oh_promotion.card.qty),
    labour_rate: oh_labour.rate,
    travel_per_unit: safeDivide(oh_labour.travelMonthly, Math.max(1, oh_labour.travelUnits)),
    labour_rate: oh_labour.rate,
    travel_per_unit: safeDivide(oh_labour.travelMonthly, Math.max(1, oh_labour.travelUnits)),
  };

  return { U, pcUnit, FC, dep, OH };
}

/**
 * Helper to calculate applied business OH % for a specific product.
 */
function calcProductBizOHPct(g, p) {
  let pct = 0;
  if (p.useMarketing && g.useMarketing) pct += num(g.marketing);
  if (p.useWastage   && g.useWastage)   pct += num(g.wastage);
  if (p.usePlatform  && g.usePlatform)  pct += num(g.platform);
  if (p.useMisc      && g.useMisc)      pct += num(g.misc);
  return pct;
}

/**
 * Helper to apply business overhead % to base cost.
 */
function applyBizOH(baseCost, state, cfg) {
  const g = state.businessOverhead;
  if (!g.enabled || !cfg.useBusinessOverhead) {
    return { ohAmt: 0, total: baseCost, pct: 0 };
  }
  const pct = calcProductBizOHPct(g, cfg);
  const ohAmt = baseCost * (pct / 100);
  return { ohAmt, total: baseCost + ohAmt, pct };
}

/**
 * Calculates packaging cost for a given product config and OH.
 */
export function calcPackagingCost(config, OH) {
  let cost = 0;
  const box = config.box || 'none';
  if (box === 'candle')   cost += OH.box_candle || 0;
  if (box === 'small')    cost += OH.box_bq_small || 0;
  if (box === 'med')      cost += OH.box_bq_med || 0;
  if (box === 'letter')   cost += OH.box_letter || 0;
  if (box === 'bq_small') cost += OH.box_bq_small || 0;
  if (box === 'bq_med')   cost += OH.box_bq_med || 0;
  if (config.useLabel)    cost += OH.label || 0;
  if (config.useAmzTape)  cost += OH.amz || 0;
  if (config.useFragTape) cost += OH.frag || 0;
  if (config.useBubble)   cost += OH.bubble || 0;
  
  // Promotional items
  if (config.useTag)      cost += OH.tag || 0;
  if (config.useSticker)  cost += OH.sticker || 0;
  if (config.usePamphlet) cost += OH.pamphlet || 0;
  if (config.useCard)     cost += OH.card || 0;

  return cost;
}

/**
 * Calculates labour cost.
 */
export function calcLabourCost(config, OH) {
  return (config.labourHrs || 0) * (OH.labour_rate || 0);
}

/**
 * Calculates flower product pricing.
 */
export function calcFlowerProduct(state, computed) {
  const { FC, OH } = computed;
  const cfg = state.flower;
  const mat    = FC[cfg.typeId] || 0;
  const mach   = num(cfg.machCost);
  const pack   = calcPackagingCost(cfg, OH);
  const labour = calcLabourCost(cfg, OH);
  const travel = OH.travel_per_unit || 0;
  const base   = mat + mach + pack + labour + travel;
  const { ohAmt, total, pct } = applyBizOH(base, state, cfg);
  const sell   = total * (1 + (cfg.margin || 0) / 100);
  return { mat, mach, pack, labour, travel, base, ohAmt, total, sell, bizOHPct: pct };
}

/**
 * Calculates candle product pricing.
 */
export function calcCandleProduct(state, computed) {
  const { dep, OH } = computed;
  const cfg = state.candle;
  const mach   = safeDivide(dep.candle, Math.max(1, num(cfg.units)));
  const mat    = num(cfg.wax) + num(cfg.wick) + num(cfg.frag);
  const pack   = calcPackagingCost(cfg, OH);
  const labour = calcLabourCost(cfg, OH);
  const travel = OH.travel_per_unit || 0;
  const base   = mat + mach + pack + labour + travel;
  const { ohAmt, total, pct } = applyBizOH(base, state, cfg);
  const sell   = total * (1 + (cfg.margin || 0) / 100);
  return { mat, mach, pack, labour, travel, base, ohAmt, total, sell, bizOHPct: pct };
}

/**
 * Calculates vase product pricing.
 */
export function calcVaseProduct(state, computed) {
  const { dep, OH } = computed;
  const cfg = state.vase;
  const mach   = safeDivide(dep.vase, Math.max(1, num(cfg.units)));
  const mat    = num(cfg.concrete) + num(cfg.color);
  const pack   = calcPackagingCost(cfg, OH);
  const labour = calcLabourCost(cfg, OH);
  const travel = OH.travel_per_unit || 0;
  const base   = mat + mach + pack + labour + travel;
  const { ohAmt, total, pct } = applyBizOH(base, state, cfg);
  const sell   = total * (1 + (cfg.margin || 0) / 100);
  return { mat, mach, pack, labour, travel, base, ohAmt, total, sell, bizOHPct: pct };
}

/**
 * Calculates crochet product pricing.
 */
export function calcCrochetProduct(state, computed) {
  const { OH } = computed;
  const cfg = state.crochet;
  const mat    = num(cfg.yarn) + num(cfg.other);
  const pack   = calcPackagingCost(cfg, OH);
  const labour = calcLabourCost(cfg, OH);
  const travel = OH.travel_per_unit || 0;
  const base   = mat + pack + labour + travel;
  const { ohAmt, total, pct } = applyBizOH(base, state, cfg);
  const sell   = total * (1 + (cfg.margin || 0) / 100);
  return { mat, pack, labour, travel, base, ohAmt, total, sell, bizOHPct: pct };
}

/**
 * Calculates handmade letter product pricing.
 */
export function calcLetterProduct(state, computed) {
  const { OH } = computed;
  const cfg = state.letter;
  const mat    = num(cfg.sheet) + num(cfg.wood) + num(cfg.thread);
  const pack   = calcPackagingCost(cfg, OH);
  const labour = calcLabourCost(cfg, OH);
  const travel = OH.travel_per_unit || 0;
  const base   = mat + pack + labour + travel;
  const { ohAmt, total, pct } = applyBizOH(base, state, cfg);
  const sell   = total * (1 + (cfg.margin || 0) / 100);
  return { mat, pack, labour, travel, base, ohAmt, total, sell, bizOHPct: pct };
}

/**
 * Calculates bouquet pricing.
 */
export function calcBouquetProduct(state, computed) {
  const { FC, OH } = computed;
  const cfg = state.bouquet;

  let flowerTotal = 0;
  (cfg.pipeRows || []).forEach((row) => {
    flowerTotal += (FC[row.flowerId] || 0) * row.qty;
  });
  (cfg.ribbonRows || []).forEach((row) => {
    flowerTotal += (FC.ribbon || 0) * row.qty;
  });

  let wrap = 0;
  const sheets = cfg.paperSheets || 1;
  if (cfg.paper === 'premium')  wrap += (OH.wpaper_prem || 0) * sheets;
  if (cfg.paper === 'standard') wrap += (OH.wpaper_std || 0) * sheets;
  if (cfg.useThermacol) wrap += OH.thermacol || 0;
  if (cfg.useWTape)     wrap += OH.wtape || 0;
  if (cfg.useWWire)     wrap += OH.wwire || 0;
  if (cfg.useWRibbon)   wrap += OH.wribbon || 0;
  if (cfg.useWNet)      wrap += OH.wnet || 0;

  const pack   = calcPackagingCost(cfg, OH);
  const labour = calcLabourCost(cfg, OH);
  const travel = OH.travel_per_unit || 0;
  const base   = flowerTotal + wrap + pack + labour + travel;
  const { ohAmt, total, pct } = applyBizOH(base, state, cfg);
  const mgn    = (cfg.margin || 0) / 100;
  const sell   = total * (1 + mgn);
  const mamt   = sell - total;

  return { flowerTotal, wrap, pack, labour, travel, base, ohAmt, total, sell, mamt, bizOHPct: pct };
}
