import React from 'react';
import { Text as RNText, TextProps, StyleSheet, Platform } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

export function Text({
  style,
  maxFontSizeMultiplier = 1.0,
  textBreakStrategy = 'simple',
  ...props
}: TextProps) {
  return (
    <RNText
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      textBreakStrategy={Platform.OS === 'android' ? textBreakStrategy : undefined}
      style={[styles.base, style]}
      {...props}
    />
  );
}

export function TitleText({ style, ...props }: TextProps) {
  return (
    <Text
      maxFontSizeMultiplier={1.0}
      style={[styles.title, style]}
      {...props}
    />
  );
}

export function SubtitleText({ style, ...props }: TextProps) {
  return (
    <Text
      maxFontSizeMultiplier={1.0}
      style={[styles.subtitle, style]}
      {...props}
    />
  );
}

export function BodyText({ style, ...props }: TextProps) {
  return (
    <Text
      maxFontSizeMultiplier={1.2}
      style={[styles.body, style]}
      {...props}
    />
  );
}

export function ButtonText({ style, ...props }: TextProps) {
  return (
    <Text
      maxFontSizeMultiplier={1.0}
      style={[styles.button, style]}
      {...props}
    />
  );
}

export function CaptionText({ style, ...props }: TextProps) {
  return (
    <Text
      maxFontSizeMultiplier={1.2}
      style={[styles.caption, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
  title: {
    fontSize: moderateScale(22, 0.3),
    fontFamily: 'Montserrat_800ExtraBold',
  },
  subtitle: {
    fontSize: moderateScale(18, 0.3),
    fontFamily: 'Montserrat_700Bold',
  },
  body: {
    fontSize: moderateScale(15, 0.3),
    fontFamily: 'Montserrat_600SemiBold',
  },
  button: {
    fontSize: moderateScale(16, 0.3),
    fontFamily: 'Montserrat_700Bold',
  },
  caption: {
    fontSize: moderateScale(13, 0.3),
    fontFamily: 'Montserrat_500Medium',
  },
});

export default Text;
