import { ReactNode } from 'react';
import { Text as RNText, StyleSheet, TextProps } from 'react-native';

/** Turkish uppercase: "i" must become "İ" (plain toUpperCase turns "Giriş" into "GIRIŞ"). */
function toTurkishUpper(node: ReactNode): ReactNode {
  if (typeof node === 'string') return node.replace(/i/g, 'İ').toUpperCase();
  if (Array.isArray(node)) return node.map(toTurkishUpper);
  return node;
}

/**
 * Drop-in for React Native's Text. RN's `textTransform: 'uppercase'` ignores locale,
 * unlike the web's CSS with lang="tr", so uppercase styles are applied here instead.
 */
export function Text({ style, children, ...props }: TextProps) {
  if (StyleSheet.flatten(style)?.textTransform === 'uppercase') {
    return (
      <RNText {...props} style={[style, styles.noTransform]}>
        {toTurkishUpper(children)}
      </RNText>
    );
  }
  return (
    <RNText {...props} style={style}>
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  noTransform: {
    textTransform: 'none',
  },
});
