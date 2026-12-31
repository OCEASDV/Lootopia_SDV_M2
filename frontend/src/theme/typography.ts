import { useFonts } from 'expo-font';
import Bungee from '../../assets/fonts/bungee/Bungee-Regular.ttf';
import PlusJakartaSansRegular from '../../assets/fonts/plusJakartaSans/PlusJakartaSans-Regular.ttf';
import PlusJakartaSansMedium from '../../assets/fonts/plusJakartaSans/PlusJakartaSans-Medium.ttf';
import PlusJakartaSansSemiBold from '../../assets/fonts/plusJakartaSans/PlusJakartaSans-SemiBold.ttf';
import PlusJakartaSansBold from '../../assets/fonts/plusJakartaSans/PlusJakartaSans-Bold.ttf';

// Load custom fonts
export function useAppFonts() {
  const [fontsLoaded] = useFonts({
    Bungee: Bungee,
    PlusJakartaSansRegular: PlusJakartaSansRegular,
    PlusJakartaSansMedium: PlusJakartaSansMedium,
    PlusJakartaSansSemiBold: PlusJakartaSansSemiBold,
    PlusJakartaSansBold: PlusJakartaSansBold,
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