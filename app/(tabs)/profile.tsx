import { useRouter } from 'expo-router';
import { Heart, LogOut, MapPin, Package, Settings } from 'lucide-react-native';
import React from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useMyItems, useProfile } from '../../src/api/profile';
import { useAuth } from '../../src/store/AuthContext';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';

export default function ProfileScreen() {
    const { signOut, user } = useAuth();
    const { data: profile } = useProfile();
    const { data: myItems } = useMyItems();
    const router = useRouter();

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: signOut },
        ]);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={{ uri: profile?.profile_image_url || 'https://via.placeholder.com/150' }}
                        style={styles.avatar}
                    />
                    <TouchableOpacity style={styles.editAvatar}>
                        <Settings size={16} color={colors.white} />
                    </TouchableOpacity>
                </View>
                <Text style={styles.name}>{profile?.full_name || 'My Profile'}</Text>
                <View style={styles.locationRow}>
                    <MapPin size={14} color={colors.textSecondary} />
                    <Text style={styles.location}>{profile?.society_name || 'Somewhere Nearby'}</Text>
                </View>
            </View>

            <View style={styles.statsRow}>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{myItems?.length || 0}</Text>
                    <Text style={styles.statLabel}>Items</Text>
                </View>
                <View style={[styles.statItem, styles.statBorder]}>
                    <Text style={styles.statNumber}>12</Text>
                    <Text style={styles.statLabel}>Swaps</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>5</Text>
                    <Text style={styles.statLabel}>Donations</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Manage</Text>
                <TouchableOpacity style={styles.menuItem} onPress={() => { }}>
                    <Package size={20} color={colors.text} />
                    <Text style={styles.menuText}>My Active Listings</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.menuItem} onPress={() => { }}>
                    <Heart size={20} color={colors.text} />
                    <Text style={styles.menuText}>Favorites</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
                    <LogOut size={20} color={colors.error} />
                    <Text style={[styles.menuText, { color: colors.error }]}>Logout</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <Text style={styles.versionText}>SaanjhaCircle v1.0.0</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        alignItems: 'center',
        paddingVertical: spacing.xl,
        backgroundColor: colors.white,
    },
    avatarContainer: {
        padding: 4,
        borderRadius: 60,
        borderWidth: 2,
        borderColor: colors.primary,
        marginBottom: spacing.md,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },
    editAvatar: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: colors.primary,
        padding: 8,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: colors.white,
    },
    name: {
        ...typography.h2,
        color: colors.text,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 4,
    },
    location: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        marginTop: spacing.sm,
        paddingVertical: spacing.lg,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.border,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statBorder: {
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: colors.border,
    },
    statNumber: {
        ...typography.h3,
        color: colors.primary,
    },
    statLabel: {
        ...typography.caption,
        color: colors.textSecondary,
        fontWeight: '600',
    },
    section: {
        marginTop: spacing.lg,
        paddingHorizontal: spacing.lg,
    },
    sectionTitle: {
        ...typography.bodySmall,
        fontWeight: 'bold',
        color: colors.textSecondary,
        marginBottom: spacing.md,
        textTransform: 'uppercase',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        padding: spacing.lg,
        borderRadius: 16,
        marginBottom: spacing.sm,
        gap: spacing.md,
    },
    logoutItem: {
        marginTop: spacing.md,
    },
    menuText: {
        ...typography.body,
        fontWeight: '600',
    },
    footer: {
        padding: spacing.xxl,
        alignItems: 'center',
    },
    versionText: {
        ...typography.caption,
        color: colors.textSecondary,
    },
});
