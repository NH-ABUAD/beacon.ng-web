import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';

export function useDashboardOverview() {
  return useQuery({
    queryKey: ['dashboard-overview'],
    queryFn: async () => {
      const response = await apiClient.get('/dashboard/overview/');
      return response.data;
    },
  });
}

export function useCrimeAnalytics() {
  return useQuery({
    queryKey: ['crime-analytics'],
    queryFn: async () => {
      const response = await apiClient.get('/dashboard/analytics/');
      return response.data;
    },
  });
}

export function useRecentReports() {
  return useQuery({
    queryKey: ['recent-reports'],
    queryFn: async () => {
      const response = await apiClient.get('/reports/recent/');
      return response.data;
    },
  });
}