// import * as React from 'react';
import { useState,useEffect } from 'react';
import {
  Alert,
  BackHandler,
  Dimensions,
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  TextInput,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Modal,
} from 'react-native';
import {connect,useDispatch, useSelector} from 'react-redux';
import {
  loginFetch,
  setLanguage,
} from '../../redux/actions';

import lib from '../../library/lib';
import dict from '../../library/languages';
import * as util from '../../library/utility'; 
import NavBar from '../../components/NavBar';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export default function Template(props) {
  
  const dispatch = useDispatch();
  


  useEffect(()=>{
    console.log('init-call')
 
  },[]);


  return(
    <KeyboardAvoidingView style={[styles.container,{}]}>
      <NavBar/>
    
      <View style={{width:'100%',flex:1,alignItems:'center',justifyContent:'center'}}>
        <Text 
          style = {{fontFamily:lib.boldFont,fontSize:36,color:'#FFF'}}
        >
        {dict('Template')}
        </Text>
      </View>
      
      
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor:lib.bgColor
  },
  mainText:{
    fontFamily:lib.mainFont,
    fontSize:18,
    color:lib.themeColor
  }
  
});

