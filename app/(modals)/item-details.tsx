import { useLocalSearchParams, useRouter } from 'expo-router';
import { Heart, MapPin, Tag, User } from 'lucide-react-native';
import React from 'react';
import { ActivityIndicator, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useItemDetails } from '../../src/api/items';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';

const { width } = Dimensions.get('window');

export default function ItemDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { data: item, isLoading } = useItemDetails(id!);

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (!item) return null;

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.carouselContainer}>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                    >
                        {item.images?.length > 0 ? (
                            item.images.map((img: any, index: number) => (
                                <Image key={index} source={{ uri: img.image_url }} style={styles.image} />
                            ))
                        ) : (
                            <Image source={{ uri: 'https://via.placeholder.com/600' }} style={styles.image} />
                        )}
                    </ScrollView>
                    <TouchableOpacity style={styles.favoriteButton}>
                        <Heart size={24} color={colors.white} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.headerRow}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{item.listing_type.toUpperCase()}</Text>
                        </View>
                        <Text style={styles.date}>{new Date(item.created_at).toLocaleDateString()}</Text>
                    </View>

                    <Text style={styles.title}>{item.title}</Text>

                    <View style={styles.metaRow}>
                        <View style={styles.metaItem}>
                            <Tag size={16} color={colors.primary} />
                            <Text style={styles.metaText}>{item.condition.replace('_', ' ')}</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <MapPin size={16} color={colors.textSecondary} />
                            <Text style={styles.metaText}>{item.society_name || 'Nearby'}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{item.description || 'No description provided.'}</Text>

                    <View style={styles.divider} />

                    <View style={styles.ownerCard}>
                        <View style={styles.ownerAvatar}>
                            <User size={30} color={colors.textSecondary} />
                        </View>
                        <View style={styles.ownerInfo}>
                            <Text style={styles.ownerLabel}>Listed By</Text>
                            <Text style={styles.ownerName}>Neighbor</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.ctaButton}
                    onPress={() => router.push({ pathname: '/(modals)/swap-request', params: { id: item.id, type: item.listing_type } })}
                >
                    <Text style={styles.ctaText}>
                        {item.listing_type === 'swap' ? 'Offer a Swap' : 'Request Donation'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    carouselContainer: {
        height: 350,
    },
    image: {
        width: width,
        height: 350,
        resizeMode: 'cover',
    },
    favoriteButton: {
        position: 'absolute',
        top: spacing.md,
        right: spacing.md,
        backgroundColor: 'rgba(0,0,0,0.3)',
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        padding: spacing.lg,
        backgroundColor: colors.white,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        marginTop: -32,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    badge: {
        backgroundColor: colors.primary + '20',
        paddingHorizontal: spacing.md,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        color: colors.primary,
        fontWeight: 'bold',
        fontSize: 12,
    },
    date: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    title: {
        ...typography.h2,
        color: colors.text,
        fontFamily: 'Inter_700Bold',
        marginBottom: spacing.md,
    },
    metaRow: {
        flexDirection: 'row',
        gap: spacing.lg,
        marginBottom: spacing.lg,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    metaText: {
        ...typography.bodySmall,
        color: colors.textSecondary,
        textTransform: 'capitalize',
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.lg,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.sm,
    },
    description: {
        ...typography.body,
        lineHeight: 24,
        color: colors.textSecondary,
    },
    ownerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 16,
        gap: spacing.md,
    },
    ownerAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    ownerInfo: {
        flex: 1,
    },
    ownerLabel: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    ownerName: {
        ...typography.body,
        fontWeight: '700',
    },
    footer: {
        padding: spacing.lg,
        backgroundColor: colors.white,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    ctaButton: {
        backgroundColor: colors.primary,
        padding: spacing.lg,
        borderRadius: 16,
        alignItems: 'center',
    },
    ctaText: {
        ...typography.button,
        color: colors.white,
        fontSize: 18,
    },
});
