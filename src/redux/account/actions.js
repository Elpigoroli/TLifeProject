import {
  ADD_CART,
  MY_CART,
  MY_CART_SUCCESS,
  MY_CART_FAIL,

  CREATE_PURCHASE,
  CREATE_PURCHASE_SUCCESS,
  CREATE_PURCHASE_FAIL,


} from '../actions';


export const addCart = (data) => ({
  type: ADD_CART,
  payload: { data }
})

export const getMyCart = (data) => ({
  type: MY_CART,
  payload: { data }
})

export const getMyCartSuccess = (result) => ({
  type: MY_CART_SUCCESS,
  payload: { result }
})  

export const getMyCartFail = (error) => ({ 

  type: MY_CART_FAIL,
  payload: { error }
})

export const createPurchase = (data) => ({
  type:CREATE_PURCHASE,
  payload:{data}
})

export const createPurchaseSuccess = (result) => ({
  type:CREATE_PURCHASE_SUCCESS,
  payload:{result}
})

export const createPurchaseFail = (error) => ({
  type:CREATE_PURCHASE_FAIL,
  payload:{error}
})
