import AsyncStorage from "@react-native-async-storage/async-storage";

const LANGUAGE_KEY = "@filmOs:language";
const ERROR_SAVE_LANGUAGE = "Failed to save language preference";
const ERROR_GET_LANGUAGE = "Failed to get language preference";
const ERROR_CLEAR_LANGUAGE = "Failed to clear language preference";

export const saveLanguagePreference = async (lang: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  } catch (error) {
    if (__DEV__) {
      console.warn(ERROR_SAVE_LANGUAGE, error);
    }
    throw error;
  }
};

export const getLanguagePreference = async (): Promise<string | null> => {
  try {
    const lang = await AsyncStorage.getItem(LANGUAGE_KEY);
    return lang;
  } catch (error) {
    if (__DEV__) {
      console.warn(ERROR_GET_LANGUAGE, error);
    }
    return null;
  }
};

export const clearLanguagePreference = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(LANGUAGE_KEY);
  } catch (error) {
    if (__DEV__) {
      console.warn(ERROR_CLEAR_LANGUAGE, error);
    }
    throw error;
  }
};
