import { MOCK_PREVIEW_MOMENTS } from '../mocks/momentsMock';
import {
  CreateMomentInput,
  CreateReflectionInput,
  MomentReflection,
  MomentsQueryParams,
  StarMoment,
  StarlightToggleResponse,
  UpdateMomentInput,
} from '../types/moment';
import { API_BASE_URL, API_ENDPOINTS, apiRequest } from './apiConfig';

const STORAGE_MOMENTS_KEY = 'starspace.moments.v1';
const STORAGE_LIKED_KEY = 'starspace.liked.v1';

export interface MomentsService {
  listMoments(params?: MomentsQueryParams): Promise<StarMoment[]>;
  getMomentById(id: string): Promise<StarMoment | null>;
  createMoment(input: CreateMomentInput): Promise<StarMoment>;
  updateMoment(id: string, input: UpdateMomentInput): Promise<StarMoment | null>;
  deleteMoment(id: string): Promise<void>;
  toggleStarlight(id: string): Promise<StarlightToggleResponse>;
  addReflection(momentId: string, input: CreateReflectionInput): Promise<MomentReflection>;
  listLikedIds(): Promise<string[]>;
}

function readStoredMoments(): StarMoment[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_MOMENTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as StarMoment[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((m) => ({
          ...m,
          createdAtIso: m.createdAtIso ?? new Date().toISOString(),
          reflections: Array.isArray(m.reflections) ? m.reflections : [],
        }));
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return MOCK_PREVIEW_MOMENTS;
}

function writeStoredMoments(moments: StarMoment[]): void {
  try {
    window.localStorage.setItem(STORAGE_MOMENTS_KEY, JSON.stringify(moments));
  } catch {
    // Ignore storage write errors
  }
}

function readStoredLikedIds(): Set<string> {
  try {
    const saved = window.localStorage.getItem(STORAGE_LIKED_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as string[];
      if (Array.isArray(parsed)) return new Set(parsed);
    }
  } catch {
    // Ignore storage read errors
  }
  return new Set();
}

function writeStoredLikedIds(ids: Set<string>): void {
  try {
    window.localStorage.setItem(STORAGE_LIKED_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage write errors
  }
}

function filterAndSortMoments(moments: StarMoment[], params?: MomentsQueryParams): StarMoment[] {
  let result = [...moments];

  if (params?.category && params.category !== 'All') {
    result = result.filter((m) => m.category === params.category);
  }

  if (params?.search?.trim()) {
    const q = params.search.trim().toLowerCase();
    result = result.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.story.toLowerCase().includes(q) ||
        m.author.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q)
    );
  }

  if (params?.sort === 'starlight') {
    result.sort((a, b) => b.starlightCount - a.starlightCount);
  }

  return result;
}

