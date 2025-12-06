import React from 'react'
import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import { MyColors } from '../theme/AppTheme';

interface Props {
  text: string;
  onPress: () => void;
}

export const RoundedButtonNew = ({ text, onPress }: Props) => {
  return (
    <TouchableOpacity
      style={styles.roundedButton}
      onPress={onPress}
    >
      <Text style={styles.textButton}>{text}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  roundedButton: {
    width: '100%',
    height: 50,
    backgroundColor: MyColors.primary,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderRadius: 10,
    marginTop: 20,
  },
  textButton: {
    color: 'white',
    fontWeight: 'bold' as const,
    fontSize: 18
  }
});
