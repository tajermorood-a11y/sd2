import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ButtonProps } from '../../types/sdui';
import { COLORS } from '../../constants/config';
import { useSDUIStore } from '../../store/sduiStore';

export function ButtonWidget({ props }: { props: ButtonProps }) {
  const refreshScreen = useSDUIStore((s) => s.refreshScreen);

  const handlePress = () => {
    switch (props.action) {
      case 'refresh':
        refreshScreen('home');
        refreshScreen('settings');
        break;
      case 'navigate':
        if (props.screen) router.push(`/tabs/${props.screen}` as any);
        break;
      case 'alert':
        Alert.alert('تنبيه', props.message ?? '');
        break;
      case 'link':
        if (props.url) Linking.openURL(props.url);
        break;
    }
  };

  if (props.variant === 'outline') {
    return (
      <TouchableOpacity style={styles.outline} onPress={handlePress} activeOpacity={0.8}>
        <Text style={styles.outlineText}>{props.label}</Text>
      </TouchableOpacity>
    );
  }

  if (props.variant === 'ghost') {
    return (
      <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
        <Text style={styles.ghostText}>{props.label}</Text>
      </TouchableOpacity>
    );
  }

  // Solid / Gradient (default)
  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.85} style={styles.wrapper}>
      <LinearGradient
        colors={(props.gradient as [string, string]) ?? [COLORS.primary, COLORS.primary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.gradientText}>{props.label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: { borderRadius: 14, overflow: 'hidden' },
  gradient: { paddingVertical: 15, alignItems: 'center', justifyContent: 'center' },
  gradientText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  outline: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  outlineText: { color: COLORS.primary, fontSize: 15, fontWeight: '600' },
  ghostText: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center' },
});
