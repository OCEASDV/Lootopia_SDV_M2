import { useFonts } from 'expo-font';

// Load custom fonts
export function useAppFonts() {
  const [fontsLoaded] = useFonts({
    Bungee: require('../../assets/fonts/bungee/Bungee-Regular.ttf'),
    PlusJakartaSansRegular: require('../../assets/fonts/plusJakartaSans/PlusJakartaSans-Regular.ttf'),
    PlusJakartaSansMedium: require('../../assets/fonts/plusJakartaSans/PlusJakartaSans-Medium.ttf'),
    PlusJakartaSansSemiBold: require('../../assets/fonts/plusJakartaSans/PlusJakartaSans-SemiBold.ttf'),
    PlusJakartaSansBold: require('../../assets/fonts/plusJakartaSans/PlusJakartaSans-Bold.ttf'),
  });

  return fontsLoaded;
}

// Define typography styles
export const typography = {
    fontFamily: {
        title: 'Bungee',
        primary: {
            regular: 'PlusJakartaSansRegular',
            medium: 'PlusJakartaSansMedium',
            semiBold: 'PlusJakartaSansSemiBold',
            bold: 'PlusJakartaSansBold',
        }
    }
}