import React from 'react';
import { SDUIComponent } from '../../types/sdui';
import { BannerWidget } from '../widgets/BannerWidget';
import { HeaderWidget } from '../widgets/HeaderWidget';
import { TextWidget } from '../widgets/TextWidget';
import { CardWidget } from '../widgets/CardWidget';
import { ButtonWidget } from '../widgets/ButtonWidget';
import { GridWidget } from '../widgets/GridWidget';
import { SpacerWidget } from '../widgets/SpacerWidget';
import { DividerWidget } from '../widgets/DividerWidget';

interface Props {
  component: SDUIComponent;
}

export function ComponentRenderer({ component }: Props) {
  const { type, props } = component;

  switch (type) {
    case 'banner':
      return <BannerWidget props={props as any} />;
    case 'header':
      return <HeaderWidget props={props as any} />;
    case 'text':
      return <TextWidget props={props as any} />;
    case 'card':
      return <CardWidget props={props as any} />;
    case 'button':
      return <ButtonWidget props={props as any} />;
    case 'grid':
      return <GridWidget props={props as any} />;
    case 'spacer':
      return <SpacerWidget props={props as any} />;
    case 'divider':
      return <DividerWidget props={props as any} />;
    default:
      return null;
  }
}
