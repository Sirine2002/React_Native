import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import MyButton from './src/components/MyButton';
import Card from './src/components/Card';
import Count from './src/components/Count';
import { Text } from 'react-native';
import Contacts from './src/components/Contacts';
import ListeTaches from './src/components/ListeTaches';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();

  const [showCard, setShowCard] = useState(false);

  return (
    <View style={styles.container}>
      {/* <MyButton
        text="Click Me"
        onClick={() => setShowCard(true)}
        color="#064d99ff"
        size="md"
      />

      {showCard && (
        <Card
          imgUrl="https://picsum.photos/400"
          name="Test card"
          description="This is a test card."
          button={{
            text: "Clicked!",
            onClick: () => {},
            color: "#a7880eff",
            size: "md",
          }}
        />
      )}

      <Text style={{'fontSize': 20}}>Counter Component Below:</Text>
      <Count />
      <Text style={{'fontSize': 20}}>Contacts Component Below:</Text>
      <Contacts /> */}
      <ListeTaches/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
