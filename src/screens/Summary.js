// import * as React from 'react';
import React,{ useState,useEffect } from 'react';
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
  FlatList,
  Modal,
} from 'react-native';
import {connect,useDispatch, useSelector} from 'react-redux';
import {
  loginFetch,
  setLanguage,
} from '../../redux/actions';

import lib from '../library/lib';
import dict from '../library/languages';
import * as util from '../library/utility'; 
import NavBar from '../components/NavBar';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export default function Template(props) {
  
  const dispatch = useDispatch();
   const accounts = useSelector(state => state.accounts);
    const {orderData} = accounts

  useEffect(()=>{
    console.log('init-call')
 
  },[]);



    const Item = React.memo(({item, index}) => {
      // console.log('check-item-data', item);
      const boxW = (SCREEN_WIDTH - 16) / 3;
      const nameH = 50;
      const posterW = (SCREEN_WIDTH - 32) / 3;
      const posterH = posterW * lib.posterRatio;
      const playW = 42;
      return (
        <View
          style={{
            width: '100%',
            height: 'auto',
            marginBottom: 8,
            alignItems: 'center',
            justifyContent: 'center',
            // paddingVertical:8
          }}>
          <View
            style={{
              width: '100%',
              height: posterW+16,
              flexDirection: 'row',
              marginBottom: 8,
              backgroundColor: '#FFF',
              borderRadius: 12,
            }}>
            <View style={{width: posterW+16, height: posterW+16,alignItems:'center',justifyContent:'center'}}>
              <Image
                source={{uri: item.productPic}}
                style={{width: posterW, height: posterW,borderRadius:8}}
                resizeMode="contain"
              />
            </View>
            <View style = {{width:'100%',height:'100%',flex:1,paddingHorizontal:8}}>
              <View style = {{width:'100%',height:nameH,justifyContent:'center'}}>
                <Text style = {{fontSize:16,fontWeight:'bold',color:lib.themeBlue}}>
                  {item.productName}
                </Text>
              </View>
              <View style = {{width:'100%',height:'auto',justifyContent:'center'}}>
                <Text 
                  style = {{fontSize:12,color:lib.gFont1}}
                  >
                  รหัสสินค้า : {item.productCode}
                </Text>
  
               
              </View>
  
  
              <View style = {{width:'100%',height:60,justifyContent:'space-between',alignItems:'center',flexDirection:'row'}}>
                <Text style = {{fontSize:14,fontFamily:lib.testFont,color:lib.bgColor}}>
                Qty: {item.amount} {item.productUnit}
                </Text>
                 <Text style = {{fontSize:14,fontFamily:lib.testFont,color:lib.orange}}>
                ราคา : {(item.productPrice*item.amount).toLocaleString()} ฿ 
                </Text>
                
              </View>
            </View>
          </View>
        </View>
      );
    });

  return(
    <KeyboardAvoidingView style={[styles.container,{}]}>
      <NavBar
         title = 'รายละเอียดคำสั่งซื้อ'

      />
    
       <View
        style={{
        width: SCREEN_WIDTH,
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        }}>
        <View style = {{width:'100%',height:70,justifyContent:'center',paddingHorizontal:16,backgroundColor:'#FFF'}}>
            <Text style = {{fontFamily:lib.testFont,fontSize:16,color:lib.themeBlue}}>
            หมายเลขคำสั่งซื้อ : {orderData.orderId}
            </Text>
             <Text style = {{fontFamily:lib.testFont,fontSize:14,color:lib.themeBlue}}>
            ยอดรวม : {orderData.orderSummary.toLocaleString()} ฿
            </Text>
        </View>
        <FlatList
        showsVerticalScrollIndicator={false}
        style={{width: SCREEN_WIDTH}}
        contentContainerStyle={{paddingBottom: 50,paddingHorizontal:16,paddingTop:16}}
        data={accounts.orderData.orderItems}
        keyExtractor={item => item.orderId}
        renderItem={({item, index}) => <Item item={item} index={index} />}
        
        />
        <View>
                <View style = {{width: SCREEN_WIDTH, height: 60, marginBottom: 16,alignItems:'center'}}>
                    <TouchableOpacity
                        activeOpacity={.85}
                        style = {{width: SCREEN_WIDTH*0.7 , height:50,borderRadius:24,alignItems:'center',justifyContent:'center',backgroundColor:lib.orange}}
                        onPress={()=>props.navigation.navigate('Demo')}
                    >
                        <Text style={{fontSize:18,color:'#FFF',fontFamily:lib.testFont}}>
                        ปิด
                        </Text>
                    </TouchableOpacity>
                </View>
        
              </View>
    </View>
      
      
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      backgroundColor: lib.darkrey,
    },
    mainText: {
      fontFamily: lib.mainFont,
      fontSize: 18,
      color: lib.themeColor,
    },
  
});

