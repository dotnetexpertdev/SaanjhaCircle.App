import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from './client';

export const useMySwaps = () => {
    return useQuery({
        queryKey: ['swaps', 'my'],
        queryFn: async () => {
            const response = await apiClient.get('/swaps/');
            return response.data;
        },
    });
};

export const useCreateSwapRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (swapData: any) => {
            const response = await apiClient.post('/swaps/', swapData);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['swaps'] });
        },
    });
};

export const useUpdateSwapStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, status }: { id: string, status: string }) => {
            const response = await apiClient.patch(`/swaps/${id}`, { status });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['swaps'] });
        },
    });
};
