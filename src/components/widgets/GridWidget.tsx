import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GridProps } from '../../types/sdui';
import { COLORS } from '../../constants/config';

const { width } = Dimensions.get('window');

export function GridWidget({ props }: { props: GridProps }) {
  const columns = props.columns ?? 2;
  const gap = props.gap ?? 10;
  const cardWidth = (width - 32 - gap * (columns - 1)) / columns;

  return (
    <View style={[styles.grid, { gap }]}>
      {props.items.map((item, i) => (
        <GridCard key={i} item={item} width={cardWidth} delay={i * 80} />
      ))}
    </View>
  );
}

function GridCard({
  item, width: cardWidth, delay,
}: {
  item: GridProps['items'][0]; width: number; delay: number;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, delay, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, delay, useNativeDriver: true, tension: 60, friction: 8 }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        { width: cardWidth, opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      <View style={[styles.iconBg, { backgroundColor: item.color + '20' }]}>
        <Ionicons name={item.icon as any} size={22} color={item.color} />
      </View>
      <Text style={styles.value}>{item.value}</Text>
      <Text style={styles.label}>{item.label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconBg: {
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
  value: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 11,
    textAlign: 'center',
  },
});
