
/// Utility functions exporter
import * as React from 'react';
import 'intl';
import 'intl/locale-data/jsonp/en';
// import Toast from 'react-native-toast-message';
import {
   Alert,
   PermissionsAndroid,
   Dimensions, 
   Platform, 
   PixelRatio,
   View,
   Text,
   Image
} from 'react-native';
import dict from './languages';
import lib from './lib';

const {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  } = Dimensions.get('window');
  
const scale = SCREEN_WIDTH / 375;
  
const scaleVertical = SCREEN_HEIGHT / 812;

import AsyncStorage from '@react-native-async-storage/async-storage';



export function alphaColorHex( hex , alpha ){
    var _opacity = Math.round(Math.min(Math.max(alpha || 1, 0), 1) * 255);
    return hex + _opacity.toString(16).toUpperCase();
}

export function emailValidate(email){
    const filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if (filter.test(email)) {
    // Yay! valid
        return true;
    }else{
        return false;
    }
}
export function secToHour(sec,full){
    let hours   = Math.floor(sec / 3600); // get hours
    let minutes = Math.floor((sec - (hours * 3600)) / 60); // get minutes
    let seconds = sec - (hours * 3600) - (minutes * 60); //  get seconds
    // add 0 if value < 10; Example: 2 => 02
    if (hours   < 10) {hours   = "0"+hours;}
    if (minutes < 10) {minutes = "0"+minutes;}
    if (seconds < 10) {seconds = "0"+seconds;}
    var result  = hours+':'+minutes+':'+seconds;
    if (sec < 3600){
        result  = minutes+':'+seconds;
    }

    if (full==true){
        result  = hours+':'+minutes+':'+seconds;
    }
    return result // Return is HH : MM : SS
}

export function secToHourFull(sec){
    let hours   = Math.floor(sec / 3600); // get hours
    let minutes = Math.floor((sec - (hours * 3600)) / 60); // get minutes
    let seconds = sec - (hours * 3600) - (minutes * 60); //  get seconds
    // add 0 if value < 10; Example: 2 => 02
    if (hours   < 10) {hours   = "0"+hours;}
    if (minutes < 10) {minutes = "0"+minutes;}
    if (seconds < 10) {seconds = "0"+seconds;}
    var result  = hours+':'+minutes+':'+seconds;
    // if (sec < 3600){
    //     result  = minutes+':'+seconds;
    // }

    return result // Return is HH : MM : SS
}

export function convetyPasswordToText(value){
    var setLabel = ''
    for (let index = 0; index < value.length; index++) {
        setLabel = setLabel+'●'
        
    }
    return setLabel
}

export function convertTextTimeToUnix(text){
    console.log('check-text',text)
    const timeT = text.split(':')
   
    const hVaue = parseInt(timeT[0])*3600
    const mVaue = parseInt(timeT[1])*60
    const sVaue = parseInt(timeT[2])

    const resultValue = hVaue+mVaue+sVaue
    console.log('result-split',resultValue)
    return resultValue

}

export function dynamicSort(property) {
    return function(a, b) {
        return (a[property] < b[property]) ? -1 : (a[property] > b[property]) ? 1 : 0;
    }
}

export function cropText(text,len){
    var result = ''
    if (text.length <= len){
        result = text.trim()
    }else{
        var trimTxt = text.trim()
        result = trimTxt.substring(0,len)+'...'
    }

    return result
}

export function calulateDistance(_dis){
    var result  = null
    if (_dis && _dis!==''){
        // var dis = Math.round(_dis)
        var dis = parseFloat(_dis).toFixed(1)
        if ( dis <= 10){
            result = { type:1,value:dis}
        }else if(dis > 10){
            result = { type:2,value:dis}
        }
        
    }
    return result
}   

export function convertSecToMin(_sec){
    var result = null
    if (_sec && _sec!==''){ 
        result = Math.round(_sec/60)
    }
    return result
    

}

export function counterTime(_start,_type){
    
}

