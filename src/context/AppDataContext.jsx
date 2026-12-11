import { createContext, useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { appDataReducer, ACTIONS } from './appDataReducer';
import { empresas as empresasApi } from '../api/empresas';
import { publicaciones as publicacionesApi } from '../api/publicaciones';
import { categorias as categoriasApi } from '../api/categorias';
import { inscripciones as inscripcionesApi } from '../api/inscripciones';
import {
  favoritos as favoritosApi,
  seguidos as seguidosApi,
  notificaciones as notificacionesApi,
} from '../api/interacciones';
import { mapPublicacion } from '../utils/mappers';
import { useAuth } from './AuthContext';

const EMPTY_PROFILE = {
  id: null,
  name: '',
  description: '',
  color: '#522bb8',
  correoPublico: '',
  telefonoPublico: '',
  sitioWeb: '',
  instagramUrl: '',
  facebookUrl: '',
  whatsapp: '',
};

const INITIAL_STATE = {
  accountId: null,
  userLoading: false,
  userError: null,
  businessLoading: true,
  businessError: null,
  events: [],
  categories: [],
  interests: [],
  favorites: [],
  follows: [],
  inscripciones: [],
  notificaciones: [],
  ownEvents: [],
  profile: EMPTY_PROFILE,
  loading: true,
  error: null,
};

function mapPerfilEmpresa(perfil) {
  return {
    id: perfil.id ?? null,
    name: perfil.nombreComercial ?? '',
    description: perfil.descripcion ?? '',
    color: perfil.colorPrincipal ?? '#522bb8',
    correoPublico: perfil.correoPublico ?? '',
    telefonoPublico: perfil.telefonoPublico ?? '',
    sitioWeb: perfil.sitioWeb ?? '',
    instagramUrl: perfil.instagramUrl ?? '',
    facebookUrl: perfil.facebookUrl ?? '',
    whatsapp: perfil.whatsapp ?? '',
  };
}

export const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [state, dispatch] = useReducer(appDataReducer, INITIAL_STATE);
  const { currentUser } = useAuth();
  const [privateAttempt, setPrivateAttempt] = useState(0);
  const retryPrivateData = useCallback(() => setPrivateAttempt((n) => n + 1), []);

  // 1. Carga datos públicos (publicaciones + categorías)
  const loadPublicData = useCallback(async () => {
    dispatch({ type: ACTIONS.SET_LOADING, loading: true });
    try {
      const [pubs, cats] = await Promise.all([
        publicacionesApi.listar(),
        categoriasApi.listar(),
      ]);
      dispatch({
        type: ACTIONS.SET_PUBLIC_DATA,
        events: Array.isArray(pubs) ? pubs.map(mapPublicacion) : [],
        categories: Array.isArray(cats) ? cats : [],
      });
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, error: err.message ?? 'No se pudieron cargar los planes.' });
      dispatch({ type: ACTIONS.SET_LOADING, loading: false });
    }
  }, []);

  useEffect(() => {
    loadPublicData();
  }, [loadPublicData]);

  // 2. Carga datos del usuario autenticado (y datos de empresa si aplica)
  useEffect(() => {
    dispatch({ type: ACTIONS.RESET_USER_DATA, emptyProfile: EMPTY_PROFILE, accountId: currentUser?.id ?? null });
    if (!currentUser) {
      return;
    }

    let cancelled = false;

    Promise.allSettled([
      categoriasApi.misIntereses(),
      favoritosApi.listar(),
      seguidosApi.listar(),
      inscripcionesApi.mias(),
      notificacionesApi.listar(),
    ]).then(([intRes, favRes, segRes, insRes, notRes]) => {
      if (cancelled) return;
      dispatch({
        type: ACTIONS.SET_USER_DATA,
        interests: intRes.status === 'fulfilled' && Array.isArray(intRes.value) ? intRes.value : [],
        favorites:
          favRes.status === 'fulfilled' && Array.isArray(favRes.value)
            ? favRes.value.map(mapPublicacion)
            : [],
        follows: segRes.status === 'fulfilled' && Array.isArray(segRes.value) ? segRes.value : [],
        inscripciones:
          insRes.status === 'fulfilled' && Array.isArray(insRes.value) ? insRes.value : [],
        userError: insRes.status === 'rejected' ? insRes.reason.message : null,
        notificaciones:
          notRes.status === 'fulfilled' && Array.isArray(notRes.value) ? notRes.value : [],
      });
    });

    if (currentUser.tipo === 'EMPRESA') {
      Promise.all([empresasApi.mio(), publicacionesApi.mias()])
        .then(([perfil, publicaciones]) => {
          if (!cancelled) dispatch({ type: ACTIONS.SET_BUSINESS_DATA, profile: mapPerfilEmpresa(perfil), ownEvents: publicaciones.map(mapPublicacion) });
        })
        .catch((err) => {
          if (!cancelled) dispatch({ type: ACTIONS.SET_BUSINESS_ERROR, error: err.message ?? 'No se pudieron cargar los datos de empresa.' });
        });
    } else {
      dispatch({ type: ACTIONS.SET_BUSINESS_DATA, profile: EMPTY_PROFILE, ownEvents: [] });
    }

    return () => {
      cancelled = true;
    };
  }, [currentUser, privateAttempt]);

  const refreshEvents = useCallback(async (params = {}) => {
    const pubs = await publicacionesApi.listar(params);
    const mapped = Array.isArray(pubs) ? pubs.map(mapPublicacion) : [];
    dispatch({ type: ACTIONS.SET_EVENTS, events: mapped });
    return mapped;
  }, []);

  const toggleFavorite = useCallback(
    async (idPublicacion) => {
      const id = Number(idPublicacion);
      const isFav = state.favorites.some((f) => f.id === id);
      if (isFav) {
        await favoritosApi.quitar(id);
        dispatch({
          type: ACTIONS.SET_FAVORITES,
          favorites: state.favorites.filter((f) => f.id !== id),
        });
      } else {
        await favoritosApi.agregar(id);
        const list = await favoritosApi.listar();
        dispatch({
          type: ACTIONS.SET_FAVORITES,
          favorites: Array.isArray(list) ? list.map(mapPublicacion) : [],
        });
      }
    },
    [state.favorites]
  );

  const toggleFollow = useCallback(
    async (idEmpresa) => {
      const id = Number(idEmpresa);
      const isFollowing = state.follows.some((f) => f.idEmpresa === id);
      if (isFollowing) {
        await seguidosApi.dejarDeSeguir(id);
        dispatch({
          type: ACTIONS.SET_FOLLOWS,
          follows: state.follows.filter((f) => f.idEmpresa !== id),
        });
      } else {
        await seguidosApi.seguir(id);
        const list = await seguidosApi.listar();
        dispatch({
          type: ACTIONS.SET_FOLLOWS,
          follows: Array.isArray(list) ? list : [],
        });
      }
    },
    [state.follows]
  );

  const toggleInterest = useCallback(
    async (categoriaId) => {
      const id = Number(categoriaId);
      const currentIds = state.interests.map((c) => c.id);
      const nextIds = currentIds.includes(id)
        ? currentIds.filter((item) => item !== id)
        : [...currentIds, id];
      await categoriasApi.guardarIntereses(nextIds);
      const updated = state.categories.filter((c) => nextIds.includes(c.id));
      dispatch({ type: ACTIONS.SET_INTERESTS, interests: updated });
      return updated;
    },
    [state.interests, state.categories]
  );

  const book = useCallback(async (idPublicacion) => {
    let item;
    try { item = await inscripcionesApi.crear(Number(idPublicacion)); }
    catch (err) { if (err.status !== 409) throw err; }

    const list = await inscripcionesApi.mias();
    dispatch({
      type: ACTIONS.SET_INSCRIPCIONES,
      inscripciones: Array.isArray(list) ? list : [],
    });
    // Refresca el catálogo para actualizar cuposOcupados
    loadPublicData();
    return item ?? list.find((i) => i.idPublicacion === Number(idPublicacion));
  }, [loadPublicData]);

  const cancelBooking = useCallback(
    async (idInscripcion) => {
      await inscripcionesApi.cancelar(idInscripcion);
      dispatch({
        type: ACTIONS.SET_INSCRIPCIONES,
        inscripciones: state.inscripciones.map((i) => i.idInscripcion === idInscripcion ? { ...i, estado: 'cancelada' } : i),
      });
      loadPublicData();
    },
    [state.inscripciones, loadPublicData]
  );

  const createEvent = useCallback(async (payload) => {
    const created = await publicacionesApi.crear(payload);
    const mapped = mapPublicacion(created);
    dispatch({ type: ACTIONS.ADD_OWN_EVENT, event: mapped });
    return mapped;
  }, []);

  const markNotificationRead = useCallback(
    async (id) => {
      await notificacionesApi.marcarLeida(id);
      dispatch({
        type: ACTIONS.SET_NOTIFICACIONES,
        notificaciones: state.notificaciones.map((n) =>
          n.id === id ? { ...n, leida: true } : n
        ),
      });
    },
    [state.notificaciones]
  );

  const saveProfile = useCallback(async (profile) => {
    const updated = await empresasApi.actualizarPresentacion({
      nombreComercial: profile.name,
      descripcion: profile.description,
      colorPrincipal: profile.color,
    });
    const mapped = mapPerfilEmpresa(updated);
    dispatch({ type: ACTIONS.SAVE_PROFILE, profile: mapped });
    return mapped;
  }, []);

  const saveFullProfile = useCallback(async (datos) => {
    const updated = await empresasApi.actualizarPerfil(datos);
    const mapped = mapPerfilEmpresa(updated);
    dispatch({ type: ACTIONS.SAVE_PROFILE, profile: mapped });
    return mapped;
  }, []);

  const actions = useMemo(
    () => ({
      loadPublicData,
      retryPrivateData,
      refreshEvents,
      toggleFavorite,
      toggleFollow,
      toggleInterest,
      book,
      cancelBooking,
      createEvent,
      markNotificationRead,
      saveProfile,
      saveFullProfile,
    }),
    [
      loadPublicData,
      retryPrivateData,
      refreshEvents,
      toggleFavorite,
      toggleFollow,
      toggleInterest,
      book,
      cancelBooking,
      createEvent,
      markNotificationRead,
      saveProfile,
      saveFullProfile,
    ]
  );

  // Never show private data left by the previous account, even for one render.
  const visibleState = state.accountId === (currentUser?.id ?? null) ? state : {
    ...state, interests: [], favorites: [], follows: [], inscripciones: [], notificaciones: [],
    ownEvents: [], profile: EMPTY_PROFILE, userLoading: Boolean(currentUser), businessLoading: true,
  };
  const value = { state: visibleState, ...actions };
  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}
