import React from 'react';
import { Text } from 'react-native';
import { TextProps } from '../../types/sdui';
import { COLORS } from '../../constants/config';

export function TextWidget({ props }: { props: TextProps }) {
  return (
    <Text
      style={{
        color: props.color ?? COLORS.text,
        fontSize: props.size ?? 15,
        fontWeight: (props.weight as any) ?? '400',
        textAlign: props.align ?? 'left',
        textTransform: props.uppercase ? 'uppercase' : 'none',
        letterSpacing: props.letterSpacing ?? 0,
        lineHeight: (props.size ?? 15) * 1.6,
      }}
    >
      {props.content}
    </Text>
  );
}
