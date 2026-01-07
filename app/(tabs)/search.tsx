import { Search, SlidersHorizontal } from 'lucide-react-native';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';

export default function SearchScreen() {
    const [query, setQuery] = useState('');

    return (
        <View style={styles.container}>
            <View style={styles.searchHeader}>
                <View style={styles.searchBar}>
                    <Search size={20} color={colors.textSecondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search for books, plants, toys..."
                        value={query}
                        onChangeText={setQuery}
                    />
                </View>
                <TouchableOpacity style={styles.filterBtn}>
                    <SlidersHorizontal size={20} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                <View style={styles.recentRow}>
                    {['Indoor Plants', 'Baby Clothes', 'Fiction Books'].map(s => (
                        <TouchableOpacity key={s} style={styles.recentChip}>
                            <Text style={styles.recentText}>{s}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>Browse Categories</Text>
                <View style={styles.grid}>
                    {['Home', 'Garden', 'Kids', 'Books', 'Tools', 'Gaming'].map(c => (
                        <TouchableOpacity key={c} style={styles.categoryCard}>
                            <View style={styles.catIcon} />
                            <Text style={styles.catName}>{c}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    searchHeader: {
        flexDirection: 'row',
        padding: spacing.md,
        backgroundColor: colors.white,
        alignItems: 'center',
        gap: spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        paddingHorizontal: spacing.md,
        height: 48,
        borderRadius: 24,
        gap: 8,
    },
    searchInput: {
        flex: 1,
        ...typography.body,
    },
    filterBtn: {
        padding: 12,
        backgroundColor: colors.surface,
        borderRadius: 24,
    },
    content: {
        padding: spacing.lg,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.md,
        marginTop: spacing.lg,
    },
    recentRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    recentChip: {
        paddingHorizontal: spacing.md,
        paddingVertical: 8,
        backgroundColor: colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
    },
    recentText: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: spacing.md,
    },
    categoryCard: {
        width: '47%',
        backgroundColor: colors.white,
        padding: spacing.lg,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
        marginBottom: spacing.sm,
    },
    catIcon: {
        width: 60,
        height: 60,
        backgroundColor: colors.surface,
        borderRadius: 30,
        marginBottom: 8,
    },
    catName: {
        ...typography.body,
        fontWeight: '700',
    },
});
