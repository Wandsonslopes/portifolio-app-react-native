import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';

interface IAvatar {
  imagePath: ImageSourcePropType;
  title: string;
}

const Avatar = ({ imagePath, title }: IAvatar) => {
  return (
    <View>
      <Image source={imagePath} alt={title} style={styles.avatar} />
    </View>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  avatar: {
    resizeMode: 'contain',
    width: 150,
    height: 150,
    borderRadius: 75,
  },
});
