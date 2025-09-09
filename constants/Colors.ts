/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
    light: {
        text: '#11181C',
        background: '#fff',
        tint: tintColorLight,
        icon: '#687076',
        tabIconDefault: '#687076',
        tabIconSelected: tintColorLight,
        cardBackground: '#fff',
        titleText: '#374151',
        factText: '#4B5563',
        hintText: '#6B7280',
        backgroundColors: [
            '#FFE5E5',
            '#E5F2FF',
            '#E5FFE5',
            '#FFF5E5',
            '#F5E5FF',
            '#FFFFE5',
            '#E5FFFF',
            '#FFE5F5',
        ],
    },
    dark: {
        text: '#ECEDEE',
        background: '#151718',
        tint: tintColorDark,
        icon: '#9BA1A6',
        tabIconDefault: '#9BA1A6',
        tabIconSelected: tintColorDark,
        cardBackground: '#1F2937',
        titleText: '#F3F4F6',
        factText: '#D1D5DB',
        hintText: '#9CA3AF',
        backgroundColors: [
            '#4B1B1B',
            '#1B2A4B',
            '#1B4B1B',
            '#4B2F1B',
            '#2F1B4B',
            '#4B4B1B',
            '#1B4B4B',
            '#4B1B2F',
        ],
    },
};
