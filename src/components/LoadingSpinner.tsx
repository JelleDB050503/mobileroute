import React from 'react';
import { ActivityIndicator, View, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/spacing';

interface LoadingSpinnerProps {
  /** Size of spinner: 'small' | 'large' */
  size?: 'small' | 'large';
  /** Color of spinner (defaults to gold) */
  color?: string;
  /** Overlay 'fullscreen' vult hele scherm, 'center' is inline */
  mode?: 'fullscreen' | 'center';
  /** Optional container style */
  containerStyle?: ViewStyle;
}

/**
 * Reusable loading spinner component
 *
 * Features:
 * - Full-screen overlay mode or inline center mode
 * - Customizable size and color
 * - Consistent styling across app
 *
 * @example
 * // Full-screen overlay
 * <LoadingSpinner mode="fullscreen" />
 *
 * // Inline centered
 * <LoadingSpinner mode="center" size="small" />
 */
const LoadingSpinner = ({
  size = 'large',
  color = COLORS.PRIMARY_GOLD,
  mode = 'fullscreen',
  containerStyle,
}: LoadingSpinnerProps) => {
  if (mode === 'fullscreen') {
    return (
      <View style={[styles.fullscreenContainer, containerStyle]}>
        <ActivityIndicator size={size} color={color} />
      </View>
    );
  }

  // Center/inline mode
  return (
    <View style={[styles.centerContainer, containerStyle]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

export default LoadingSpinner;

const styles = StyleSheet.create({
  fullscreenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BG_DARK,
  },

  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
});

