'use client';
import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { DEFAULT_STATE } from '../lib/defaultState';
import { saveToStorage, loadFromStorage } from '../lib/utils';
import { supabase } from '../lib/supabase';

const AppContext = createContext(null);

// ── Reducer ──────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    case 'UPDATE_CONSUMABLE': {
      const { key, field, value } = action;
      return {
        ...state,
        consumables: {
          ...state.consumables,
          [key]: { ...state.consumables[key], [field]: value },
        },
      };
    }

    case 'UPDATE_PIPE_CLEANER': {
      const { field, value } = action;
      return { ...state, pipeCleaner: { ...state.pipeCleaner, [field]: value } };
    }

    case 'UPDATE_PIPE_FIXED': {
      const { key, value } = action;
      return { ...state, pipeFixed: { ...state.pipeFixed, [key]: value } };
    }

    case 'SET_PIPE_FLOWERS':
      return { ...state, pipeFlowers: action.payload, pfNextId: action.nextId ?? state.pfNextId };

    case 'UPDATE_PIPE_FLOWER': {
      const { id, field, value } = action;
      return {
        ...state,
        pipeFlowers: state.pipeFlowers.map((f) => f.id === id ? { ...f, [field]: value } : f),
      };
    }

    case 'ADD_PIPE_FLOWER': {
      const newId = 'custom_' + state.pfNextId;
      return {
        ...state,
        pfNextId: state.pfNextId + 1,
        pipeFlowers: [...state.pipeFlowers, { id: newId, name: 'New Flower', pipes: 10, pollan: 0, builtin: false }],
      };
    }

    case 'REMOVE_PIPE_FLOWER': {
      const { id } = action;
      return {
        ...state,
        pipeFlowers: state.pipeFlowers.filter((f) => f.id !== id),
        bouquet: {
          ...state.bouquet,
          pipeRows: state.bouquet.pipeRows.filter((r) => r.flowerId !== id),
        },
      };
    }

    case 'UPDATE_ASSET': {
      const { key, field, value } = action;
      return {
        ...state,
        assets: { ...state.assets, [key]: { ...state.assets[key], [field]: value } },
      };
    }

    case 'UPDATE_OH_WRAPPING': {
      const { key, field, value } = action;
      return {
        ...state,
        oh_wrapping: {
          ...state.oh_wrapping,
          [key]: { ...state.oh_wrapping[key], [field]: value },
        },
      };
    }

    case 'UPDATE_OH_PACKING_ITEM': {
      const { key, field, value } = action;
      const item = state.oh_packing[key];
      if (typeof item === 'object' && field) {
        return {
          ...state,
          oh_packing: { ...state.oh_packing, [key]: { ...item, [field]: value } },
        };
      }
      return { ...state, oh_packing: { ...state.oh_packing, [key]: value } };
    }

    case 'UPDATE_OH_PROMOTION': {
      const { key, field, value } = action;
      return {
        ...state,
        oh_promotion: {
          ...state.oh_promotion,
          [key]: { ...state.oh_promotion[key], [field]: value },
        },
      };
    }

    case 'UPDATE_OH_LABOUR': {
      const { field, value } = action;
      return { ...state, oh_labour: { ...state.oh_labour, [field]: value } };
    }

    case 'UPDATE_BUSINESS_OVERHEAD': {
      const { key, value } = action;
      return { ...state, businessOverhead: { ...state.businessOverhead, [key]: value } };
    }

    case 'UPDATE_PRODUCT_PAGE': {
      const { page, field, value } = action;
      return { ...state, [page]: { ...state[page], [field]: value } };
    }

    case 'ADD_BQ_PIPE_ROW': {
      const firstId = state.pipeFlowers[0]?.id || 'lilly';
      const newRow = { id: state.bouquet.rowNextId, flowerId: firstId, qty: 1 };
      return {
        ...state,
        bouquet: {
          ...state.bouquet,
          rowNextId: state.bouquet.rowNextId + 1,
          pipeRows: [...state.bouquet.pipeRows, newRow],
        },
      };
    }

    case 'ADD_BQ_RIBBON_ROW': {
      const newRow = { id: state.bouquet.rowNextId, qty: 1 };
      return {
        ...state,
        bouquet: {
          ...state.bouquet,
          rowNextId: state.bouquet.rowNextId + 1,
          ribbonRows: [...state.bouquet.ribbonRows, newRow],
        },
      };
    }

    case 'REMOVE_BQ_PIPE_ROW':
      return {
        ...state,
        bouquet: { ...state.bouquet, pipeRows: state.bouquet.pipeRows.filter((r) => r.id !== action.id) },
      };

    case 'REMOVE_BQ_RIBBON_ROW':
      return {
        ...state,
        bouquet: { ...state.bouquet, ribbonRows: state.bouquet.ribbonRows.filter((r) => r.id !== action.id) },
      };

    case 'UPDATE_BQ_PIPE_ROW': {
      const { id, field, value } = action;
      return {
        ...state,
        bouquet: {
          ...state.bouquet,
          pipeRows: state.bouquet.pipeRows.map((r) => r.id === id ? { ...r, [field]: value } : r),
        },
      };
    }

    case 'UPDATE_BQ_RIBBON_ROW': {
      const { id, value } = action;
      return {
        ...state,
        bouquet: {
          ...state.bouquet,
          ribbonRows: state.bouquet.ribbonRows.map((r) => r.id === id ? { ...r, qty: value } : r),
        },
      };
    }

    case 'SAVE_BOUQUET_TEMPLATE': {
      const template = { ...action.payload, id: 'bqt_' + Date.now(), createdAt: new Date().toISOString() };
      return { ...state, bouquetTemplates: [...state.bouquetTemplates, template] };
    }

    case 'DELETE_BOUQUET_TEMPLATE':
      return { ...state, bouquetTemplates: state.bouquetTemplates.filter((t) => t.id !== action.id) };

    case 'LOAD_BOUQUET_TEMPLATE': {
      const t = state.bouquetTemplates.find((x) => x.id === action.id);
      if (!t) return state;
      return {
        ...state,
        bouquet: {
          ...state.bouquet,
          pipeRows: t.pipeRows || [],
          ribbonRows: t.ribbonRows || [],
          paper: t.paper || 'none',
          paperSheets: t.paperSheets || 1,
          useThermacol: t.useThermacol || false,
          useWTape: t.useWTape || false,
          useWWire: t.useWWire ?? true,
          useWRibbon: t.useWRibbon || false,
          useWNet: t.useWNet || false,
          box: t.box || 'none',
          useLabel: t.useLabel || false,
          useAmzTape: t.useAmzTape || false,
          useFragTape: t.useFragTape || false,
          useBubble: t.useBubble || false,
          useTag: t.useTag || false,
          useSticker: t.useSticker || false,
          usePamphlet: t.usePamphlet || false,
          useCard: t.useCard || false,
          labourHrs: t.labourHrs || 0,
          margin: t.margin || 50,
          name: t.name || '',
        },
      };
    }

    case 'ADD_PRODUCT': {
      const product = { ...action.payload, id: 'prod_' + Date.now(), createdAt: new Date().toISOString() };
      return { ...state, products: [...state.products, product] };
    }

    case 'DELETE_PRODUCT':
      return { ...state, products: state.products.filter((p) => p.id !== action.id) };

    case 'DUPLICATE_PRODUCT': {
      const src = state.products.find((p) => p.id === action.id);
      if (!src) return state;
      const dup = { ...src, id: 'prod_' + Date.now(), name: src.name + ' (Copy)', createdAt: new Date().toISOString() };
      return { ...state, products: [...state.products, dup] };
    }

    case 'RESET_PAGE': {
      const { page } = action;
      if (!DEFAULT_STATE[page]) return state;
      return { ...state, [page]: JSON.parse(JSON.stringify(DEFAULT_STATE[page])) };
    }

    case 'REFRESH_DATA':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

