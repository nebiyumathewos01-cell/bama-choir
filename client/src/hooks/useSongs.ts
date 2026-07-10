import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import type { Song, SongsResponse } from '../types';

// ── Query keys ──────────────────────────
export const songKeys = {
  all:    ['songs'] as const,
  list:   (search?: string) => [...songKeys.all, 'list', search] as const,
  detail: (id: string)      => [...songKeys.all, 'detail', id]  as const,
};

// ── Fetch all songs (list view) ──────────
export function useSongs(search = '') {
  return useQuery<SongsResponse>({
    queryKey:  songKeys.list(search),
    queryFn:   () =>
      api.get('/songs', { params: search ? { search, limit: 200 } : { limit: 200 } })
         .then(r => r.data),
    staleTime: 1000 * 60 * 5, // 5 min
  });
}

// ── Fetch single song ────────────────────
export function useSong(id: string) {
  return useQuery<Song>({
    queryKey: songKeys.detail(id),
    queryFn:  () => api.get(`/songs/${id}`).then(r => r.data),
    enabled:  !!id,
    staleTime: 1000 * 60 * 10,
  });
}

// ── Create song ──────────────────────────
export function useCreateSong() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { title: string; lyrics: string; isPinned?: boolean }) =>
      api.post('/songs', data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: songKeys.all }),
  });
}

// ── Update song ──────────────────────────
export function useUpdateSong() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string; title?: string; lyrics?: string; isPinned?: boolean; order?: number }) =>
      api.put(`/songs/${id}`, data).then(r => r.data),
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: songKeys.all });
      qc.invalidateQueries({ queryKey: songKeys.detail(vars.id) });
    },
  });
}

// ── Delete song ──────────────────────────
export function useDeleteSong() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/songs/${id}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: songKeys.all }),
  });
}

// ── Toggle pin ───────────────────────────
export function useTogglePin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.put(`/songs/${id}/pin`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: songKeys.all }),
  });
}
