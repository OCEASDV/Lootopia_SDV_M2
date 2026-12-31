import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from './src/theme/colors';

export default function App() {
  return (
    <View style={styles.container}>
        <View style={styles.wrapContainer}>
        <Text>Hello World !</Text>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.shadowGrey }} />
          <Text>Ceci est la couleur Shadow Grey</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.mauveShadow }} />
          <Text>Ceci est la couleur Mauve Shadow</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.burntRose }} />
          <Text>Ceci est la couleur Burnt Rose</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.camel }} />
          <Text>Ceci est la couleur Camel</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.mustard }} />
          <Text>Ceci est la couleur Mustard</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.apricotCream }} />
          <Text>Ceci est la couleur Apricot Cream</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.tan }} />
          <Text>Ceci est la couleur Tan</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.mutedTeal }} />
          <Text>Ceci est la couleur Muted Teal</Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <View style={{ width: 50, height: 50, backgroundColor: colors.seagrass }} />
          <Text>Ceci est la couleur Seagrass</Text>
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
