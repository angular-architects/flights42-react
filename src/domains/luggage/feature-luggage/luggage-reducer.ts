import type { Luggage } from '../data/luggage';

export interface LuggageState {
  luggage: Luggage[];
  selected: Record<number, boolean>;
  isLoading: boolean;
  error: string | null;
}

export type LuggageAction =
  | { type: 'loadSucceeded'; luggage: Luggage[] }
  | { type: 'loadFailed'; error: string }
  | { type: 'selectionChanged'; luggageId: number; selected: boolean };

export const initialLuggageState: LuggageState = {
  luggage: [],
  selected: {},
  isLoading: true,
  error: null,
};

export function luggageReducer(
  state: LuggageState,
  action: LuggageAction,
): LuggageState {
  switch (action.type) {
    case 'loadSucceeded':
      return { ...state, luggage: action.luggage, isLoading: false };
    case 'loadFailed':
      return { ...state, error: action.error, isLoading: false };
    case 'selectionChanged':
      return {
        ...state,
        selected: { ...state.selected, [action.luggageId]: action.selected },
      };
  }
}
