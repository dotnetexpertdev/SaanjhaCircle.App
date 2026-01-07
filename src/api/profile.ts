import { useQuery } from '@tanstack/react-query';
import apiClient from './client';

export const useProfile = () => {
    return useQuery({
        queryKey: ['profile', 'me'],
        queryFn: async () => {
            const response = await apiClient.get('/profiles/me');
            return response.data;
        },
    });
};

export const useMyItems = () => {
    return useQuery({
        queryKey: ['items', 'my'],
        queryFn: async () => {
            const response = await apiClient.get('/items/me');
            return response.data;
        },
    });
};
