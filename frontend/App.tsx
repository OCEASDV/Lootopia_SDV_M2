import { StyleSheet, Text, View } from 'react-native';
import { colors } from './src/theme/colors';
import { useAppFonts } from './src/theme/typography';

export default function App() {

  // Load custom fonts
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) {
    return null; // or a loading indicator
  }

  // Render the app content once fonts are loaded
  return (
    <View style={styles.container}>
        <View style={styles.wrapContainer}>
        <Text style={{ fontFamily: 'Bungee' }}>Hello World !</Text>
        <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est un texte avec la police Plus Jakarta Sans Regular</Text>
        <Text style={{ fontFamily: 'PlusJakartaSansMedium' }}>Ceci est un texte avec la police Plus Jakarta Sans Medium</Text>
        <Text style={{ fontFamily: 'PlusJakartaSansSemiBold' }}>Ceci est un texte avec la police Plus Jakarta Sans Semi Bold</Text>
        <Text style={{ fontFamily: 'PlusJakartaSansBold' }}>Ceci est un texte avec la police Plus Jakarta Sans Bold</Text>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.shadowGrey }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Shadow Grey</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.mauveShadow }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Mauve Shadow</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.burntRose }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Burnt Rose</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.camel }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Camel</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.mustard }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Mustard</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.apricotCream }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Apricot Cream</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.tan }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Tan</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.mutedTeal }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Muted Teal</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.seagrass }} />
          <Text style={{ fontFamily: 'PlusJakartaSansRegular' }}>Ceci est la couleur Seagrass</Text>
        </View>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
});
