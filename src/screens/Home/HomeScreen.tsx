import { Linking, Text, View } from 'react-native';
import Avatar from '@/components/Avatar';
import CardBase from '@/components/Card';
import Button from '@/components/Button';
import { styles } from './styles';

const HomeScreen = ({ navigation }: any) => {
  const goToLinkedin = () => {
    Linking.openURL(
      'https://www.linkedin.com/in/andre-resende-b58781101'
    );
  };

  const goToGithub = () => {
    Linking.openURL('https://github.com/alrpachecos');
  };

  return (
    <View style={styles.container}>
      <Avatar
        imagePath={{
          uri: 'https://avatars.githubusercontent.com/u/168936217?v=4',
        }}
        title="Foto de perfil"
      />

      <View>
        <Text style={styles.username}>André Resende</Text>
      </View>

      <View style={styles.cardBaseContent}>
        <CardBase label="LinkedIn" onPressLink={goToLinkedin} />
        <CardBase label="Github" onPressLink={goToGithub} />
      </View>

      <Text style={styles.emailText}>andrelrpacheco@gmail.com</Text>

      <View style={styles.buttonContent}>
        <Button
          label="Minhas habilidades"
          onPress={() => navigation.navigate('Skills')}
        />
      </View>
    </View>
  );
};

export default HomeScreen;
