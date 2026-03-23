/* AUTH */
export const LOGIN_FETCH = 'LOGIN_FETCH';
export const LOGIN_FETCH_SUCCESS = 'LOGIN_FETCH_SUCCESS';
export const LOGIN_FETCH_FAIL = 'LOGIN_FETCH_FAIL';

export const MEMBER_INFO = 'MEMBER_INFO';
export const MEMBER_INFO_SUCCESS = 'MEMBER_INFO_SUCCESS';
export const MEMBER_INFO_FAIL = 'MEMBER_INFO_FAIL';

export const SET_TOKEN = SET_TOKEN;



// ACCOUNTS //

export const ADD_CART = 'ADD_CART';
export const MY_CART = 'MY_CART';
export const MY_CART_SUCCESS = 'MY_CART_SUCCESS';
export const MY_CART_FAIL = 'MY_CART_FAIL';

export const CREATE_PURCHASE = 'CREATE_PURCHASE'
export const CREATE_PURCHASE_SUCCESS = 'CREATE_PURCHASE_SUCCESS'
export const CREATE_PURCHASE_FAIL = 'CREATE_PURCHASE_FAIL'



// PRODUCTS //

export const GET_PRODUCT = 'GET_PRODUCT';
export const GET_PRODUCT_SUCCESS = 'GET_PRODUCT_SUCCESS';
export const GET_PRODUCT_FAIL = 'GET_PRODUCT_FAIL';

export const GET_PRODUCT_DETAIL = 'GET_PRODUCT_DETAIL';
export const GET_PRODUCT_DETAIL_SUCCESS = 'GET_PRODUCT_DETAIL_SUCCESS'; 
export const GET_PRODUCT_DETAIL_FAIL = 'GET_PRODUCT_DETAIL_FAIL';



export * from './auth/actions';
export * from './account/actions';
export * from './product/actions';
