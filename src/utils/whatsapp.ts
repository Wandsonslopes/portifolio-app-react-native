import { Linking, Alert } from 'react-native';

export const openWhatsApp = (phone: string, message?: string) => {
  const text = message ? encodeURIComponent(message) : '';
  const url = `https://wa.me/${phone}?text=${text}`;

  Linking.canOpenURL(url)
    .then((supported) => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        Alert.alert('Erro', 'Não foi possível abrir o WhatsApp.');
      }
    })
    .catch((err) => console.error('Erro ao abrir WhatsApp:', err));
};
