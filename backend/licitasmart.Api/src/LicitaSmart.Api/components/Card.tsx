import React from 'react';
import { View, StyleSheet } from 'react-native';
import { THEME, TYPEOF_THEME } from '../react-native-theme';

interface CardProps {
  children: React.ReactNode;
  style?: any;
  elevation?: 'sm' | 'md' | 'lg';
  shadowColor?: string;
  shadowOpacity?: number;
  shadowOffset?: { width: number; height: number };
  shadowRadius?: number;
  backgroundColor?: string;
  padding?: number;
  margin?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  elevation = 'md',
  shadowColor: propShadowColor,
  shadowOpacity: propShadowOpacity,
  shadowOffset: propShadowOffset,
  shadowRadius: propShadowRadius,
  backgroundColor: propBackgroundColor,
  padding = 16,
  margin,
  ...rest
}) => {
  const theme = TYPEOF_THEME();

  const shadowConfig = theme.shadows[elevation] || theme.shadows.md;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: propBackgroundColor || theme.colors.cardBackground,
          ...rest,
        },
        {
          ...(propShadowColor && { shadowColor: propShadowColor }),
          ...(propShadowOpacity && { shadowOpacity: propShadowOpacity }),
          ...(propShadowOffset && { shadowOffset: propShadowOffset }),
          ...(propShadowRadius && { shadowRadius: propShadowRadius }),
          ...(elevation && {
            elevation: elevation === 'sm' ? 1 : elevation === 'md' ? 4 : 8,
          }),
        },
        style,
      ]}>
        {children}
      </View>
  );
};

const styles = {
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    marginVertical: 8,
  },
};

Card.defaultProps = {
  elevation: 'md' as 'sm' | 'md' | 'lg',
  padding: 16,
};

export default Card;