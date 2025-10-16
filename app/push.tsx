// push.tsx (exemplo)
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Alert, Platform } from 'react-native';

export async function registerForPushNotificationsAsync(): Promise<string | null> {
  let token = null;

  if (!Device.isDevice) {
    Alert.alert('Atenção', 'Notificações push funcionam apenas em dispositivo físico.');
    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    Alert.alert('Permissão negada', 'Permita notificações nas configurações.');
    return null;
  }

  // pega o token do Expo
  const tokenData = await Notifications.getExpoPushTokenAsync();
  token = tokenData.data; // ex: ExponentPushToken[xxxxx]
  console.log('Expo push token:', token);

  // Android: configurar canal (para som/importance)
  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
}
