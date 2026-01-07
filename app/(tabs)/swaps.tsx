import { useRouter } from 'expo-router';
import { Check, Clock, MessageSquare, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Image, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useMySwaps, useUpdateSwapStatus } from '../../src/api/swaps';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';

export default function SwapsScreen() {
    const router = useRouter();
    const { data: swaps, isLoading, refetch, isRefetching } = useMySwaps();
    const updateStatusMutation = useUpdateSwapStatus();
    const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');

    // For demo, we split by some criteria. In real app, the API might distinguish them.
    // Assuming 'requester_id' is compared with logged in user.
    // For simplicity, let's just show all or split if data allows.

    const handleStatusChange = async (id: string, status: string) => {
        try {
            await updateStatusMutation.mutateAsync({ id, status });
        } catch (error) {
            console.error(error);
        }
    };

    const renderSwapItem = ({ item }: { item: any }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.itemPair}>
                    <Image source={{ uri: item.requested_item_image || 'https://via.placeholder.com/100' }} style={styles.itemImage} />
                    {item.offered_item_image && (
                        <>
                            <Clock size={16} color={colors.textSecondary} />
                            <Image source={{ uri: item.offered_item_image || 'https://via.placeholder.com/100' }} style={styles.itemImage} />
                        </>
                    )}
                </View>
                <View style={styles.statusBadge}>
                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                </View>
            </View>

            <View style={styles.cardContent}>
                <Text style={styles.swapTitle}>{item.requested_item_title}</Text>
                <Text style={styles.swapMessage} numberOfLines={2}>"{item.message || 'No message'}"</Text>
            </View>

            <View style={styles.cardActions}>
                {item.status === 'pending' && (
                    <View style={styles.actionRow}>
                        <TouchableOpacity
                            style={[styles.actionButton, styles.acceptButton]}
                            onPress={() => handleStatusChange(item.id, 'accepted')}
                        >
                            <Check size={18} color={colors.white} />
                            <Text style={styles.actionButtonText}>Accept</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.actionButton, styles.declineButton]}
                            onPress={() => handleStatusChange(item.id, 'declined')}
                        >
                            <X size={18} color={colors.textSecondary} />
                            <Text style={[styles.actionButtonText, { color: colors.textSecondary }]}>Decline</Text>
                        </TouchableOpacity>
                    </View>
                )}
                {item.status === 'accepted' && (
                    <TouchableOpacity
                        style={[styles.actionButton, styles.chatButton]}
                        onPress={() => router.push({ pathname: '/(modals)/chat', params: { id: item.id } })}
                    >
                        <MessageSquare size={18} color={colors.white} />
                        <Text style={styles.actionButtonText}>Chat with Neighbor</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return colors.warning;
            case 'accepted': return colors.success;
            case 'declined': return colors.error;
            default: return colors.textSecondary;
        }
    };

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'received' && styles.activeTab]}
                    onPress={() => setActiveTab('received')}
                >
                    <Text style={[styles.tabText, activeTab === 'received' && styles.activeTabText]}>Received</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'sent' && styles.activeTab]}
                    onPress={() => setActiveTab('sent')}
                >
                    <Text style={[styles.tabText, activeTab === 'sent' && styles.activeTabText]}>Sent</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={swaps}
                renderItem={renderSwapItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No swap requests yet.</Text>
                        <Text style={styles.emptySubtext}>Your community interactions will appear here.</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        padding: spacing.sm,
    },
    tab: {
        flex: 1,
        paddingVertical: spacing.md,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: colors.primary,
    },
    tabText: {
        ...typography.bodySmall,
        fontWeight: '700',
        color: colors.textSecondary,
    },
    activeTabText: {
        color: colors.primary,
    },
    list: {
        padding: spacing.md,
    },
    card: {
        backgroundColor: colors.white,
        borderRadius: 20,
        padding: spacing.md,
        marginBottom: spacing.md,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    itemPair: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    itemImage: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: colors.surface,
    },
    statusBadge: {
        backgroundColor: colors.surface,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    statusText: {
        ...typography.caption,
        fontWeight: '800',
        textTransform: 'uppercase',
    },
    cardContent: {
        marginBottom: spacing.md,
    },
    swapTitle: {
        ...typography.h3,
        fontSize: 18,
    },
    swapMessage: {
        ...typography.bodySmall,
        color: colors.textSecondary,
        fontStyle: 'italic',
        marginTop: 4,
    },
    cardActions: {
        marginTop: spacing.sm,
    },
    actionRow: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 12,
        gap: 8,
    },
    acceptButton: {
        backgroundColor: colors.secondary,
    },
    declineButton: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    chatButton: {
        backgroundColor: colors.primary,
    },
    actionButtonText: {
        ...typography.button,
        color: colors.white,
        fontSize: 14,
    },
    empty: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        ...typography.h3,
        color: colors.text,
    },
    emptySubtext: {
        ...typography.body,
        color: colors.textSecondary,
    },
});
