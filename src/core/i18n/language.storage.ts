import AsyncStorage from '@react-native-async-storage/async-storage';

const LANGUAGE_KEY = '@filmOs:language';

export const saveLanguagePreference = async (lang: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  } catch (error) {
    console.error('Failed to save language preference:', error);
    throw error;
  }
};

export const getLanguagePreference = async (): Promise<string | null> => {
  try {
    const lang = await AsyncStorage.getItem(LANGUAGE_KEY);
    return lang;
  } catch (error) {
    console.error('Failed to get language preference:', error);
    return null;
  }
};

export const clearLanguagePreference = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(LANGUAGE_KEY);
  } catch (error) {
    console.error('Failed to clear language preference:', error);
    throw error;
  }
};
