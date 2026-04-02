import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

const CustomButton = ({ title, onPress, variant = 'filled' }) => {
  const isFilled = variant === 'filled';

  return (
    <TouchableOpacity
      style={[styles.button, isFilled ? styles.filled : styles.outline]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, isFilled ? styles.filledText : styles.outlineText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filled: {
    backgroundColor: colors.primary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  filledText: {
    color: colors.white,
  },
  outlineText: {
    color: colors.primary,
  },
});

export default CustomButton;
