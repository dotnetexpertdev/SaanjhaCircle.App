import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { Home, MapPin, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import apiClient from '../../src/api/client';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';
import { typography } from '../../src/theme/typography';

export default function OnboardingScreen() {
    const router = useRouter();
    const [fullName, setFullName] = useState('');
    const [societyName, setSocietyName] = useState('');
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [address, setAddress] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [locLoading, setLocLoading] = useState(false);

    async function getLocation() {
        setLocLoading(true);
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission denied', 'Allow location access to find nearby swaps');
            setLocLoading(false);
            return;
        }

        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);

        let reverse = await Location.reverseGeocodeAsync({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
        });

        if (reverse.length > 0) {
            setAddress(reverse[0]);
        }
        setLocLoading(false);
    }

    async function saveProfile() {
        if (!fullName || !location) {
            Alert.alert('Missing Info', 'Please provide your name and location');
            return;
        }

        setLoading(true);
        try {
            const profileData = {
                full_name: fullName,
                country: address?.country || 'India',
                city: address?.city || address?.region || 'Unknown',
                postcode: address?.postalCode || '000000',
                society_name: societyName,
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                profile_image_url: null,
            };

            await apiClient.post('/profiles/', profileData);
            router.replace('/(tabs)/home');
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.detail || 'Failed to save profile');
        } finally {
            setLoading(false);
        }
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Complete Your Profile</Text>
            <Text style={styles.subtitle}>Help your neighbors trust you by providing accurate information</Text>

            <View style={styles.inputContainer}>
                <View style={styles.labelRow}>
                    <User size={18} color={colors.primary} />
                    <Text style={styles.label}>Full Name</Text>
                </View>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Rahul Sharma"
                    value={fullName}
                    onChangeText={setFullName}
                />
            </View>

            <View style={styles.inputContainer}>
                <View style={styles.labelRow}>
                    <Home size={18} color={colors.primary} />
                    <Text style={styles.label}>Society / Apartment Name (Optional)</Text>
                </View>
                <TextInput
                    style={styles.input}
                    placeholder="e.g. Green Valley Apts"
                    value={societyName}
                    onChangeText={setSocietyName}
                />
            </View>

            <View style={styles.locationSection}>
                <TouchableOpacity style={styles.locationButton} onPress={getLocation} disabled={locLoading}>
                    <MapPin size={20} color={colors.white} />
                    <Text style={styles.locationButtonText}>
                        {locLoading ? 'Detecting...' : location ? 'Location Detected' : 'Detect My Location'}
                    </Text>
                </TouchableOpacity>

                {address && (
                    <View style={styles.addressDisplay}>
                        <Text style={styles.addressText}>
                            {address.name}, {address.district}, {address.city}, {address.postalCode}
                        </Text>
                    </View>
                )}
            </View>

            <TouchableOpacity
                style={[styles.saveButton, (loading || !location || !fullName) && styles.saveButtonDisabled]}
                onPress={saveProfile}
                disabled={loading || !location || !fullName}
            >
                {loading ? (
                    <ActivityIndicator color={colors.white} />
                ) : (
                    <Text style={styles.saveButtonText}>Start Swapping</Text>
                )}
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: spacing.lg,
        backgroundColor: colors.background,
        flexGrow: 1,
        paddingTop: 60,
    },
    title: {
        ...typography.h2,
        color: colors.text,
        fontFamily: 'Inter_700Bold',
    },
    subtitle: {
        ...typography.body,
        color: colors.textSecondary,
        marginTop: spacing.sm,
        marginBottom: spacing.xl,
    },
    inputContainer: {
        marginBottom: spacing.lg,
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xs,
        gap: spacing.xs,
    },
    label: {
        ...typography.bodySmall,
        fontWeight: '600',
        color: colors.text,
    },
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: spacing.md,
        ...typography.body,
    },
    locationSection: {
        marginBottom: spacing.xl,
    },
    locationButton: {
        backgroundColor: colors.secondary,
        padding: spacing.md,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
    },
    locationButtonText: {
        ...typography.button,
        color: colors.white,
    },
    addressDisplay: {
        marginTop: spacing.sm,
        padding: spacing.md,
        backgroundColor: colors.surface,
        borderRadius: 12,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: colors.border,
    },
    addressText: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
    saveButton: {
        backgroundColor: colors.primary,
        padding: spacing.lg,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 'auto',
        marginBottom: spacing.lg,
    },
    saveButtonDisabled: {
        opacity: 0.5,
    },
    saveButtonText: {
        ...typography.button,
        color: colors.white,
        fontSize: 18,
    },
});
