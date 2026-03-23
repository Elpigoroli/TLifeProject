// import * as React from 'react';
import React, {useState, useEffect, useCallback} from 'react';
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
  FlatList,

} from 'react-native';
import {connect, useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {getProduct,getProductDetail,getMyCart,addCart} from '../redux/actions';
import * as util from '../library/utility';

import lib from '../library/lib';

import NavBar from '../components/NavBar';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export default function Template(props) {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products);
  const accounts = useSelector(state => state.accounts);
  const auths = useSelector(state => state.auths);
  const [productLoader, setProductLoader] = useState(false);
  const [stockShow,setStockShow] = useState(false);
  const [selectProduct,setSelectProduct] = useState(null);
  const [detailLoader,setDetailLoader] = useState(false);
  const [amout,setAmount] = useState(1);
  const [cartLoader,setCartLoader] = useState(false);
  let active = true;

  //   useEffect(()=>{
  //     console.log('init-call')

  //   },[]);

  useFocusEffect(
    useCallback(() => {
      console.log('init-call');
      if (active) {
        requestMyCart();
        requestProduct();
      }

      return () => {
        console.log('cleanup-call');
        active = false;
      };
    }, []),
  );

  useEffect(() => {
    const {productData, productError, productLoad} = products;

     try{
        if(productLoader&&!productLoad){
            if(active){
                setProductLoader(false);
            }
            
        }
    }catch(error){
        if(active){
                setProductLoader(false);
            }
       
    }

  }, [products.productData,products.productError,products.productLoad]);

  function requestProduct() {
    setProductLoader(true);
    dispatch(getProduct({

    }));
  }



  function requestMyCart() {
     setCartLoader(true);
    dispatch(getMyCart({
      cartId:auths.cartId
    }))
  }

  useEffect(() => {
    const {productDetailData, productDetailError, productDetailLoad} = products;
    try{
      if(detailLoader&&!productDetailLoad){
        if(productDetailData&&!productDetailError){
          // if(active){
          //   setDetailLoader(false);
          //   setStockShow(true);
          // }
          setDetailLoader(false);
            setStockShow(true);
        }else{
          setDetailLoader(false);
          util.defaultAlert()
        }

      }
    }catch(error){
      setDetailLoader(false);
      util.defaultAlert()
    }
  }, [products.productDetailData,products.productDetailError,products.productDetailLoad]);


  function actionAddCart(item){ 
    console.log('add-cart',item)
    // setSelectProduct(item)
    // setStockShow(true);

    setDetailLoader(true);
    dispatch(getProductDetail({
       productId:item.productId
    }))

    

  }

  async function actionCancel(){
    setStockShow(false);
    setSelectProduct(null)
    setAmount(1)
  }

  async function actionAddAmount(stock){
    if(amout<stock){
      setAmount(amout+1)
    }

  }

  async function actionReduceAmount(stock){
    if(amout>1){
      setAmount(amout-1)
    }
  
  }


  useEffect(()=>{
    const {cartData,cartError,cartLoad} = accounts;

    console.log('check-cartdata',cartData)
    if(cartLoader&&!cartLoad){
      setCartLoader(false);
      actionCancel()
    }


  },[accounts.cartData,accounts.cartLoad,accounts.cartError])


  async function requestAddCart(){
    console.log('request-add-cart',products.productDetailData,amout)
    const item = products.productDetailData;
    let res = accounts.cartData

    const addData = {...item,amount:amout}
    res.push(addData)
    dispatch(addCart({
      item:addData
    }))
    requestMyCart()

  }
  
   function renderSteper(){
    const btnRadius = 12
    const item = products.productDetailData;
    const btnW = 40
    return (
      <View style = {{width:'100%',height:60,alignItems:'center',justifyContent:'center',paddingHorizontal:16,flexDirection:'row',marginBottom:16}}>
        <TouchableOpacity 
          activeOpacity={.85}
          onPress={()=>actionReduceAmount(item.productStock)}
          style = {{width:48,height:48,alignItems:'center',justifyContent:'center',borderWidth:0,borderColor:lib.orange,borderTopLeftRadius:btnRadius,borderBottomLeftRadius:btnRadius}}>
         
          <Image
            source={require('../../assets/Images/minus.png')}
            style={{width:btnW,height:btnW,tintColor:lib.orange}}
            resizeMode='contain'  
          />
        </TouchableOpacity>

        <View style = {{width:120,height:48,alignItems:'center',justifyContent:'center',borderWidth:0,borderColor:lib.orange}}>
          <Text style ={{fontSize:32,fontWeight:'bold',color:lib.themeBlue}}>
            {amout}
          </Text>
        </View>
        <TouchableOpacity 
          style = {{width:48,height:48,alignItems:'center',justifyContent:'center',borderWidth:0,borderColor:lib.orange,borderTopRightRadius:btnRadius,borderBottomRightRadius:btnRadius}}
          activeOpacity={.85}
          onPress={()=>actionAddAmount(item.productStock)}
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

  function renderStockPanel(){
    const posterW = (SCREEN_WIDTH - 32) / 3;
    const item = products.productDetailData;
    const nameH = 50;
    


    
    return(
        <TouchableOpacity 
            style = {{width:SCREEN_WIDTH,height:SCREEN_HEIGHT,alignItems:'center',justifyContent:'flex-end',position:'absolute',backgroundColor:util.alphaColorHex('#000000',0.75)}}
            activeOpacity={1}
            onPress={()=>actionCancel()}
        >
            <View style = {{width:'100%',height:'auto',borderTopLeftRadius:12,borderTopRightRadius:12,backgroundColor:'#FFF',...lib.shadowP3,paddingBottom:8}}>
               <View style = {{width:'100%',height:SCREEN_HEIGHT*0.45,alignItems:'center',borderBottomWidth:1,borderBottomColor:lib.darkGrey,paddingHorizontal:16,paddingTop:16}}>
                <View
                  style={{
                    width: '100%',
                    height: 'auto',
                    flexDirection: 'row',
                    marginBottom: 8,
                    backgroundColor: '#FFF',
                    borderRadius: 12,
                    // backgroundColor:'red'
                  }}>
                  <View style={{width: posterW+16, height:'auto',alignItems:'center',justifyContent:'center'}}>
                    <Image
                      source={{uri: item.productPic}}
                      style={{width: posterW, height: posterW,borderRadius:8}}
                      resizeMode='contain'
                    />
                  </View>
                  <View style = {{width:'100%',height:'100%',flex:1,paddingHorizontal:8}}>
                    <View style = {{width:'100%',height:35,justifyContent:'center'}}>
                      <Text style = {{fontSize:16,fontWeight:'bold',color:lib.themeBlue}}>
                        {item.productName}
                      </Text>
                    </View>
                    <View style = {{width:'100%',height:'auto',justifyContent:'center',alignItems:'center'}}>
                      <Text 
                        style = {{fontSize:12,color:lib.gFont1}}
                        >
                        {item.productShortDesc}
                      </Text>


                    </View>
                    <View style = {{width:'100%',height:40,justifyContent:'center'}}>
                         <Text style = {{fontSize:16,fontFamily:lib.mainFont,color:lib.themeColor}}>
                        {item.productPrice.toLocaleString()} ฿/ {item.productUnit}  <Text style = {{fontSize:12,color:lib.themeRed}}>(คงเหลือ: {item.productStock})</Text>
                      </Text>
                    </View>
               </View>
              </View>
                { item.productStock>0?
                 <View style = {{width:'100%',height:120,alignItems:'center',justifyContent:'center'}}> 
                    {renderSteper()}
                    <TouchableOpacity 
                      activeOpacity={.85}
                      onPress={()=>requestAddCart()}
                      style = {{width:48+48+120,height:50,alignItems:'center',justifyContent:'center',borderRadius:12 , backgroundColor:lib.orange}}>
                      <Text style = {{fontSize:18,fontWeight:'bold',color:'#FFF'}}>
                      เพิ่มลงตะกร้า
                      </Text>
                    </TouchableOpacity>
                </View>
                :
              
                  <View style = {{width:'100%',height:60,alignItems:'center',justifyContent:'center'}}> 

                  </View>
                }
                  
               
              </View>
             
            </View>
        </TouchableOpacity>
    )
  
  }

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
            <View style = {{width:'100%',height:'auto',justifyContent:'center',alignItems:'center'}}>
              <Text 
                style = {{fontSize:12,color:lib.gFont1}}
                numberOfLines={2}>
                {item.productShortDesc}
              </Text>

             
            </View>


            <View style = {{width:'100%',height:60,justifyContent:'space-between',alignItems:'center',flexDirection:'row'}}>
              <Text style = {{fontSize:16,fontFamily:lib.testFont,color:lib.themeColor}}>
                {item.productPrice.toLocaleString()} ฿/ {item.productUnit}
              </Text>
               <TouchableOpacity
                activeOpacity={.85}
                style = {{width: 80 , height:32,borderRadius:16,alignItems:'center',justifyContent:'center',backgroundColor:lib.orange}}
                onPress={()=>actionAddCart(item)}
              >
                <Image
                  source={require('../../assets/Images/addCart.png')}
                  style={{width: 20, height: 20}}
                  resizeMode="contain"
                  tintColor={'#FFF'}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  });

  return (
    <KeyboardAvoidingView style={[styles.container, {}]}>
      <NavBar 
        backAction={() => props.navigation.goBack()} 
        title = 'รายการสินค้า'
        type = {1}
        cartAction = {()=>props.navigation.navigate('MyCart')}
      />

      <View
        style={{
          width: SCREEN_WIDTH,
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <FlatList
          showsVerticalScrollIndicator={false}
          style={{width: SCREEN_WIDTH}}
          contentContainerStyle={{paddingBottom: 50,paddingHorizontal:16,paddingTop:16}}
          data={products.productData}
          keyExtractor={item => item.productId}
          renderItem={({item, index}) => <Item item={item} index={index} />}
          
        />
      </View>
      <Modal
          animationType="fade"
          transparent={true}
          visible={stockShow}
          onRequestClose={() => actionCancel()}
      >
          { products.productDetailData!==null?renderStockPanel():null }
      </Modal>
    </KeyboardAvoidingView>
  );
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
