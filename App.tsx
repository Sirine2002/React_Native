// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */

// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';
// import MyButton from './src/components/MyButton';
// import Card from './src/components/Card';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <AppContent />
//     </SafeAreaProvider>

//   );
// }

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <MyButton text="Click Me" onClick={() => {}} color="" size="md" />
//       <Card
//         imgUrl="https://picsum.photos/400"
//         name="Test card"
//         description="This is a test card."
//         button={{ text: "Press Me", onClick: () => {}, color: "", size: "md" }}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });


// export default App;

import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import MyButton from './src/components/MyButton';
import Card from './src/components/Card';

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
      
      <MyButton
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

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