export const momentsService: MomentsService = {
  async listMoments(params?: MomentsQueryParams): Promise<StarMoment[]> {
    if (API_BASE_URL) {
      const query = new URLSearchParams();
      if (params?.category && params.category !== 'All') query.set('category', params.category);
      if (params?.search) query.set('search', params.search);
      if (params?.sort) query.set('sort', params.sort);
      const qs = query.toString();
      return apiRequest<StarMoment[]>(`${API_ENDPOINTS.moments}${qs ? `?${qs}` : ''}`);
    }

    return filterAndSortMoments(readStoredMoments(), params);
  },

  async getMomentById(id: string): Promise<StarMoment | null> {
    if (API_BASE_URL) {
      return apiRequest<StarMoment>(API_ENDPOINTS.momentById(id));
    }

    const found = readStoredMoments().find((m) => m.id === id);
    return found ?? null;
  },

  async createMoment(input: CreateMomentInput): Promise<StarMoment> {
    if (API_BASE_URL) {
      return apiRequest<StarMoment>(API_ENDPOINTS.moments, {
        method: 'POST',
        body: JSON.stringify(input),
      });
    }

    const newMoment: StarMoment = {
      id: `star-user-${Date.now()}`,
      title: input.title.trim(),
      story: input.story.trim(),
      author: input.author?.trim() || 'Anonymous Stargazer',
      location: input.location?.trim() || 'Somewhere Under the Sky',
      category: input.category,
      timestamp: 'Just now',
      createdAtIso: new Date().toISOString(),
      starlightCount: 1,
      coords: {
        x: Math.floor(14 + Math.random() * 72),
        y: Math.floor(16 + Math.random() * 68),
      },
      magnitude: input.magnitude ?? 3,
      isUserCreated: true,
      reflections: [],
    };

    const next = [newMoment, ...readStoredMoments()];
    writeStoredMoments(next);
    return newMoment;
  },

  async updateMoment(id: string, input: UpdateMomentInput): Promise<StarMoment | null> {
    if (API_BASE_URL) {
      return apiRequest<StarMoment>(API_ENDPOINTS.momentById(id), {
        method: 'PATCH',
        body: JSON.stringify(input),
      });
    }

    let updated: StarMoment | null = null;
    const next = readStoredMoments().map((m) => {
      if (m.id !== id) return m;
      updated = {
        ...m,
        ...(input.title !== undefined ? { title: input.title.trim() } : {}),
        ...(input.story !== undefined ? { story: input.story.trim() } : {}),
        ...(input.category !== undefined ? { category: input.category } : {}),
        ...(input.author !== undefined
          ? { author: input.author.trim() || 'Anonymous Stargazer' }
          : {}),
        ...(input.location !== undefined
          ? { location: input.location.trim() || 'Somewhere Under the Sky' }
          : {}),
      };
      return updated;
    });

    writeStoredMoments(next);
    return updated;
  },

  async deleteMoment(id: string): Promise<void> {
    if (API_BASE_URL) {
      await apiRequest<void>(API_ENDPOINTS.momentById(id), { method: 'DELETE' });
      return;
    }

    const next = readStoredMoments().filter((m) => m.id !== id);
    writeStoredMoments(next);

    const liked = readStoredLikedIds();
    if (liked.delete(id)) {
      writeStoredLikedIds(liked);
    }
  },

  async toggleStarlight(id: string): Promise<StarlightToggleResponse> {
    if (API_BASE_URL) {
      return apiRequest<StarlightToggleResponse>(API_ENDPOINTS.toggleStarlight(id), {
        method: 'POST',
      });
    }

    const liked = readStoredLikedIds();
    const currentlyLiked = liked.has(id);
    if (currentlyLiked) {
      liked.delete(id);
    } else {
      liked.add(id);
    }
    writeStoredLikedIds(liked);

    let nextCount = 0;
    const nextMoments = readStoredMoments().map((m) => {
      if (m.id !== id) return m;
      nextCount = Math.max(0, m.starlightCount + (currentlyLiked ? -1 : 1));
      return { ...m, starlightCount: nextCount };
    });
    writeStoredMoments(nextMoments);

    return {
      id,
      liked: !currentlyLiked,
      starlightCount: nextCount,
    };
  },

  async addReflection(
    momentId: string,
    input: CreateReflectionInput
  ): Promise<MomentReflection> {
    if (API_BASE_URL) {
      return apiRequest<MomentReflection>(API_ENDPOINTS.reflections(momentId), {
        method: 'POST',
        body: JSON.stringify(input),
      });
    }

    const reflection: MomentReflection = {
      id: `ref-${Date.now()}`,
      author: input.author?.trim() || 'Fellow Stargazer',
      message: input.message.trim(),
      timestamp: 'Just now',
    };

    const next = readStoredMoments().map((m) => {
      if (m.id !== momentId) return m;
      return {
        ...m,
        reflections: [reflection, ...(m.reflections ?? [])],
      };
    });

    writeStoredMoments(next);
    return reflection;
  },

  async listLikedIds(): Promise<string[]> {
    if (API_BASE_URL) {
      return apiRequest<string[]>(`${API_ENDPOINTS.myMoments}/liked`);
    }
    return Array.from(readStoredLikedIds());
  },
};
