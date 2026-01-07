import { MapPin, Tag } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface ItemCardProps {
    item: any;
    onPress: () => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onPress }) => {
    const mainImage = item.images?.[0]?.image_url || 'https://via.placeholder.com/300';

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
            <Image source={{ uri: mainImage }} style={styles.image} />

            <View style={styles.badge}>
                <Text style={styles.badgeText}>
                    {item.listing_type === 'swap' ? '📍 Swap' : '🎁 Donate'}
                </Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>

                <View style={styles.infoRow}>
                    <Tag size={14} color={colors.primary} />
                    <Text style={styles.category}>{item.condition.replace('_', ' ')}</Text>
                </View>

                <View style={styles.infoRow}>
                    <MapPin size={14} color={colors.textSecondary} />
                    <Text style={styles.location}>{item.society_name || 'Nearby'}</Text>
                    <Text style={styles.distance}> • {item.distance_km?.toFixed(1) || '0.5'} km</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        borderRadius: 20,
        marginBottom: spacing.md,
        overflow: 'hidden',
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        width: '48%',
    },
    image: {
        width: '100%',
        height: 150,
        backgroundColor: colors.surface,
    },
    badge: {
        position: 'absolute',
        top: spacing.sm,
        left: spacing.sm,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        color: colors.white,
        fontSize: 10,
        fontWeight: '700',
    },
    content: {
        padding: spacing.sm,
    },
    title: {
        ...typography.body,
        fontWeight: '700',
        color: colors.text,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 4,
    },
    category: {
        ...typography.caption,
        color: colors.primary,
        fontWeight: '600',
        textTransform: 'capitalize',
    },
    location: {
        ...typography.caption,
        color: colors.textSecondary,
        maxWidth: '60%',
    },
    distance: {
        ...typography.caption,
        color: colors.textSecondary,
        fontWeight: '700',
    },
});
