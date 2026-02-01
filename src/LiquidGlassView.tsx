import { ViewProps, requireNativeComponent } from 'react-native';
import React from 'react';

const LiquidGlassButtonViewNative = requireNativeComponent('LiquidGlassButtonView');

interface LiquidGlassViewProps extends ViewProps {
  refraction?: number;
  magnification?: number;
  offsetX?: number;
  offsetY?: number;
}

export const LiquidGlassView = (props: LiquidGlassViewProps) => {
  return <LiquidGlassButtonViewNative {...props} />;
};
