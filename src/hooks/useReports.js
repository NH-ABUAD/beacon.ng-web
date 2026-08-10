import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import { toast } from "sonner";

export function useReports({ status, search } = {}) {
  return useQuery({
    queryKey: ['reports', { status, search }],
    queryFn: async () => {
      const params = {};
      if (status && status !== 'All') params.status = status;
      if (search) params.search = search;

      const response = await apiClient.get('/reports/', { params });
      return response.data;
    },
  });
}

export function useVerifyReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.post(`/reports/${id}/verify/`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      toast.success("Report verified.");
    },
    onError: () => {
      toast.error("Couldn't verify report. Try again.");
    },
  });
}

export function useRejectReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.post(`/reports/${id}/reject/`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      toast.success("Report rejected.");
    },
    onError: () => {
      toast.error("Couldn't reject report. Try again.");
    },
  });
}

export function useFlagReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const response = await apiClient.patch(`/reports/${id}/status/`, {
        status: 'Under Investigation',
        note: 'Flagged by admin.',
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      toast.success("Report flagged for investigation.");
    },
    onError: () => {
      toast.error("Couldn't flag report. Try again.");
    },
  });
}

export function useReport(id) {
  return useQuery({
    queryKey: ['reports', id],
    queryFn: async () => {
      const response = await apiClient.get(`/reports/${id}/`);
      return response.data;
    },
    enabled: !!id,
  });
}