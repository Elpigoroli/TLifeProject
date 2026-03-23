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
import {getProduct,getProductDetail,getMyCart,addCart,createPurchase} from '../redux/actions';
import * as util from '../library/utility';

import lib from '../library/lib';

import NavBar from '../components/NavBar';
import CartItem from '../components/CartItem';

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
  const [cartData,setCartData] = useState([]);
  const [summaryPrice,setSummartPrice] = useState(0)
  const [purchaseLoader,setPurchaseLoader] = useState(false)
  let active = true;

  //   useEffect(()=>{
  //     console.log('init-call')

  //   },[]);

  useFocusEffect(
    useCallback(() => {
      console.log('init-call');
      if (active) {
        requestMyCart();
        // requestProduct();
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


  useEffect(()=>{
    const {cartData,cartError,cartLoad} = accounts;

    console.log('check-cartdata',cartData)
    if(cartLoader&&!cartLoad){
      setCartLoader(false);
      setCartData(cartData)
      sumPrice(cartData)
    //   actionCancel()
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


  async function clearCart(params) {
    setCartData([])
    sumPrice()
  }

  async function actionDelete(item){
    const cart = cartData
    const res = cart.filter(i=>i.productId != item.productId)
    console.log('delete-item',res)
    setCartData(res)
    sumPrice(res)
}   
    // console.log('check-res',res)
    // setSelectProduct(null);

  function setCartCallbac(res){
    console.log('check-callback-amount',res)
    // const settle = cartData
    // var res = cartData.indexOf()
    var idx = cartData.findIndex(item => item.productId == res.productId)
    var settle = cartData

    settle[idx]= res

    // findIndexByCondition(cartData, item => item.productId == res.productId); // ผลลัพธ์คือ 1
    
    console.log('check-index',settle)


    setCartData(settle)
    sumPrice()
  }  



  const Item = React.memo(({item, index}) => {
    // console.log('check-item-data', item);
    const boxW = (SCREEN_WIDTH - 16) / 3;
    const nameH = 50;
    const posterW = (SCREEN_WIDTH - 32) / 3;
    const posterH = posterW * lib.posterRatio;
    const playW = 42;
    return (
        <CartItem
            item  = {item}
            actionDelete = {(item)=>actionDelete(item)}
            editCallback = {(res)=>setCartCallbac(res)}
        />
    //   <View
    //     style={{
    //       width: '100%',
    //       height: 'auto',
    //       marginBottom: 8,
    //       alignItems: 'center',
    //       justifyContent: 'center',
    //       // paddingVertical:8
    //     }}>
    //     <View
    //       style={{
    //         width: '100%',
    //         height: posterW+16,
    //         flexDirection: 'row',
    //         marginBottom: 8,
    //         backgroundColor: '#FFF',
    //         borderRadius: 12,
    //       }}>
    //       <View style={{width: posterW+16, height: posterW+16,alignItems:'center',justifyContent:'center'}}>
    //         <Image
    //           source={{uri: item.productPic}}
    //           style={{width: posterW, height: posterW,backgroundColor:lib.darkGrey,borderRadius:8}}
    //           resizeMode="contain"
    //         />
    //       </View>
    //       <View style = {{width:'100%',height:'100%',flex:1,paddingHorizontal:8}}>
    //         <View style = {{width:'100%',height:nameH,justifyContent:'center'}}>
    //           <Text style = {{fontSize:16,fontWeight:'bold',color:lib.themeBlue}}>
    //             {item.productName}
    //           </Text>
    //         </View>
    //         <View style = {{width:'100%',height:'auto',justifyContent:'center',alignItems:'center'}}>
    //           <Text 
    //             style = {{fontSize:12,color:lib.gFont1}}
    //             numberOfLines={2}>
    //             {item.productShortDesc}
    //           </Text>

             
    //         </View>


    //         <View style = {{width:'100%',height:60,justifyContent:'space-between',alignItems:'center',flexDirection:'row'}}>
    //             <View style ={{flexDirection:'row',alignItems:'center'}}>
    //                 <Text style = {{fontSize:16,fontWeight:'bold',color:lib.themeColor}}>
    //                 {'Qty : '+item.amount}
    //                 </Text>
    //                 <TouchableOpacity>
    //                     <Image
    //                         source={require('../../assets/Images/edit.png')}
    //                         style={{width: 24, height: 24 , tintColor:lib.orange,marginLeft:8}}
    //                         resizeMode="contain"

    //                     />
    //                 </TouchableOpacity>
    //             </View>
             
             
    //            <TouchableOpacity
    //             activeOpacity={.85}
    //             style = {{width: 80 , height:32,borderRadius:16,alignItems:'center',justifyContent:'center',backgroundColor:lib.notiRed}}
    //             onPress={()=>actionDelete(item)}
    //           >
    //             <Image
    //               source={require('../../assets/Images/del.png')}
    //               style={{width: 20, height: 20}}
    //               resizeMode="contain"
    //               tintColor={'#FFF'}
    //             />
    //           </TouchableOpacity>
    //         </View>
    //       </View>
    //     </View>
    //   </View>
    );
  });


  function sumPrice(_cartData){
    const settle = _cartData?_cartData:cartData
    var total = 0
    settle.map(e=>{
        var sum = e.productPrice*e.amount
        total = total + sum
    })
    
    // return total
    setSummartPrice(total)
  }

  useEffect(()=>{
    const {orderData,orderError,orderload} = accounts

    if(purchaseLoader&&!orderload){
        if(orderData&&!orderError){
            props.navigation.navigate('Summary')
        }else{
            util.defaultAlert()
        }
    }
  },[accounts.orderData,accounts.orderError,accounts.orderload])

  async function proceedPurchase(params) {
    setPurchaseLoader(true)
    dispatch(createPurchase({
        cart:params
    }))
    
  }

  async function  actionPurchase() {
    console.log('check-cart-item-purchase',cartData)

     Alert.alert('ยืนยันชำระเงิน', summaryPrice+'฿', [
      {
        text: 'ยกเลิก',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {text: 'ยืนยัน', onPress: () => proceedPurchase(cartData)},
    ])
  }



  return (
    <KeyboardAvoidingView style={[styles.container, {}]}>
      <NavBar 
        backAction={() => props.navigation.goBack()} 
        title = 'ตระกร้าสินค้า'
        canBack = {true}
        // type = {1}
        // cartAction = {()=>props.navigation.navigate('MyCart')}
      />

      <View
        style={{
          width: SCREEN_WIDTH,
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {cartData.length > 0?
        <View style = {{width: SCREEN_WIDTH, height: 30, justifyContent:'center',alignItems:'flex-end',paddingHorizontal:16}}>
            <TouchableOpacity
                activeOpacity={.85}
                onPress={()=>clearCart()}
                style = {{width:'auto',height:30,alignItems:'center',justifyContent:'center',paddingHorizontal:4}}
            >
                <Text style = {{fontSize:12,color:lib.themeRed,textDecorationLine:'underline'}}>
                    {'ลบทั้งหมด'}
                </Text>
            </TouchableOpacity>
        
        </View>
            :
            null
        }
        <FlatList
          showsVerticalScrollIndicator={false}
          style={{width: SCREEN_WIDTH}}
          contentContainerStyle={{paddingBottom: 50,paddingHorizontal:16,paddingTop:16}}
        //   data={accounts.cartData}
          data={cartData}
          keyExtractor={item => item.productId}
          renderItem={({item, index}) => <Item item={item} index={index} />}
          
        />
        { cartData.length > 0 ?
      <View>
        <View style = {{width: SCREEN_WIDTH, height: 60, marginBottom: 16,alignItems:'center'}}>
            <TouchableOpacity
                activeOpacity={.85}
                style = {{width: SCREEN_WIDTH*0.7 , height:50,borderRadius:24,alignItems:'center',justifyContent:'center',backgroundColor:lib.orange}}
                onPress={()=>actionPurchase()}
            >
                <Text style={{fontSize:18,color:'#FFF',fontFamily:lib.testFont}}>
                ชำระเงิน {summaryPrice.toLocaleString()} ฿
                </Text>
            </TouchableOpacity>
        </View>

      </View>
      :
      null

      }
      </View>

      
    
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