export function defaultAlert(title,content,label){
    const head = title?title:dict('sorry')
    const mess = content?content:dict('tryagainlater')
    const btnLabel = label?label:dict('ok')
    Alert.alert(
        head,
        mess,
        [
          {
            text: btnLabel,
            onPress: () => console.log("Cancel Pressed"),
            style: "cancel"
          }]
          
      );
    
}

export function format1000(value,tofixed){
    let number = value;
    
    // const checker = number.search(/,/);
    // var result = 0
    // console.log('CHECK-FORMAT==>>',value.search(','))
    let nf = new Intl.NumberFormat('en-US')
    if(tofixed){
      nf = new Intl.NumberFormat('en-US',{minimumFractionDigits:2})
    }
    // let nf = new Intl.NumberFormat('en-US',tofixed!==null?{minimumFractionDigits:2}:null)
    const result = nf.format(number);
    return result
    // if(checker>0){
    //     return number
    // }else{
      
    // }
    
}

export async function forceLogout (){
    try {
        await AsyncStorage.removeItem('@autologin')
      } catch(e) {
        // remove error
      }
    
      console.log('Logout Done.')
      lib.navigation.navigate('LoginScreen')
}

export function ptLog(data){
    return JSON.stringify(data, null, 2)
}

export async function getCameraPermission(){
    try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Cool Photo App Camera Permission',
            message:
              'Cool Photo App needs access to your camera ' +
              'so you can take awesome pictures.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('You can use the camera');
          return true
        } else {
          console.log('Camera permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
}
export function removeQuote(txt){
    // console.log('CHECK-RECEIVE-TEXT',txt)
    const check = txt.search('"')
    // console.log('CHECKER-RES',check)
    if(check == -1){
        // console.log('not found quote')
        return txt
    }else{
        const res = txt.replace(/['"]+/g, '')
        return res
    }
}

export function getPercent(value,base){
    if(value==null){
      value = 0
    }
    if(base==null){
      base = 0
    }
    var res = (value/base)*100
   
    if(base<1){
      res = 0
    }
    const check = res.toString()
    const findPoint = check.search(/[.]/)
    console.log('check-point',findPoint,res)
    if(findPoint>0){
        return res.toFixed(2);
    }else{
        return res;
    }
    
}

export function getDeviceScaleX(size) {
    const newSize = size * scale
    if (Platform.OS === 'ios') {
      return Math.round(PixelRatio.roundToNearestPixel(newSize))
    } else {
      return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 1
    }
  }
  
export function getDeviceScaleY(size) {
  const newSize = size * scaleVertical
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize))
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 1
  }
}
  
export function isTablet() {
  if (SCREEN_WIDTH > 550) {
    return true
  } else {
    return false
  }
}
  
export function isScreenHeight770() {
  if (SCREEN_HEIGHT > 740 && SCREEN_HEIGHT < 760 ) {
    return true
  } else {
    return false
  }
}

export function setBarNumber(num,add){
  if(num){
    const base = num.toString()
    const len = base.length
    const starter = parseInt(base.charAt(0))
    const extra = add?add:0
    const setAdd = starter%2 == 0 ?2:1
    let res =starter+setAdd
    console.log('CHECK-STARTER',res)
    for (let index = 0; index < len-1; index++) {
      res = res+'0'
      
    }

    console.log('BAR-RESULT',res)
    const result = parseInt(res)+extra
    return result
  }else{
    return false
  }

}

export function apiCheck(res){
  var access = false
  var data = null
  // console.log('check-api-res',ptLog(res))
  if(res.status == 200){
    if(res.data.StatusCode === '0000'){
      console.log('pass')
      access = true
      data = res.data.ResultValues
    }else{
      if(res.data.Message&&res.data.Message!==''){
        console.log('fail-2')
        access = false
        data = res.data.Message
      }else{
        console.log('fail-3')
        access = false
        data = ''
      }
    }
  }else{
    console.log('fail-1')
    access = false
    data = ''

  }
  return {access , data}
}

