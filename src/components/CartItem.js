// import * as React from 'react';
import {useState, useEffect} from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  NativeModules,
  Platform,
} from 'react-native';
import {connect,useSelector} from 'react-redux';
import {} from '../redux/actions';
import dict from '../library/languages';
import lib from '../library/lib';
import * as util from '../library/utility';


const {StatusBarManager} = NativeModules;
const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 54 : StatusBarManager.HEIGHT;


export default function CartItem(props) {
       useEffect(()=>{
      console.log('init-call')
        
    },[]);

    const {item,actionDelete} = props;
    const boxW = (SCREEN_WIDTH - 16) / 3;
    const nameH = 50;
    const posterW = (SCREEN_WIDTH - 32) / 3;
    const posterH = posterW * lib.posterRatio;
    const playW = 42;
    

    const [amount,setAmount] = useState(item.amount);

    async function actionAddAmount(item){
    if(amount<item.productStock){
        let newAmount = amount +1
      setAmount(newAmount)
      const res = {...item,amount:newAmount}

        props.editCallback(res)
    }

    

  }

  async function actionReduceAmount(item){
    if(amount>1){
        let newAmount = amount -1
      setAmount(newAmount)
      const res = {...item,amount:newAmount}
      props.editCallback(res)
    }
  
  }

    
    function renderSteper(){
        const btnRadius = 12
        // const item = products.productDetailData;

        const btnW = 20
        return (
            <View style = {{width:100,height:60,alignItems:'center',justifyContent:'center',paddingHorizontal:16,flexDirection:'row'}}>
            <TouchableOpacity 
                activeOpacity={.85}
                onPress={()=>actionReduceAmount(item)}
                style = {{width:btnW,height:btnW,alignItems:'center',justifyContent:'center',borderWidth:0,borderColor:lib.orange,borderTopLeftRadius:btnRadius,borderBottomLeftRadius:btnRadius}}>
                
                <Image
                source={require('../../assets/Images/minus.png')}
                style={{width:btnW,height:btnW,tintColor:lib.orange}}
                resizeMode='cover'  
                />
            </TouchableOpacity>

            <View style = {{width:40,height:btnW,alignItems:'center',justifyContent:'center',borderWidth:0,borderColor:lib.orange}}>
                <Text style ={{fontSize:14,fontWeight:'bold',color:lib.themeBlue}}>
                {amount}
                </Text>
            </View>
            <TouchableOpacity 
                style = {{width:btnW,height:btnW,alignItems:'center',justifyContent:'center',borderWidth:0,borderColor:lib.orange,borderTopRightRadius:btnRadius,borderBottomRightRadius:btnRadius}}
                activeOpacity={.85}
                onPress={()=>actionAddAmount(item)}
                >
                <Image
                source={require('../../assets/Images/more.png')}
                style={{width:btnW,height:btnW,tintColor:lib.orange}}
                resizeMode='contain'  
                />
            </TouchableOpacity>
            </View> 
        )

    }
    
 
    return(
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
            height: posterW+36,
            flexDirection: 'row',
            marginBottom: 8,
            backgroundColor: '#FFF',
            borderRadius: 12,
            }}>
            <View style={{width: posterW+16, height: posterW+36,alignItems:'center',justifyContent:'center'}}>
            <Image
                source={{uri: item.productPic}}
                style={{width: posterW, height: posterW+20,borderRadius:8}}
                resizeMode="contain"
            />
            </View>
            <View style = {{width:'100%',height:'100%',flex:1,paddingHorizontal:8}}>
            <View style = {{width:'100%',height:nameH,justifyContent:'center'}}>
                <Text style = {{fontSize:16,fontWeight:'bold',color:lib.themeBlue}}>
                {item.productName}
                </Text>
            </View>
            <View style = {{width:'100%',height:'auto',justifyContent:'center',alignItems:'center'}}>
                <Text 
                style = {{fontSize:12,color:lib.gFont1}}
                numberOfLines={2}>
                {item.productShortDesc}
                </Text>

                
            </View>
           <Text style = {{fontSize:16,fontWeight:'bold',color:lib.themeColor}}>
                            {item.productPrice.toLocaleString()} ฿/ {item.productUnit}
                          </Text>

            <View style = {{width:'100%',height:60,justifyContent:'space-between',alignItems:'center',flexDirection:'row'}}>
                <View style ={{flexDirection:'row',alignItems:'center'}}>
                    {/* <Text style = {{fontSize:16,fontWeight:'bold',color:lib.themeColor}}>
                    {'Qty : '+item.amount}
                    </Text>
                    <TouchableOpacity>
                        <Image
                            source={require('../../assets/Images/edit.png')}
                            style={{width: 24, height: 24 , tintColor:lib.orange,marginLeft:8}}
                            resizeMode="contain"

                        />
                    </TouchableOpacity> */}
                    {renderSteper()}
                </View>
                
                
                <TouchableOpacity
                activeOpacity={.85}
                style = {{width: 80 , height:32,borderRadius:16,alignItems:'center',justifyContent:'center',backgroundColor:lib.notiRed}}
                onPress={()=>actionDelete(item)}
                >
                <Image
                    source={require('../../assets/Images/del.png')}
                    style={{width: 20, height: 20}}
                    resizeMode="contain"
                    tintColor={'#FFF'}
                />
                </TouchableOpacity>
            </View>
            </View>
        </View>
        </View>
    )
}

const styles = StyleSheet.create({
})
