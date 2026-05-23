// Default initial state for the entire calculator
export const DEFAULT_STATE = {
  // ── Consumables ─────────────────────────────────────
  consumables: {
    glue:   { pack: 300, qty: 30 },
    ribbon: { pack: 65,  qty: 7 },
    wood:   { pack: 50,  qty: 40 },
    tape:   { pack: 120, qty: 100 },
    gypsy:  { pack: 450, qty: 6 },
    fevi:   { pack: 100, qty: 200 },
    wire:   { pack: 50,  qty: 50 },
    leaf:   { pack: 190, qty: 48 },
  },

  // ── Pipe Cleaner ────────────────────────────────────
  pipeCleaner: { pack: 100, qty: 125 },

  // ── Pipe Flower Fixed Costs ──────────────────────────
  pipeFixed: { wire: 3.33, glue: 2, tape: 1, fevi: 1 },

  // ── Pipe Flower Types ────────────────────────────────
  pipeFlowers: [
    { id: 'lilly', name: 'Lilly', pipes: 26, pollan: 6,  builtin: true },
    { id: 'tulip', name: 'Tulip', pipes: 16, pollan: 0,  builtin: true },
    { id: 'daisy', name: 'Daisy', pipes: 11, pollan: 0,  builtin: true },
    { id: 'rose',  name: 'Rose',  pipes: 16, pollan: 0,  builtin: true },
  ],
  pfNextId: 1,

  // ── Assets ──────────────────────────────────────────
  assets: {
    gluegun: { cost: 300,  life: 1.5 },
    cmould:  { cost: 500,  life: 2 },
    ccon:    { cost: 400,  life: 2 },
    cmach:   { cost: 1200, life: 1 },
    vmould:  { cost: 500,  life: 2 },
  },

  // ── Overheads: Wrapping Materials ───────────────────
  oh_wrapping: {
    wpaper_prem: { pack: 350, qty: 20 },
    wpaper_std:  { pack: 200, qty: 20 },
    thermacol:   { pack: 70,  qty: 30 },
    wtape:       { pack: 50,  qty: 10 },
    wwire:       { pack: 40,  qty: 40 },
    wribbon:     { pack: 180, qty: 100 },
    wnet:        { pack: 100, qty: 3 },
  },

  // ── Overheads: Packing Costs ─────────────────────────
  oh_packing: {
    box_bq_small: 20,
    box_bq_med:   40,
    box_letter:   8,
    box_candle:   10,
    label:   { pack: 200, qty: 40 },
    amz:     { pack: 300, qty: 90 },
    frag:    { pack: 200, qty: 200 },
    bubble:  { pack: 2000, qty: 800 },
  },

  // ── Overheads: Promotion Tags ─────────────────────────
  oh_promotion: {
    tag:      { pack: 150, qty: 100 },
    sticker:  { pack: 100, qty: 100 },
    pamphlet: { pack: 500, qty: 100 },
    card:     { pack: 200, qty: 50 },
  },

  // ── Overheads: Labour & Travel ───────────────────────
  oh_labour: {
    rate: 50,
    travelMonthly: 3000,
    travelUnits: 200,
  },

  // ── Business Overhead % ──────────────────────────────
  businessOverhead: {
    enabled: true,
    marketing: 5,
    wastage: 3,
    platform: 5,
    misc: 2,
    useMarketing: true,
    useWastage: true,
    usePlatform: true,
    useMisc: true,
  },

  // ── Flower page ──────────────────────────────────────
  flower: {
    typeId: 'lilly',
    machCost: 0.10,
    box: 'none',
    useLabel: false, useAmzTape: false, useFragTape: false, useBubble: false,
    useTag: false, useSticker: false, usePamphlet: false, useCard: false,
    useBusinessOverhead: true,
    useMarketing: true, useWastage: true, usePlatform: true, useMisc: true,
    labourHrs: 0,
    margin: 50,
  },

  // ── Candle page ──────────────────────────────────────
  candle: {
    wax: 0, wick: 0, frag: 0,
    units: 1000,
    box: 'none',
    useLabel: false, useAmzTape: false, useFragTape: false, useBubble: false,
    useTag: false, useSticker: false, usePamphlet: false, useCard: false,
    useBusinessOverhead: true,
    useMarketing: true, useWastage: true, usePlatform: true, useMisc: true,
    labourHrs: 0,
    margin: 50,
  },

  // ── Vase page ────────────────────────────────────────
  vase: {
    concrete: 0, color: 0,
    units: 500,
    box: 'none',
    useLabel: false, useAmzTape: false, useFragTape: false, useBubble: false,
    useTag: false, useSticker: false, usePamphlet: false, useCard: false,
    useBusinessOverhead: true,
    useMarketing: true, useWastage: true, usePlatform: true, useMisc: true,
    labourHrs: 0,
    margin: 50,
  },

  // ── Crochet page ─────────────────────────────────────
  crochet: {
    yarn: 0, other: 0,
    box: 'none',
    useLabel: false, useAmzTape: false, useFragTape: false, useBubble: false,
    useTag: false, useSticker: false, usePamphlet: false, useCard: false,
    useBusinessOverhead: true,
    useMarketing: true, useWastage: true, usePlatform: true, useMisc: true,
    labourHrs: 0,
    margin: 50,
  },

  // ── Letter page ──────────────────────────────────────
  letter: {
    sheet: 0, wood: 0, thread: 0,
    box: 'letter',
    useLabel: false, useAmzTape: false, useFragTape: false, useBubble: false,
    useTag: false, useSticker: false, usePamphlet: false, useCard: false,
    useBusinessOverhead: true,
    useMarketing: true, useWastage: true, usePlatform: true, useMisc: true,
    labourHrs: 0,
    margin: 50,
  },

  // ── Bouquet page ─────────────────────────────────────
  bouquet: {
    name: '',
    pipeRows: [],
    ribbonRows: [],
    rowNextId: 1,
    paper: 'none',
    paperSheets: 1,
    useThermacol: false, useWTape: false, useWWire: true, useWRibbon: false, useWNet: false,
    box: 'none',
    useLabel: false, useAmzTape: false, useFragTape: false, useBubble: false,
    useTag: false, useSticker: false, usePamphlet: false, useCard: false,
    useBusinessOverhead: true,
    useMarketing: true, useWastage: true, usePlatform: true, useMisc: true,
    labourHrs: 0,
    margin: 50,
  },

  // ── Product Library ──────────────────────────────────
  products: [],

  // ── Saved Bouquet Templates ──────────────────────────
  bouquetTemplates: [],
};
