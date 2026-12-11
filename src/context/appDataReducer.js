export const ACTIONS = {
  SET_BUSINESS_ERROR: 'setBusinessError',
  SET_PUBLIC_DATA: 'setPublicData',
  SET_USER_DATA: 'setUserData',
  SET_BUSINESS_DATA: 'setBusinessData',
  SET_EVENTS: 'setEvents',
  SET_FAVORITES: 'setFavorites',
  SET_FOLLOWS: 'setFollows',
  SET_INTERESTS: 'setInterests',
  SET_INSCRIPCIONES: 'setInscripciones',
  SET_NOTIFICACIONES: 'setNotificaciones',
  ADD_OWN_EVENT: 'addOwnEvent',
  SAVE_PROFILE: 'saveProfile',
  SET_LOADING: 'setLoading',
  SET_ERROR: 'setError',
  RESET_USER_DATA: 'resetUserData',
};

export function appDataReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.loading };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.error };

    case ACTIONS.SET_PUBLIC_DATA:
      return {
        ...state,
        events: action.events,
        categories: action.categories,
        loading: false,
        error: null,
      };

    case ACTIONS.SET_BUSINESS_ERROR:
      return { ...state, businessLoading: false, businessError: action.error };

    case ACTIONS.SET_USER_DATA:
      return {
        ...state,
        userLoading: false,
        userError: action.userError,
        interests: action.interests,
        favorites: action.favorites,
        follows: action.follows,
        inscripciones: action.inscripciones,
        notificaciones: action.notificaciones,
      };

    case ACTIONS.SET_BUSINESS_DATA:
      return {
        ...state,
        businessLoading: false,
        businessError: null,
        profile: action.profile,
        ownEvents: action.ownEvents,
      };

    case ACTIONS.SET_EVENTS:
      return { ...state, events: action.events };

    case ACTIONS.SET_FAVORITES:
      return { ...state, favorites: action.favorites };

    case ACTIONS.SET_FOLLOWS:
      return { ...state, follows: action.follows };

    case ACTIONS.SET_INTERESTS:
      return { ...state, interests: action.interests };

    case ACTIONS.SET_INSCRIPCIONES:
      return { ...state, inscripciones: action.inscripciones };

    case ACTIONS.SET_NOTIFICACIONES:
      return { ...state, notificaciones: action.notificaciones };

    case ACTIONS.ADD_OWN_EVENT:
      return {
        ...state,
        ownEvents: [action.event, ...state.ownEvents],
        events: action.event.estado === 'publicada' ? [action.event, ...state.events] : state.events,
      };

    case ACTIONS.SAVE_PROFILE:
      return { ...state, profile: action.profile };

    case ACTIONS.RESET_USER_DATA:
      return {
        ...state,
        accountId: action.accountId,
        userLoading: action.accountId != null,
        userError: null,
        businessLoading: true,
        businessError: null,
        interests: [],
        favorites: [],
        follows: [],
        inscripciones: [],
        notificaciones: [],
        ownEvents: [],
        profile: action.emptyProfile,
      };

    default:
      throw new Error(`Acción desconocida: ${action.type}`);
  }
}
