import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useMyItems } from '../../src/api/profile';
import { useCreateSwapRequest } from '../../src/api/swaps';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';

export default function SwapRequestScreen() {
    const { id, type } = useLocalSearchParams<{ id: string, type: string }>();
    const router = useRouter();
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const { data: myItems, isLoading: itemsLoading } = useMyItems();
    const createRequestMutation = useCreateSwapRequest();

    const isSwap = type === 'swap';

    const handleSubmit = async () => {
        if (isSwap && !selectedItemId) {
            Alert.alert('Selection Required', 'Please select an item to offer in exchange.');
            return;
        }

        setLoading(true);
        try {
            await createRequestMutation.mutateAsync({
                requested_item_id: id,
                offered_item_id: selectedItemId,
                message,
            });

            Alert.alert('Request Sent', 'The owner will be notified. You can chat once they accept.', [
                { text: 'OK', onPress: () => router.dismissAll() }
            ]);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to send request');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>{isSwap ? 'Offer a Swap' : 'Request Donation'}</Text>

            {isSwap && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Select your item to offer</Text>
                    {itemsLoading ? (
                        <ActivityIndicator color={colors.primary} />
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.myItemsList}>
                            {myItems?.map((item: any) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[styles.myItemCard, selectedItemId === item.id && styles.selectedItem]}
                                    onPress={() => setSelectedItemId(item.id)}
                                >
                                    <Image source={{ uri: item.images?.[0]?.image_url }} style={styles.myItemImage} />
                                    <Text style={styles.myItemTitle} numberOfLines={1}>{item.title}</Text>
                                    {selectedItemId === item.id && (
                                        <View style={styles.checkBadge}>
                                            <Check size={12} color={colors.white} />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                            {myItems?.length === 0 && (
                                <TouchableOpacity style={styles.addFirstItem} onPress={() => router.push('/(tabs)/add')}>
                                    <Text style={styles.addFirstItemText}>+ List an item first</Text>
                                </TouchableOpacity>
                            )}
                        </ScrollView>
                    )}
                </View>
            )}

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Message (Optional)</Text>
                <TextInput
                    style={styles.messageInput}
                    placeholder="Hi! I am interested in this item..."
                    value={message}
                    onChangeText={setMessage}
                    multiline
                    numberOfLines={4}
                />
            </View>

            <TouchableOpacity
                style={[styles.submitButton, loading && styles.disabledButton]}
                onPress={handleSubmit}
                disabled={loading}
            >
                {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.submitButtonText}>Send Request</Text>}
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
    },
    title: {
        ...typography.h2,
        marginBottom: spacing.xl,
        fontFamily: 'Inter_700Bold',
    },
    section: {
        marginBottom: spacing.xxl,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.md,
    },
    myItemsList: {
        paddingVertical: spacing.sm,
    },
    myItemCard: {
        width: 120,
        marginRight: spacing.md,
        borderRadius: 16,
        backgroundColor: colors.white,
        padding: 8,
        borderWidth: 2,
        borderColor: 'transparent',
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    selectedItem: {
        borderColor: colors.primary,
    },
    myItemImage: {
        width: '100%',
        height: 100,
        borderRadius: 8,
        marginBottom: 8,
    },
    myItemTitle: {
        ...typography.bodySmall,
        fontWeight: '600',
        textAlign: 'center',
    },
    checkBadge: {
        position: 'absolute',
        top: 4,
        right: 4,
        backgroundColor: colors.primary,
        borderRadius: 10,
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addFirstItem: {
        width: 120,
        height: 140,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.md,
    },
    addFirstItemText: {
        ...typography.bodySmall,
        color: colors.primary,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    messageInput: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: spacing.md,
        height: 120,
        textAlignVertical: 'top',
        ...typography.body,
        borderWidth: 1,
        borderColor: colors.border,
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
