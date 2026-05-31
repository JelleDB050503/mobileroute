import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { COLORS } from '../constants/colors';
import { FONT_SIZE } from '../constants/spacing';

/**
 * Herbruikbaar Text-component (HOC) dat het aangepaste lettertype toepast.
 * Gebruik dit overal i.p.v. de standaard <Text> component.
 */
const BasicText = (props: TextProps) => (
  <Text {...props} style={[styles.tekst, props.style]}>
    {props.children}
  </Text>
);

export default BasicText;

const styles = StyleSheet.create({
  tekst: {
    fontFamily: 'Lora_400Regular',
    color: COLORS.TEXT_PRIMARY,
    fontSize: FONT_SIZE.body,
  },
});
