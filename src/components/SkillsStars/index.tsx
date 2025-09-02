import { Image, StyleSheet, Text, View } from 'react-native';
import IconStar from '../../../assets/icons/star.png';
import { ISkill } from '@/types/SkillTypes';

const SkillsStar = ({ label, level }: ISkill) => {
  return (
    <View style={styles.container}>
      <Text style={styles.textStar}>{label}:</Text>
      <View style={styles.stars}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Image
            key={index}
            style={[
              styles.iconStar,
              { opacity: index < level ? 1 : 0.3 },
            ]}
            source={IconStar}
          />
        ))}
      </View>
    </View>
  );
};

export default SkillsStar;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  textStar: {
    fontSize: 18,
    fontWeight: '500',
    color: '#F8FAFC',
    width: 120,
  },
  stars: {
    flexDirection: 'row',
    gap: 4,
  },
  iconStar: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
});
