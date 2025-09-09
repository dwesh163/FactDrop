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
        icon: '#4A5568',
        tabIconDefault: '#4A5568',
        tabIconSelected: tintColorLight,
        cardBackground: '#FFFFFF',
        titleText: '#1A202C',
        factText: '#4A5568',
        hintText: '#718096',
        backgroundColors: [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            'linear-gradient(135deg, #30cfd0 0%, #91a7ff 100%)',
            'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
            'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        ],
        gradientColors: ['#8B5CF6', '#3B82F6'],
    },
    dark: {
        text: '#E2E8F0',
        background: '#1A202C',
        tint: tintColorDark,
        icon: '#A0AEC0',
        tabIconDefault: '#A0AEC0',
        tabIconSelected: tintColorDark,
        cardBackground: '#2D3748',
        titleText: '#F7FAFC',
        factText: '#E2E8F0',
        hintText: '#A0AEC0',
        backgroundColors: [
            'linear-gradient(135deg, #2D3748 0%, #4A5568 100%)',
            'linear-gradient(135deg, #553C9A 0%, #6B46C1 100%)',
            'linear-gradient(135deg, #065F46 0%, #047857 100%)',
            'linear-gradient(135deg, #7C2D12 0%, #DC2626 100%)',
            'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
            'linear-gradient(135deg, #701A75 0%, #A21CAF 100%)',
            'linear-gradient(135deg, #0F766E 0%, #0D9488 100%)',
            'linear-gradient(135deg, #A16207 0%, #D97706 100%)',
        ],
        gradientColors: ['#1E3A8A', '#7C3AED'],
    },
};
