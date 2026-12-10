import Constants from 'expo-constants';
import { Platform } from 'react-native';

function obterHostServidor(): string {
  // 1. Tenta pegar automaticamente o IP do PC pelo servidor do Expo (funciona no celular físico via Wi-Fi)
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const ipDetectado = hostUri.split(':')[0];
    if (ipDetectado) {
      return ipDetectado;
    }
  }

  // 2. Fallback caso rode fora do Expo Go
  if (Platform.OS === 'android') {
    return '10.0.2.2';
  }

  return 'localhost';
}

export const API_BASE_URL = `http://${obterHostServidor()}/api-roteiro`;
