import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import { toast } from "sonner";

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await apiClient.get('/auth/users/');
      return response.data;
    },
  });
}

export function useSuspendUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId }) => {
      const response = await apiClient.patch(`/auth/users/${userId}/suspend/`);
      return response.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success(
        variables.action === "suspend" ? "User suspended." : "User reactivated."
      );
    },
    onError: () => {
      toast.error("Couldn't update user status. Try again.");
    },
  });
}