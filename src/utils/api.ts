/**
 * 口味校准系统 API 客户端（五维版）
 */

const BASE = '/api/taste';

export type TasteDim = 'spicy' | 'sweet' | 'sour' | 'bitter' | 'salty';

export interface AnchorFood {
  anchor_id: string;
  name: string;
  description: string;
  objective_spicy: number;
  objective_sweet: number;
  objective_sour: number;
  objective_bitter: number;
  objective_salty: number;
  primary_dim: TasteDim;
}

export interface DimStats {
  mean: number;
  stddev: number;
  count: number;
  calibrated: boolean;
  slope: number;
  intercept: number;
}

export interface TasteProfile {
  userId: string;
  nickname: string;
  createdAt: string;
  dimensions: Record<TasteDim, DimStats & { recentRawScores: number[] }>;
}

const api = {
  getAnchorFoods(): Promise<{ anchors: AnchorFood[] }> {
    return fetch(`${BASE}/anchor-foods`).then((r) => r.json());
  },

  submitAnchorCalibrate(
    userId: string,
    ratings: { anchorId: string; scores: Record<TasteDim, number> }[]
  ) {
    return fetch(`${BASE}/anchor-calibrate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ratings }),
    }).then((r) => r.json());
  },

  getZScoreParams(userId: string): Promise<{ userId: string; dimensions: Record<TasteDim, DimStats> }> {
    return fetch(`${BASE}/user-zscore/${userId}`).then((r) => r.json());
  },

  normalizeRating(userId: string, dim: TasteDim, rawScore: number) {
    return fetch(`${BASE}/normalize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, dim, rawScore }),
    }).then((r) => r.json());
  },

  predict(userId: string, targetScore: number, dim?: TasteDim, tolerance = 5) {
    return fetch(`${BASE}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, dim, targetScore, tolerance }),
    }).then((r) => r.json());
  },

  submitRating(data: {
    userId: string;
    foodId: string;
    ratings: Record<TasteDim, number>;
  }) {
    return fetch(`${BASE}/rate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => r.json());
  },

  getProfile(userId: string): Promise<TasteProfile> {
    return fetch(`${BASE}/profile/${userId}`).then((r) => r.json());
  },

  reset() {
    return fetch(`${BASE}/reset`, { method: 'POST' }).then((r) => r.json());
  },
};

export default api;
