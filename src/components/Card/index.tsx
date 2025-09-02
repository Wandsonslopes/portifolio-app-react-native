import { StyleSheet, Text, View } from 'react-native';

interface ICardBase {
  label: string;
  onPressLink: () => void;
}

const CardBase = ({ label, onPressLink }: ICardBase) => {
  return (
    <View style={styles.cardContainer}>
      <Text style={styles.labelLink} onPress={onPressLink}>
        {label}
      </Text>
    </View>
  );
};

export default CardBase;

const styles = StyleSheet.create({
  cardContainer: {
    borderColor: '#14B8A6',
    borderWidth: 1,
    marginTop: 20,
    padding: 16,
    borderRadius: 8,
  },
  labelLink: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E2E8F0',
    textAlign: 'center',
  },
});
