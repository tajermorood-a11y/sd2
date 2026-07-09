import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CardProps } from '../../types/sdui';
import { COLORS } from '../../constants/config';

export function CardWidget({ props }: { props: CardProps }) {
  return (
    <View style={styles.card}>
      {props.icon && (
        <View style={[styles.iconBg, { backgroundColor: (props.iconColor ?? COLORS.primary) + '20' }]}>
          <Ionicons
            name={props.icon as any}
            size={22}
            color={props.iconColor ?? COLORS.primary}
          />
        </View>
      )}
      <View style={styles.text}>
        <Text style={styles.title}>{props.title}</Text>
        {props.subtitle && <Text style={styles.subtitle}>{props.subtitle}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconBg: {
    borderRadius: 12,
    padding: 10,
  },
  text: { flex: 1 },
  title: { color: COLORS.text, fontSize: 15, fontWeight: '600' },
  subtitle: { color: COLORS.textSecondary, fontSize: 13, marginTop: 3, lineHeight: 18 },
});
