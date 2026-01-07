import { decode } from 'base64-arraybuffer';
import * as FileSystem from 'expo-file-system';
import { supabase } from '../api/supabase';

export const uploadImage = async (uri: string, path: string) => {
    const base64 = await FileSystem.readAsStringAsync(uri, { encoding: 'base64' });
    const contentType = 'image/jpeg';

    const { data, error } = await supabase.storage
        .from('items')
        .upload(path, decode(base64), { contentType });

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
        .from('items')
        .getPublicUrl(data.path);

    return publicUrl;
};
