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

// class NavBar extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {

//     };
//   }

//   renderContentL(data){

//   }

//   renderContentR(data){

//   }

//   renderContentMain(data){

//   }

//   render() {
//     const { title , leftContent,mainContent,rightContent  } = this.props
//     // content structure
//     // type : 1 = text , 2 = icon
//     // content : ข้อความ หรือ รูป
//     // callback : event handler
//     return (
//         <View style = {[styles.navBox]}>
//           <View style = {[styles.leftIconBox,{}]}>
//             {
//             }
//           </View>
//           <View style = {[styles.mainContentBox,{}]}>

//           </View>
//           <View style = {[styles.rightContentBox,{}]}>
//             <View style = {{paddingHorizontal:4}}>

//             </View>
//           </View>
//         </View>
//     )
//   }
// }
const iconBoxW = 50;
export default function NavBar(props) {

  const accounts = useSelector(state => state.accounts);
  // const navi = props.navigation.navigate();
  useEffect(() => {
    console.log('init-navbar');
    // callLogin()
  }, []);

  function renderContentL(data) {}

  function renderContentR(data) {}

  function renderContentMain(data) {}

  function defaultBar() {
    return (
      <View style={[styles.navBox, {blackgroundColor: 'red'}]}>
        <View
          style={[
            styles.leftContentBox,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -4,
            },
          ]}>
          {props.canBack ? (
            <View style={[styles.leftIconBox, {}]}>
              <TouchableOpacity
                style={{
                  width: 44,
                  height: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#000',
                  marginLeft: 16,
                  borderRadius: 44 / 2,
                }}
                activeOpacity={0.85}
                onPress={() => (props.backAction ? props.backAction() : {})}>
                <Image
                  source={require('../../assets/Images/btn-back.png')}
                  style={{width: 26, height: 26, marginLeft: -2}}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
        <View
          style={[
            styles.mainContentBox,
            {
              paddingLeft: 24,
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}>
          <Text
            style={{
              fontFamily: lib.testFont,
              fontSize: 18,
              color: '#FFF',
              marginTop: -6,
            }}
            adjustsFontSizeToFit={true}
            numberOfLines={1}>
            {props.title ? props.title : ''}
          </Text>
        </View>
        <View style={[styles.rightContentBox, {}]}>
          <View style={{paddingHorizontal: 4}}>
            
          </View>
        </View>
      </View>
    );
  }
  function dashBar() {
    // const accounts = useSelector(state => state.accounts);
    return (
      <View style={[styles.navBox, {blackgroundColor: 'red'}]}>
        <View
          style={[
            styles.leftContentBox,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: -4,
            },
          ]}>
          {props.canBack ? (
            <View style={[styles.leftIconBox, {}]}>
              <TouchableOpacity
                style={{
                  width: 44,
                  height: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#000',
                  marginLeft: 16,
                  borderRadius: 44 / 2,
                }}
                activeOpacity={0.85}
                onPress={() => (props.backAction ? props.backAction() : {})}>
                <Image
                  source={require('../../assets/Images/btn-back.png')}
                  style={{width: 26, height: 26, marginLeft: -2}}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
        <View
          style={[
            styles.mainContentBox,
            {
              paddingLeft: 24,
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}>
          <Text
            style={{
              fontFamily: lib.testFont,
              fontSize: 18,
              color: '#FFF',
              marginTop: -6,
            }}
            adjustsFontSizeToFit={true}
            numberOfLines={1}>
            {props.title ? props.title : ''}
          </Text>
        </View>
        <View style={[styles.rightContentBox, {}]}>
          <TouchableOpacity 
            activeOpacity={.85}
            onPress={()=>props.cartAction()}
            style={{paddingHorizontal: 4}}>
              <Image
                source={require('../../assets/Images/myCart.png')}
                style =  {{width: 26, height: 26  ,tintColor:'#FFF'}}
                resizeMode='contain'
              />

              {accounts.cartData&&accounts.cartData.length>0?(
                <View style = {{
                  position:'absolute',
                  top:-4,
                  right:-4,
                  width:16,
                  height:16,
                  borderRadius:16/2,
                  backgroundColor:lib.coinRed,
                  alignItems:'center',
                  justifyContent:'center'
                }}>
                  <Text style = {{color:'#FFF',fontSize:10,fontFamily:lib.mainFont}}>
                    {accounts.cartData.length}
                  </Text>
                </View>
              ):null

              }
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  /// type def
  // 1 = dashboard , 2 = categorie , 3 = my favorite 4 = search

  // if(props.type == 1){
  //   return dashboardBar()
  // }else if(props.type == 4){
  //   return searchBar()
  // }else if(props.type == 3){
  //   return iconBar()
  // }else if(props.type == 5){
  //   return serieBar()
  // }else{
  //   return defaultBar()
  // }
  if(props.type == 1){
    return dashBar();
  }else{
    return defaultBar();
  }
  
}

const styles = StyleSheet.create({
  navBox: {
    width: SCREEN_WIDTH,
    height: STATUSBAR_HEIGHT + iconBoxW,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    backgroundColor: lib.orange,
    marginTop: Platform.OS === 'android' ? 12 : 0,
    // backgroundColor:'red',
    top: 0,
  },
  leftIconBox: {
    width: iconBoxW,
    height: iconBoxW,
  },
  mainContentBox: {
    height: iconBoxW,
    width: '100%',
    flex: 1,
    // backgroundColor:'yellow',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightContentBox: {
    // backgroundColor:'green',
    height: iconBoxW,
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginRight: 8,
  },
  leftContentBox: {
    // backgroundColor:'green',
    height: iconBoxW,
    justifyContent: 'center',
    marginLeft: 8,
  },
});

// const mapStateToProps = () => {
//   return {};
// };

// export default connect(mapStateToProps, {})(NavBar);
