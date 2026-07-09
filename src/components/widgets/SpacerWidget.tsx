import React from 'react';
import { View } from 'react-native';
import { SpacerProps } from '../../types/sdui';

export function SpacerWidget({ props }: { props: SpacerProps }) {
  return <View style={{ height: props.height }} />;
}
