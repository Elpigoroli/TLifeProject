import {useState, useEffect} from 'react';
import {
  View,
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  LogBox,
} from 'react-native';
import {connect, useDispatch, useSelector} from 'react-redux';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import {HeaderBackButton} from '@react-navigation/elements';

import Demo from '../screens/Demo';
import MyCart from '../screens/MyCart';
import Summary from '../screens/Summary'

import {withIAPContext} from 'react-native-iap';
import dict from '../library/languages';
import lib from '../library/lib';
const Stack = createStackNavigator();
// import TabNavigator from './TabNavigator';
export default function StackNavigator({navigation, route}) {
  const settings = useSelector(state => state.settings);
  // useEffect(()=>{
  //     console.log('first-call')

  // },[]);

  useEffect(() => {}, []);

  const headerStyle = {
    headerStyle: {
      backgroundColor: lib.themeColor,
    },
    headerTintColor: '#FFF',
    headerTitleStyle: {
      fontFamily: 'Prompt-SemiBold',
      fontSize: 20,
    },
    headerBackTitleVisible: false,
  };
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Demo" screenOptions={headerStyle}>
        {/* <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{
            title: 'เข้าสู่ระบบ',
            headerTitleAlign: 'center',
            headerShown: false,
            headerBackTitle: 'กลับ',
          }}
        /> */}

        <Stack.Screen
          name="Demo"
          component={Demo}
          options={{
            title: 'Demo',
            headerTitleAlign: 'center',
            headerShown: false,
            gestureEnabled: false,
            headerBackTitle: 'กลับ',
          }}
        />
         <Stack.Screen
          name="MyCart"
          component={MyCart}
          options={{
            title: 'MyCart',
            headerTitleAlign: 'center',
            headerShown: false,
            gestureEnabled: false,
            headerBackTitle: 'กลับ',
          }}
        />
         <Stack.Screen
          name="Summary"
          component={Summary}
          options={{
            title: 'Summary',
            headerTitleAlign: 'center',
            headerShown: false,
            gestureEnabled: false,
            headerBackTitle: 'กลับ',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
