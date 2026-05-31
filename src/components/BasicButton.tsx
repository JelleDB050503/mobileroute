import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import BasicText from './BasicText';
import { COLORS } from '../constants/colors';
import { SPACING, BORDER_RADIUS, COMPONENT_SIZES, FONT_SIZE, FONT_WEIGHT } from '../constants/spacing';

interface BasicButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primair' | 'secundair' | 'gevaar';
}

/**
 * Herbruikbare knop met drie varianten.
 */
const BasicButton = ({
  label,
  variant = 'primair',
  style,
  ...rest
}: BasicButtonProps) => (
  <TouchableOpacity
    style={[styles.knop, styles[variant], style]}
    activeOpacity={0.8}
    {...rest}
  >
    <BasicText style={styles.label}>{label}</BasicText>
  </TouchableOpacity>
);

export default BasicButton;

const styles = StyleSheet.create({
  knop: {
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    minHeight: COMPONENT_SIZES.BUTTON_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: COLORS.TEXT_LIGHT,
    fontSize: FONT_SIZE.body,
    fontFamily: 'Lora_600SemiBold',
  },
  primair: {
    backgroundColor: COLORS.PRIMARY_GOLD,
  },
  secundair: {
    backgroundColor: COLORS.BUTTON_SECONDARY_BG,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY_GOLD,
  },
  gevaar: {
    backgroundColor: COLORS.ERROR,
  },
});
