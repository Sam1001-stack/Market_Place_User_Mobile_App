import * as Keychain from 'react-native-keychain';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SERVICE_NAME = 'vendora_auth';
const FALLBACK_KEY = '@vendora/tokens';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export async function setTokens(tokens: AuthTokens): Promise<void> {
  const payload = JSON.stringify(tokens);
  try {
    await Keychain.setGenericPassword(SERVICE_NAME, payload, {
      service: SERVICE_NAME,
    });
  } catch {
    await AsyncStorage.setItem(FALLBACK_KEY, payload);
  }
}

export async function getTokens(): Promise<AuthTokens | null> {
  try {
    const creds = await Keychain.getGenericPassword({service: SERVICE_NAME});
    if (creds && creds.password) {
      return JSON.parse(creds.password) as AuthTokens;
    }
  } catch {
    /* keychain unavailable — try fallback */
  }

  try {
    const stored = await AsyncStorage.getItem(FALLBACK_KEY);
    if (stored) {
      return JSON.parse(stored) as AuthTokens;
    }
  } catch {
    /* noop */
  }

  return null;
}

export async function clearTokens(): Promise<void> {
  try {
    await Keychain.resetGenericPassword({service: SERVICE_NAME});
  } catch {
    /* noop */
  }
  try {
    await AsyncStorage.removeItem(FALLBACK_KEY);
  } catch {
    /* noop */
  }
}
