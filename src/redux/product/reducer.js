import {
  GET_PRODUCT,
  GET_PRODUCT_SUCCESS,
  GET_PRODUCT_FAIL,

  GET_PRODUCT_DETAIL,
  GET_PRODUCT_DETAIL_SUCCESS,
  GET_PRODUCT_DETAIL_FAIL,


} from '../actions';
import lib from '../../library/lib';
import * as util from '../../library/utility';
const INIT_STATE = {
  productData:[],
  productLoad:false,
  productError:null,

  productDetailData:null,
  productDetailLoad:false,
  productDetailError:null,


};

import AsyncStorage from '@react-native-async-storage/async-storage';

async function backupLang(value) {
  try {
    AsyncStorage.setItem('app_lang', value);
  } catch (e) {
    console.log('save-error');
    // save error
  }
}

export default (state = INIT_STATE, action) => {
  // console.log('CHECK-STATE',action)
  console.log(action.type, util.ptLog(action.payload));
  switch (action.type) {
    case GET_PRODUCT:
      return { ...state,productLoad:true,productData:[],productError:null}
    case GET_PRODUCT_SUCCESS:
       return { ...state,productLoad:false,productData:action.payload.result,productError:null}
    case GET_PRODUCT_FAIL:
       return { ...state,productLoad:false,productData:[],productError:action.payload.error}
    case GET_PRODUCT_DETAIL:
        return { ...state,productDetailLoad:true,productDetailData:null,productDetailError:null}
    case GET_PRODUCT_DETAIL_SUCCESS:
        return { ...state,productDetailLoad:false,productDetailData:action.payload.result,productDetailError:null}
    case GET_PRODUCT_DETAIL_FAIL:
        return { ...state,productDetailLoad:false,productDetailData:null,productDetailError:action.payload.error}
    default:
      return {...state};
  }
};
