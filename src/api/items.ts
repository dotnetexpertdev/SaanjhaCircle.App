import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from './client';

export const useNearbyItems = (radius: number = 10) => {
    return useQuery({
        queryKey: ['items', 'nearby', radius],
        queryFn: async () => {
            const response = await apiClient.get('/items/nearby/', {
                params: { radius_km: radius },
            });
            return response.data;
        },
    });
};

export const useItemDetails = (id: string) => {
    return useQuery({
        queryKey: ['items', id],
        queryFn: async () => {
            const response = await apiClient.get(`/items/${id}`);
            return response.data;
        },
        enabled: !!id,
    });
};

export const useCreateItem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (itemData: any) => {
            const response = await apiClient.post('/items/', itemData);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['items'] });
        },
    });
};
