/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {useState, useEffect} from 'react';
import type {PropsWithChildren} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  Linking,
  LogBox,
  Platform,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';


import {createStackNavigator} from '@react-navigation/stack';
import StackNavigator from './src/navigation/MainNavigator';

import lib from './src/library/lib';
import * as util from './src/library/utility';
import dict from './src/library/languages';


// This is the default configuration
// configureReanimatedLogger({
//   level: ReanimatedLogLevel.warn,
//   strict: false, // Reanimated runs in strict mode by default
// });


LogBox.ignoreAllLogs();

import {Provider} from 'react-redux';
import {configureStore} from './src/redux/store';

const Stack = createStackNavigator();
const store = configureStore();
type SectionProps = PropsWithChildren<{
  title: string;
}>;

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };
  const [diviceID, getDeviceID] = useState(null);
  
  useEffect(() => {
    console.log('init-app');
  }, []);

  return (
    <Provider store={store}>
      <View style={styles.container}>
     

        <StackNavigator navigation={undefined} route={undefined} />
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },
});

export default App;
// npx react-native-rename@latest "testTLife" -b "com.test.testTLife" --skipGitStatusCheck
