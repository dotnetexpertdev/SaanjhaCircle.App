import { useQuery } from '@tanstack/react-query';
import apiClient from './client';

export const useCategories = () => {
    return useQuery({
        queryKey: ['categories'],
        queryFn: async () => {
            const response = await apiClient.get('/categories/');
            return response.data;
        },
    });
};

export const useSubCategories = (mainCategoryId: string) => {
    return useQuery({
        queryKey: ['subcategories', mainCategoryId],
        queryFn: async () => {
            const response = await apiClient.get(`/categories/${mainCategoryId}/subcategories`);
            return response.data;
        },
        enabled: !!mainCategoryId,
    });
};
