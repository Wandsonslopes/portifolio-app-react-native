import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import IconBack from '../../../assets/icons/arrow-back.png';

interface IHeader {
  title?: string;
  onBack: () => void;
  style?: object;
  titleStyle?: object;
}

const Header = ({ title, onBack, style, titleStyle }: IHeader) => {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Image source={IconBack} style={styles.icon} />
      </TouchableOpacity>
      {title && (
        <Text style={[styles.title, titleStyle]}>{title}</Text>
      )}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    marginVertical: 50,
    backgroundColor: 'transparent',
  },
  backButton: {
    padding: 8,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#F8FAFC',
    marginLeft: 12,
  },
});
