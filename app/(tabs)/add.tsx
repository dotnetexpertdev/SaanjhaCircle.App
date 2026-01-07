import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Camera, ChevronRight, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useCategories, useSubCategories } from '../../src/api/categories';
import { useCreateItem } from '../../src/api/items';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';
import { uploadImage } from '../../src/utils/storage';

export default function AddItemScreen() {
    const router = useRouter();
    const [images, setImages] = useState<string[]>([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [mainCategory, setMainCategory] = useState<any>(null);
    const [subCategory, setSubCategory] = useState<any>(null);
    const [condition, setCondition] = useState('good');
    const [listingType, setListingType] = useState('swap');
    const [loading, setLoading] = useState(false);

    const { data: categories } = useCategories();
    const { data: subCategories } = useSubCategories(mainCategory?.id);
    const createItemMutation = useCreateItem();

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsMultipleSelection: true,
            quality: 0.7,
            selectionLimit: 5 - images.length,
        });

        if (!result.canceled) {
            setImages([...images, ...result.assets.map(a => a.uri)]);
        }
    };

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        if (!title || !mainCategory || !subCategory || images.length === 0) {
            Alert.alert('Missing Info', 'Please fill all fields and add at least one photo.');
            return;
        }

        setLoading(true);
        try {
            // 1. Upload Images
            const imageUrls = await Promise.all(
                images.map(async (uri, i) => {
                    const path = `item_${Date.now()}_${i}.jpg`;
                    return await uploadImage(uri, path);
                })
            );

            // 2. Create Item
            await createItemMutation.mutateAsync({
                title,
                description,
                main_category_id: mainCategory.id,
                sub_category_id: subCategory.id,
                condition,
                listing_type: listingType,
                images: imageUrls,
            });

            Alert.alert('Success', 'Your item is now listed!', [
                { text: 'OK', onPress: () => router.replace('/(tabs)/home') }
            ]);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to list item');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.sectionTitle}>Add Photos (up to 5)</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
                {images.map((uri, index) => (
                    <View key={index} style={styles.imageWrapper}>
                        <Image source={{ uri }} style={styles.imagePreview} />
                        <TouchableOpacity style={styles.removeIcon} onPress={() => removeImage(index)}>
                            <X size={16} color={colors.white} />
                        </TouchableOpacity>
                    </View>
                ))}
                {images.length < 5 && (
                    <TouchableOpacity style={styles.addPhotoButton} onPress={pickImage}>
                        <Camera size={30} color={colors.primary} />
                        <Text style={styles.addPhotoText}>Add Photo</Text>
                    </TouchableOpacity>
                )}
            </ScrollView>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    placeholder="What are you giving away?"
                    value={title}
                    onChangeText={setTitle}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Description (Optional)</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Tell more about the item..."
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    numberOfLines={4}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Listing Type</Text>
                <View style={styles.row}>
                    <TouchableOpacity
                        style={[styles.typeButton, listingType === 'swap' && styles.activeType]}
                        onPress={() => setListingType('swap')}
                    >
                        <Text style={[styles.typeText, listingType === 'swap' && styles.activeTypeText]}>Swap</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.typeButton, listingType === 'donation' && styles.activeType]}
                        onPress={() => setListingType('donation')}
                    >
                        <Text style={[styles.typeText, listingType === 'donation' && styles.activeTypeText]}>Donation</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Condition</Text>
                <View style={styles.row}>
                    {['like_new', 'good', 'used'].map(c => (
                        <TouchableOpacity
                            key={c}
                            style={[styles.conditionChip, condition === c && styles.activeCondition]}
                            onPress={() => setCondition(c)}
                        >
                            <Text style={[styles.chipText, condition === c && styles.activeChipText]}>
                                {c.replace('_', ' ')}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <TouchableOpacity
                style={styles.selectRow}
                onPress={() => {
                    // In a real app, this would open a picker or modal
                    // For now, let's assume we pick the first one if available
                    if (categories?.length > 0) setMainCategory(categories[0]);
                }}
            >
                <View>
                    <Text style={styles.label}>Main Category</Text>
                    <Text style={styles.selection}>{mainCategory?.name || 'Select Category'}</Text>
                </View>
                <ChevronRight size={20} color={colors.textSecondary} />
            </TouchableOpacity>

            {mainCategory && (
                <TouchableOpacity
                    style={styles.selectRow}
                    onPress={() => {
                        if (subCategories?.length > 0) setSubCategory(subCategories[0]);
                    }}
                >
                    <View>
                        <Text style={styles.label}>Sub Category</Text>
                        <Text style={styles.selection}>{subCategory?.name || 'Select Subcategory'}</Text>
                    </View>
                    <ChevronRight size={20} color={colors.textSecondary} />
                </TouchableOpacity>
            )}

            <TouchableOpacity
                style={[styles.submitButton, loading && styles.disabledButton]}
                onPress={handleSubmit}
                disabled={loading}
            >
                {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.submitButtonText}>List Item</Text>}
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.lg,
        paddingBottom: 40,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.md,
    },
    imageScroll: {
        marginBottom: spacing.xl,
    },
    imageWrapper: {
        position: 'relative',
        marginRight: spacing.md,
    },
    imagePreview: {
        width: 100,
        height: 100,
        borderRadius: 12,
    },
    removeIcon: {
        position: 'absolute',
        top: -8,
        right: -8,
        backgroundColor: colors.error,
        borderRadius: 12,
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: colors.white,
    },
    addPhotoButton: {
        width: 100,
        height: 100,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: colors.primary,
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary + '10',
    },
    addPhotoText: {
        ...typography.caption,
        color: colors.primary,
        marginTop: 4,
        fontWeight: 'bold',
    },
    inputGroup: {
        marginBottom: spacing.xl,
    },
    label: {
        ...typography.bodySmall,
        fontWeight: '700',
        color: colors.text,
        marginBottom: spacing.xs,
    },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: spacing.md,
        ...typography.body,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    row: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    typeButton: {
        flex: 1,
        padding: spacing.md,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        alignItems: 'center',
        backgroundColor: colors.white,
    },
    activeType: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    typeText: {
        ...typography.body,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    activeTypeText: {
        color: colors.white,
    },
    conditionChip: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
        alignItems: 'center',
        backgroundColor: colors.white,
    },
    activeCondition: {
        backgroundColor: colors.secondary,
        borderColor: colors.secondary,
    },
    chipText: {
        ...typography.caption,
        fontWeight: '700',
        color: colors.textSecondary,
        textTransform: 'capitalize',
    },
    activeChipText: {
        color: colors.white,
    },
    selectRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    selection: {
        ...typography.body,
        color: colors.primary,
        fontWeight: '600',
    },
    submitButton: {
        backgroundColor: colors.primary,
        padding: spacing.lg,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: spacing.xl,
    },
    disabledButton: {
        opacity: 0.6,
    },
    submitButtonText: {
        ...typography.button,
        color: colors.white,
        fontSize: 18,
    },
});
