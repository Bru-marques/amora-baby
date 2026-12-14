import { StyleSheet, Text, View } from 'react-native';

import { colors, type } from '@/constants/theme';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Amora baby,working in progress</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  text: {
    ...type.body,
    color: colors.ink,
  },
});
