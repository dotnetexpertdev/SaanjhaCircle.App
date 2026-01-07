import { useRouter } from 'expo-router';
import { Filter, Map } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNearbyItems } from '../../src/api/items';
import { ItemCard } from '../../src/components/ItemCard';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';

export default function HomeScreen() {
    const router = useRouter();
    const [radius, setRadius] = useState(10);
    const { data: items, isLoading, refetch, isRefetching } = useNearbyItems(radius);

    const renderItem = ({ item }: { item: any }) => (
        <ItemCard
            item={item}
            onPress={() => router.push({ pathname: '/(modals)/item-details', params: { id: item.id } })}
        />
    );

    const renderSkeleton = () => (
        <View style={styles.skeletonContainer}>
            {[1, 2, 3, 4].map((i) => (
                <View key={i} style={styles.skeletonCard} />
            ))}
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.filterSection}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipContainer}>
                    {['1km', '5km', '10km', '25km', '50km'].map((r) => (
                        <TouchableOpacity
                            key={r}
                            style={[styles.chip, radius === parseInt(r) && styles.activeChip]}
                            onPress={() => setRadius(parseInt(r))}
                        >
                            <Text style={[styles.chipText, radius === parseInt(r) && styles.activeChipText]}>{r}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
                <TouchableOpacity style={styles.iconButton}>
                    <Filter size={20} color={colors.primary} />
                </TouchableOpacity>
            </View>

            {isLoading && !isRefetching ? (
                renderSkeleton()
            ) : (
                <FlatList
                    data={items}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.listContent}
                    columnWrapperStyle={styles.columnWrapper}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={colors.primary} />
                    }
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No items found nearby.</Text>
                            <Text style={styles.emptySubtext}>Try increasing the search radius.</Text>
                        </View>
                    }
                />
            )}

            <TouchableOpacity style={styles.mapFab} onPress={() => { }}>
                <Map size={24} color={colors.white} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    filterSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    chipContainer: {
        gap: spacing.sm,
        paddingRight: spacing.md,
    },
    chip: {
        paddingHorizontal: spacing.md,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    activeChip: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    chipText: {
        ...typography.caption,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    activeChipText: {
        color: colors.white,
    },
    iconButton: {
        padding: spacing.sm,
        backgroundColor: colors.surface,
        borderRadius: 12,
    },
    listContent: {
        padding: spacing.md,
        paddingBottom: 100,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    skeletonContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: spacing.md,
        justifyContent: 'space-between',
    },
    skeletonCard: {
        width: '48%',
        height: 220,
        backgroundColor: colors.surface,
        borderRadius: 20,
        marginBottom: spacing.md,
    },
    emptyContainer: {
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
    mapFab: {
        position: 'absolute',
        bottom: spacing.lg,
        right: spacing.lg,
        backgroundColor: colors.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 6,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
});
