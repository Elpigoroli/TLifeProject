import {
  ADD_CART,
  MY_CART,
  MY_CART_SUCCESS,
  MY_CART_FAIL,
  CREATE_PURCHASE,
  CREATE_PURCHASE_SUCCESS,
  CREATE_PURCHASE_FAIL,


} from '../actions';
import lib from '../../library/lib';
import * as util from '../../library/utility';
import { act } from 'react';
const INIT_STATE = {
  cartData:[],
  cartError:null,
  cartLoad:false,

  orderData:null,
  orderLoad:false,
  orderError:null,


};

export default (state = INIT_STATE, action) => {
  switch (action.type) {
    case ADD_CART:
      

      return { ...state,cartData:action.payload.data}

    case MY_CART:
      return { ...state,cartLoad:true,cartError:null}
    case MY_CART_SUCCESS:
      console.log('MYCARTSUCCESS',action.payload.result)
      return { ...state,cartLoad:false,cartData:action.payload.result,cartError:null}
    case MY_CART_FAIL:
      return { ...state,cartLoad:true,cartError:action.payload.error}

    case CREATE_PURCHASE:
      return {...state,orderLoad:true,orderData:null,orderError:null}
    case CREATE_PURCHASE_SUCCESS:
      return {...state,orderLoad:false,orderData:action.payload.result,orderError:null}
    case CREATE_PURCHASE_FAIL:
      return {...state,orderLoad:false,orderData:null,orderError:action.payload.error}

    default:
      return {...state};
  }
};
