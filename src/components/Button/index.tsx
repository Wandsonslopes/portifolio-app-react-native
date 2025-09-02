import { Pressable, StyleSheet, Text } from 'react-native';

interface IButton {
  label: string;
  onPress: () => void;
}

const Button = ({ label, onPress }: IButton) => {
  return (
    <Pressable onPress={onPress} style={styles.buttonContainer}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: '#14B8A6',
    padding: 16,
    borderRadius: 8,
    marginTop: 75,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
});
