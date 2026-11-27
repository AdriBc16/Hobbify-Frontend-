import { createContext, useEffect, useMemo, useReducer } from 'react';
import { appDataReducer, ACTIONS } from './appDataReducer';
import { INITIAL_STATE } from '../data/demoEvents';
import { loadJSON, saveJSON } from '../utils/storage';

const STORAGE_KEY = 'hobbify-v1';

export const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [state, dispatch] = useReducer(appDataReducer, INITIAL_STATE, (initial) => loadJSON(STORAGE_KEY, initial));

  useEffect(() => {
    saveJSON(STORAGE_KEY, state);
  }, [state]);

  const actions = useMemo(
    () => ({
      toggleFavorite: (id) => dispatch({ type: ACTIONS.TOGGLE, key: 'favorites', value: id }),
      toggleFollow: (name) => dispatch({ type: ACTIONS.TOGGLE, key: 'follows', value: name }),
      toggleInterest: (category) => dispatch({ type: ACTIONS.TOGGLE, key: 'interests', value: category }),
      viewEvent: (id) => dispatch({ type: ACTIONS.VIEW_EVENT, id }),
      book: (id, booking) => dispatch({ type: ACTIONS.BOOK, id, booking }),
      saveEvent: (event) => dispatch({ type: ACTIONS.SAVE_EVENT, event }),
      saveProfile: (profile) => dispatch({ type: ACTIONS.SAVE_PROFILE, profile }),
    }),
    []
  );

  const value = useMemo(() => ({ state, ...actions }), [state, actions]);
  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}
