import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { RefreshCw } from 'lucide-react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';

interface FunFact {
    id: string;
    text: string;
    source: string;
    source_url: string;
    language: string;
    permalink: string;
}

export default function HomeScreen() {
    const [fact, setFact] = useState<FunFact | null>(null);
    const [loading, setLoading] = useState(false);
    const [backgroundColorIndex, setBackgroundColorIndex] = useState(0);

    const colorScheme = useColorScheme() ?? 'light';
    const cardBackground = useThemeColor({}, 'cardBackground');
    const titleText = useThemeColor({}, 'titleText');
    const factText = useThemeColor({}, 'factText');
    const hintText = useThemeColor({}, 'hintText');
    const iconColor = useThemeColor({}, 'icon');

    const backgroundColors = Colors[colorScheme].backgroundColors;
    const backgroundColor = backgroundColors[backgroundColorIndex];

    const fetchFunFact = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch('https://uselessfacts.jsph.pl/random.json?language=en');
            const data = await response.json();
            setFact(data);

            // Change background color randomly
            const randomIndex = Math.floor(Math.random() * backgroundColors.length);
            setBackgroundColorIndex(randomIndex);
        } catch (error) {
            console.error('Error fetching fun fact:', error);
        } finally {
            setLoading(false);
        }
    }, [backgroundColors]);

    useEffect(() => {
        fetchFunFact();
    }, [fetchFunFact]);

    return (
        <ThemedView style={[styles.container, { backgroundColor }]}>
            <TouchableOpacity
                style={styles.content}
                onPress={fetchFunFact}
                disabled={loading}
                activeOpacity={0.8}
            >
                <ThemedView style={[styles.card, { backgroundColor: cardBackground }]}>
                    <ThemedText style={[styles.title, { color: titleText }]}>Fun Fact!</ThemedText>

                    {loading ? (
                        <ActivityIndicator size="large" color={iconColor} style={styles.loader} />
                    ) : (
                        <ThemedText style={[styles.factText, { color: factText }]}>
                            {fact?.text || 'Tap to get a fun fact!'}
                        </ThemedText>
                    )}

                    <ThemedView style={styles.iconContainer}>
                        <RefreshCw
                            size={24}
                            color={iconColor}
                            style={{
                                transform: [{ rotate: loading ? '180deg' : '0deg' }]
                            }}
                        />
                        <ThemedText style={[styles.tapText, { color: hintText }]}>Tap anywhere for a new fact</ThemedText>
                    </ThemedView>
                </ThemedView>
            </TouchableOpacity>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 8,
        maxWidth: '90%',
        minHeight: 250,
        justifyContent: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    factText: {
        fontSize: 18,
        lineHeight: 26,
        textAlign: 'center',
        marginBottom: 30,
        fontWeight: '500',
    },
    iconContainer: {
        alignItems: 'center',
        marginTop: 10,
    },
    tapText: {
        fontSize: 14,
        marginTop: 8,
        textAlign: 'center',
    },
    loader: {
        marginVertical: 20,
    },
});
