import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import type { GalleryItem } from '../types';

export const galleryKeys = {
  all:  ['gallery'] as const,
  list: () => [...galleryKeys.all, 'list'] as const,
};

export function useGallery() {
  return useQuery<GalleryItem[]>({
    queryKey: galleryKeys.list(),
    queryFn:  () => api.get('/gallery').then(r => r.data),
    staleTime: 1000 * 60 * 5,
  });
}

export function useCreateGalleryItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { imageUrl: string; title?: string; description?: string }) =>
      api.post('/gallery', data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: galleryKeys.all }),
  });
}

export function useUpdateGalleryItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string; imageUrl?: string; title?: string; description?: string }) =>
      api.put(`/gallery/${id}`, data).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: galleryKeys.all }),
  });
}

export function useDeleteGalleryItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/gallery/${id}`).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: galleryKeys.all }),
  });
}
