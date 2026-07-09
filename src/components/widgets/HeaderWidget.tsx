import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { HeaderProps } from '../../types/sdui';
import { COLORS } from '../../constants/config';

export function HeaderWidget({ props }: { props: HeaderProps }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{props.title}</Text>
      {props.subtitle && <Text style={styles.subtitle}>{props.subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 8 },
  title: { color: COLORS.text, fontSize: 26, fontWeight: '800' },
  subtitle: { color: COLORS.textSecondary, fontSize: 14, marginTop: 4 },
});
