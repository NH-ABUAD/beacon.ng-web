import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/client';

export function useSystemLogs() {
  return useQuery({
    queryKey: ['system-logs'],
    queryFn: async () => {
      const response = await apiClient.get('/dashboard/logs/');
      return response.data.results;
    },
  });
}