import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { THEME, TYPEOF_THEME } from '../react-native-theme';

type ButtonType = 'default' | 'text' | 'outline';

interface ButtonProps {
  title: string;
  type?: ButtonType;
  onPress: () => void;
  disabled?: boolean;
  style?: any;
  width?: number;
  height?: number;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  type = 'default',
  onPress,
  disabled = false,
  style,
  width,
  height: heightProp,
  ...rest
}) => {
  const theme = TYPEOF_THEME();

  const buttonHeight = heightProp || 40;
  const buttonWidth = width || undefined;

  const styles = StyleSheet.create({
    container: {
      height: buttonHeight,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 120,
      ...rest,
    },
    textButton: {
      height: buttonHeight,
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

  const isDisabled = disabled || false;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.container,
        type === 'default' && styles.container,
        type === 'text' && styles.textButton,
        type === 'outline' && styles.textButton,
        !disabled && {
          backgroundColor: theme.colors.primary,
        },
        !disabled && type !== 'text' && type !== 'outline' && {
          backgroundColor: theme.colors.primary,
        },
        disabled && {
          opacity: 0.5,
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <Text
        style={[
          {
            color: disabled ? theme.colors.textDisabled : theme.colors.textColorDisabled,
            fontSize: theme.typography.fontSize.md,
            fontWeight: theme.typography.fontWeight.medium,
          },
          disabled && { color: theme.colors.textColorDisabled }]}>
        {title}
      </Text>
    </Pressable>
  );
};

Button.defaultProps = {
  type: 'default' as ButtonType,
  disabled: false,
};

export default Button;