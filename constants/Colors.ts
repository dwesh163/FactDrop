/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
    light: {
        text: '#2D3748',
        background: '#F7FAFC',
        tint: tintColorLight,
        icon: '#FFFFFF',
        titleText: '#FFFFFF',
        factText: '#FFFFFF',
        hintText: 'rgba(255, 255, 255, 0.8)',
        gradientColors: ['#4facfe', '#00f2fe'],
    },
    dark: {
        text: '#E2E8F0',
        background: '#1A202C',
        tint: tintColorDark,
        icon: '#FFFFFF',
        titleText: '#FFFFFF',
        factText: '#FFFFFF',
        hintText: 'rgba(255, 255, 255, 0.8)',
        gradientColors: ['#2D1B69', '#11998e'],
    },
};
