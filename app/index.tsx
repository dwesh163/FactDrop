import { useColorScheme } from '@/hooks/useColorScheme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Colors } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock as TapClick } from 'lucide-react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Animated, Dimensions, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';

const { height, width } = Dimensions.get('window');

interface FunFact {
    id: string;
    text: string;
    source: string;
    source_url: string;
    language: string;
    permalink: string;
}

export default function FactsScreen() {
    const [currentFact, setCurrentFact] = useState<string>('Tap anywhere to discover an amazing fact!');
    const [loading, setLoading] = useState(false);
    const [fadeAnim] = useState(new Animated.Value(1));
    const [scaleAnim] = useState(new Animated.Value(1));

    const colorScheme = useColorScheme() ?? 'light';
    const titleColor = useThemeColor({}, 'titleText') as string;
    const factTextColor = useThemeColor({}, 'factText') as string;
    const hintTextColor = useThemeColor({}, 'hintText') as string;
    const iconColor = useThemeColor({}, 'icon') as string;
    const gradientColors = Colors[colorScheme].gradientColors as [string, string];

    const fetchFunFact = useCallback(async () => {
        if (loading) return;

        setLoading(true);

        try {
            const response = await fetch('https://uselessfacts.jsph.pl/random.json?language=en');
            const data: FunFact = await response.json();

            Animated.parallel([
                Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
                Animated.timing(scaleAnim, { toValue: 0.95, duration: 150, useNativeDriver: true })
            ]).start(() => {
                setCurrentFact(data.text);
                
                Animated.parallel([
                    Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
                    Animated.timing(scaleAnim, { toValue: 1, duration: 300, useNativeDriver: true })
                ]).start();
            });
        } catch {
        } finally {
            setLoading(false);
        }
    }, [loading, fadeAnim, scaleAnim]);

    const handlePress = () => {
        if (loading) return;
        fetchFunFact();
    };

    useEffect(() => {
        const loadInitialFact = async () => {
            try {
                const response = await fetch('https://uselessfacts.jsph.pl/random.json?language=en');
                const data: FunFact = await response.json();
                setCurrentFact(data.text);
            } catch {
            }
        };
        loadInitialFact();
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            <LinearGradient
                colors={gradientColors}
                style={styles.gradient}
            >
                <Pressable
                    style={styles.touchArea}
                    onPress={handlePress}
                    android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
                >
                    <View style={styles.content}>
                        <View style={styles.header}>
                            <Text style={[styles.title, { color: titleColor }]}>Random Facts</Text>
                        </View>

                        <Animated.View
                            style={[
                                styles.factContainer,
                                { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
                            ]}
                        >
                            <Text style={[styles.factText, { color: factTextColor }]}>{currentFact}</Text>
                        </Animated.View>

                        <View style={styles.instructionContainer}>
                            <View style={styles.instructionRow}>
                                <TapClick size={24} color={iconColor} strokeWidth={2} />
                                <Text style={[styles.instructionText, { color: hintTextColor }]}>Tap anywhere for a new fact</Text>
                            </View>
                        </View>
                    </View>
                </Pressable>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
    },
    touchArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 80,
        paddingBottom: 60,
        width: '100%',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        textAlign: 'center',
        letterSpacing: -0.5,
    },
    factContainer: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 24,
        padding: 32,
        marginHorizontal: 16,
        minHeight: height * 0.3,
        minWidth: width * 0.8,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 8,
    },
    factText: {
        fontSize: 24,
        textAlign: 'center',
        lineHeight: 36,
        fontWeight: '600',
        letterSpacing: -0.3,
    },
    instructionContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    instructionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    instructionText: {
        fontSize: 16,
        marginLeft: 8,
        fontWeight: '500',
    },
});
