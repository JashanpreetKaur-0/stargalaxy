export type MomentCategory = 'Gratitude' | 'Milestones' | 'Quiet Joy' | 'Connection';

export interface MomentReflection {
  id: string;
  author: string;
  message: string;
  timestamp: string;
}

export interface StarMoment {
  id: string;
  title: string;
  story: string;
  author: string;
  location: string;
  category: MomentCategory;
  timestamp: string;
  createdAtIso: string;
  starlightCount: number;
  /** Sky map coordinates (percentage 8-92) */
  coords: {
    x: number;
    y: number;
  };
  /** Visual star magnitude (1 = subtle, 3 = bright) */
  magnitude: 1 | 2 | 3;
  isUserCreated?: boolean;
  reflections?: MomentReflection[];
}

export interface CreateMomentInput {
  title: string;
  story: string;
  category: MomentCategory;
  author?: string;
  location?: string;
  magnitude?: 1 | 2 | 3;
}

export interface UpdateMomentInput {
  title?: string;
  story?: string;
  category?: MomentCategory;
  author?: string;
  location?: string;
}

export interface CreateReflectionInput {
  author?: string;
  message: string;
}

export interface MomentsQueryParams {
  category?: 'All' | MomentCategory;
  search?: string;
  sort?: 'newest' | 'starlight';
}

export interface StarlightToggleResponse {
  id: string;
  liked: boolean;
  starlightCount: number;
}

export interface DataSourceInfo {
  mode: 'api' | 'preview-mock';
  apiBaseUrl: string | null;
}
