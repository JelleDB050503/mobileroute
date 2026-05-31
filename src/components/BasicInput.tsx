import React from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import BasicText from './BasicText';
import { COLORS } from '../constants/colors';
import { SPACING, BORDER_RADIUS, COMPONENT_SIZES, FONT_SIZE } from '../constants/spacing';

interface BasicInputProps extends TextInputProps {
  /** Label text displayed above input */
  label?: string;
  /** Error message displayed below input (shows red border + text if present) */
  error?: string;
  /** Container style override */
  containerStyle?: ViewStyle;
}

/**
 * Herbruikbaar TextInput component (HOC)
 * Biedt consistente styling, error handling, en label display
 *
 * Features:
 * - Consistent border, padding, background styling
 * - Label above input
 * - Error message below input (rood)
 * - Red border when error present
 * - TouchableOpacity-style focus/blur styling
 *
 * @example
 * <BasicInput
 *   label="E-mailadres"
 *   placeholder="jelle@example.com"
 *   value={email}
 *   onChangeText={setEmail}
 *   error={errors.email}
 *   keyboardType="email-address"
 * />
 */
const BasicInput = ({
  label,
  error,
  containerStyle,
  style,
  placeholderTextColor,
  ...rest
}: BasicInputProps) => {
  // Determine border color based on error state
  const borderColor = error ? COLORS.ERROR : COLORS.BORDER;

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Label (optional) */}
      {label && <BasicText style={styles.label}>{label}</BasicText>}

      {/* TextInput */}
      <TextInput
        style={[
          styles.input,
          { borderColor: borderColor },
          style,
        ]}
        placeholderTextColor={placeholderTextColor || COLORS.TEXT_DISABLED}
        {...rest}
      />

      {/* Error message (optional) */}
      {error && <BasicText style={styles.errorText}>{error}</BasicText>}
    </View>
  );
};

export default BasicInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },

  label: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: SPACING.sm,
    fontFamily: 'Lora_600SemiBold',
  },

  input: {
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    height: COMPONENT_SIZES.INPUT_HEIGHT,
    backgroundColor: COLORS.INPUT_BG,
    color: COLORS.TEXT_PRIMARY,
    fontSize: FONT_SIZE.body,
    fontFamily: 'Lora_400Regular',
  },

  errorText: {
    color: COLORS.ERROR,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
    fontFamily: 'Lora_400Regular',
  },
});

