import lib from '../../library/lib';

import {
  LOGIN_FETCH,
  LOGIN_FETCH_SUCCESS,
  LOGIN_FETCH_FAIL,
  MEMBER_INFO,
  MEMBER_INFO_SUCCESS,
  MEMBER_INFO_FAIL,
  SET_TOKEN,
  BIND_ACCOUNT,
  BIND_ACCOUNT_SUCCESS,
  BIND_ACCOUNT_FAIL,
  DEL_ACCOUNT,
  DEL_ACCOUNT_SUCCESS,
  DEL_ACCOUNT_FAIL,
} from '../actions';

const INIT_STATE = {
  loginData: null,
  loginLoad: false,
  loginError: false,

  memberInfo: null,
  memberInfoLoad: false,
  memberInfoError: null,

  memberToken: null,

  bindData: null,
  bindLoad: false,
  bindError: null,

  delAccountResult: null,
  delAccountLoad: false,
  delAccountError: null,
  cartId:'0000001',
};

export default (state = INIT_STATE, action) => {
  switch (action.type) {
    case LOGIN_FETCH:
      return {...state, loginLoad: true, loginData: null, loginError: false};
    case LOGIN_FETCH_SUCCESS:
      const resToken = {
        token: action.payload.result.token,
        refresh_token: action.payload.result.refresh_token,
      };
      return {
        ...state,
        loginLoad: false,
        loginData: action.payload.result,
        loginError: false,
        memberToken: resToken,
      };
    case LOGIN_FETCH_FAIL:
      return {
        ...state,
        loginLoad: false,
        loginData: null,
        loginError: action.payload.error,
      };
    case MEMBER_INFO:
      return {...state, memberInfoLoad: true, memberToken: action.payload.data};
    case MEMBER_INFO_SUCCESS:
      return {
        ...state,
        memberInfoLoad: false,
        memberInfo: action.payload.result,
      };
    case MEMBER_INFO_FAIL:
      return {
        ...state,
        memberInfoLoad: false,
        memberInfoError: action.payload.error,
      };
    case SET_TOKEN:
      return {...state, memberToken: action.payload.data};
    case BIND_ACCOUNT:
      return {...state, bindLoad: true, bindData: null, bindError: null};
    case BIND_ACCOUNT_SUCCESS:
      return {
        ...state,
        bindLoad: false,
        bindData: action.payload.result,
        bindError: null,
      };
    case BIND_ACCOUNT_FAIL:
      return {
        ...state,
        bindLoad: false,
        bindData: null,
        bindError: action.payload.error,
      };
    case DEL_ACCOUNT:
      return {
        ...state,
        delAccountLoad: true,
        delAccountResult: null,
        delAccountError: null,
      };
    case DEL_ACCOUNT_SUCCESS:
      return {
        ...state,
        delAccountLoad: false,
        delAccountResult: action.payload.result,
        delAccountError: null,
      };
    case DEL_ACCOUNT_FAIL:
      return {
        ...state,
        delAccountLoad: false,
        delAccountResult: null,
        delAccountError: action.payload.error,
      };
    default:
      return {...state};
  }
};
