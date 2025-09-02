import { ScrollView, Text, View, BackHandler } from 'react-native';
import { styles } from './styles';
import Avatar from '@/components/Avatar';
import SkillsCategory from '@/components/SkillsCategory';
import Header from '@/components/Header';
import skills from '@/data/dataSkills.json';
import Button from '@/components/Button';
import { openWhatsApp } from '@/utils/whatsapp';
import { useEffect } from 'react';

const SkillsScreen = ({ navigation }: any) => {
  const goToContact = () => {
    openWhatsApp(
      '5579999375378',
      'Olá, estou procurando um desenvolvedor para um projeto.'
    );
  };

  useEffect(() => {
    const backAction = () => {
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Header onBack={handleGoBack} />

      <View style={styles.topContainer}>
        <Avatar
          imagePath={{
            uri: 'https://avatars.githubusercontent.com/u/168936217?v=4',
          }}
          title="Foto de perfil"
        />

        <Text style={styles.textMySkill}>Minhas habilidades</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.containerScroll}
        showsVerticalScrollIndicator={false}
      >
        <SkillsCategory title="Frontend" skills={skills.frontend} />
        <SkillsCategory title="Mobile" skills={skills.mobile} />
        <SkillsCategory title="Backend" skills={skills.backend} />
        <SkillsCategory
          title="DevOps & Tools"
          skills={skills.devops}
        />
      </ScrollView>

      <View style={styles.buttonContent}>
        <Button label="Vamos conversar" onPress={goToContact} />
      </View>
    </View>
  );
};

export default SkillsScreen;
