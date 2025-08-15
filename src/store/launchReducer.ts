
import type { Launch } from '../types/spacex';

type LaunchState = {
  launches: Launch[];
  selectedLaunch: Launch | null;
  loading: boolean;
  error: string | null;
};

type LaunchAction =
  | { type: 'FETCH_SUCCESS'; payload: Launch[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SELECT_LAUNCH'; payload: Launch | null }
  | { type: 'CLOSE_MODAL' };

export const launchReducer = (state: LaunchState, action: LaunchAction): LaunchState => {
  switch (action.type) {
    case 'FETCH_SUCCESS':
      return { ...state, launches: action.payload, loading: false };
    case 'FETCH_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SELECT_LAUNCH':
      return { ...state, selectedLaunch: action.payload };
    case 'CLOSE_MODAL':
      return { ...state, selectedLaunch: null };
    default:
      return state;
  }
};