// ── Provider ──────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE);

  // Load from Supabase or localStorage on mount
  useEffect(() => {
    async function init() {
      // 1. Try local first for speed
      const local = loadFromStorage();
      if (local) {
        dispatch({ type: 'LOAD_STATE', payload: deepMerge(DEFAULT_STATE, local) });
      }

      // 2. Then try cloud for latest
      try {
        const { data, error } = await supabase.from('cwa_settings').select('data').single();
        if (data && data.data) {
          dispatch({ type: 'LOAD_STATE', payload: deepMerge(DEFAULT_STATE, data.data) });
          console.log('☁ Cloud data loaded');
        }
      } catch (err) {
        console.warn('Supabase not configured or table missing. Using local only.');
      }
    }
    init();
  }, []);

  // Auto-save to local
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const save = useCallback(async () => {
    // Always save local
    saveToStorage(state);

    // Save to cloud
    try {
      const { error } = await supabase
        .from('cwa_settings')
        .upsert({ id: 'global_state', data: state, updated_at: new Date() });
      
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Cloud save error:', err);
      return false;
    }
  }, [state]);

  const refresh = useCallback(async () => {
    try {
      const { data } = await supabase.from('cwa_settings').select('data').single();
      if (data && data.data) {
        dispatch({ type: 'REFRESH_DATA', payload: data.data });
        return true;
      }
    } catch (err) {}
    
    const local = loadFromStorage();
    if (local) {
      dispatch({ type: 'REFRESH_DATA', payload: local });
      return true;
    }
    return false;
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, save, refresh }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

// Deep merge helper (saved state wins, but new keys from defaults are added)
function deepMerge(defaults, saved) {
  if (typeof defaults !== 'object' || defaults === null) return saved ?? defaults;
  if (typeof saved !== 'object' || saved === null) return defaults;
  const result = { ...defaults };
  for (const key of Object.keys(saved)) {
    if (key === '_v') continue;
    if (key in defaults && typeof defaults[key] === 'object' && !Array.isArray(defaults[key])) {
      result[key] = deepMerge(defaults[key], saved[key]);
    } else {
      result[key] = saved[key];
    }
  }
  return result;
}
