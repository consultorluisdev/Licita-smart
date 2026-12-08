import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { THEME, TYPEOF_THEME } from '../react-native-theme';

interface InputProps {
  label?: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  disabled?: boolean;
  type?: 'text' | 'password' | 'email' | 'number';
  style?: any;
  inputStyle?: any;
  containerStyle?: any;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  disabled = false,
  type = 'text',
  style,
  inputStyle,
  containerStyle,
  ...rest
}) => {
  const theme = TYPEOF_THEME();

  return (
    <View style={[
      styles.container,
      containerStyle,
      !disabled && {
        backgroundColor: theme.colors.white,
        borderColor: theme.colors.border,
      },
      disabled && {
        opacity: 0.7,
        backgroundColor: theme.colors.background,
      },
    ]}>
      {label && (
        <Text style={styles.label}>
          {label}
        </Text>
      )}
      <TextInput
        style={[
          styles.input,
          inputStyle,
          !disabled && {
            color: theme.colors.textPrimary,
            borderColor: theme.colors.border,
          },
          disabled && {
            color: theme.colors.textDisabled,
          },
        ]}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textDisabled}
        value={value}
        onChangeText={onChangeText}
        disabled={disabled}
        secureTextEntry={secureTextEntry}
        type={type}
        {...rest}
      />
    </View>
  );
};

Input.defaultProps = {
  type: 'text',
  disabled: false,
};

const styles = {
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#5F6368',
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
};

export default Input;