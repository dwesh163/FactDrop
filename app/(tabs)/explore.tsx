import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { StyleSheet } from 'react-native';

export default function TabTwoScreen() {
    return (
        <ThemedView style={styles.container}>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="title">About</ThemedText>
            </ThemedView>
            <ThemedText style={styles.description}>
                FactDrop delivers random fun facts from around the world.
                Tap anywhere on the home screen to discover something new!
            </ThemedText>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleContainer: {
        marginBottom: 20,
    },
    description: {
        textAlign: 'center',
        fontSize: 16,
        lineHeight: 24,
        maxWidth: '80%',
    },
});
