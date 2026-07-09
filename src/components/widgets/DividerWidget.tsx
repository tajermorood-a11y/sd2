import React from 'react';
import { View } from 'react-native';
import { DividerProps } from '../../types/sdui';
import { COLORS } from '../../constants/config';

export function DividerWidget({ props }: { props: DividerProps }) {
  return (
    <View
      style={{
        height: 1,
        backgroundColor: props.color ?? COLORS.border,
        marginVertical: props.marginVertical ?? 8,
      }}
    />
  );
}
